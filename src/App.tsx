import { useEffect, useState } from 'react';

import './App.css';

import { Sidebar } from './components/Sidebar/Sidebar';
import { MethodUrlSend } from './components/MethodUrlSend/MethodUrlSend';
import { ResponseArea } from './components/ResponseArea/ResponseArea';

import { HeaderEntry, HttpRequest, HttpResponse, RequestBody, RequestError } from './types';
import RequestArea from './components/RequestArea/RequestArea';
import { useRequestFolderStore } from './requestStore';
import type { RequestResponse } from './types';


function App() {
    const folders = useRequestFolderStore((state) => state.folders)
    const updateRequest = useRequestFolderStore((state) => state.updateRequest)

    const [method, setMethod] = useState<string>("GET");
    const [url, setUrl] = useState<string>("http://localhost:3001/api/user");

    const [body, setBody] = useState<RequestBody>({ type: 'none' });
    const [headers, setHeaders] = useState<HeaderEntry[]>([])
    const [response, setResponse] = useState<HttpResponse | null>(null);
    const [requestError, setRequestError] = useState<RequestError | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const [activeFolder, setActiveFolder] = useState<number>(0)
    const [activeEntry, setActiveEntry] = useState<number>(0)

    // Convert our RequestBody to actual BodyInit for fetch
    const getBodyInit = (): BodyInit | undefined => {
        switch (body.type) {
            case 'json':
                return body.data;
            case 'text':
                return body.data;
            case 'form-data':
                const formData = new FormData();
                body.data.forEach(entry => {
                    if (entry.type === 'text') {
                        formData.append(entry.key, entry.value);
                    } else {
                        // For files, you'd handle file input separately
                        // formData.append(entry.key, entry.file);
                    }
                });
                return formData;

            case "x-www-form-urlencoded":
                const input: Record<string, string> = {}
                body.data.map((entry) => {
                    input[entry.key] = entry.value
                })
                const params = new URLSearchParams(input);
                return params;
            case 'none':
                return undefined;
        }
    };

    const getHeadersInit = (): Record<string, string> => {
        const headerRecords: Record<string, string> = {}
        headers.forEach(({ key, value }) => {
            headerRecords[key] = value
        })
        return headerRecords
    }

    const getHeaderEntry = (headerRecords : Record<string, string>): HeaderEntry[] => {
        const header :  HeaderEntry[] = []
        for ( const [key, value] of Object.entries(headerRecords)) {
            header.push({
                key : key,
                value : value
            })
        }
        return header
    }

    useEffect(() => {
        if(activeFolder !== 0 && activeEntry !== 0) {
            const folder = folders.filter((folder)=> folder.id === activeFolder).at(0)
            let requestResponse : RequestResponse | undefined = undefined
            if(folder) {
                requestResponse = folder.folderEntries.filter((entry) => entry.id === activeEntry).at(0)
            }
            if(requestResponse) {
                const request : HttpRequest | null = requestResponse.httpRequest ? requestResponse.httpRequest : null
                if(request) {
                    console.log("request", request)
                    setMethod(request.method)
                    setUrl(request.url)
                    setHeaders(getHeaderEntry(request.headers))
                    setBody(request.body)
                }
                else {
                    setMethod("")
                    setUrl("")
                    setHeaders([])
                    setBody({ type: 'none' })
                }
                
                const response : HttpResponse | null = requestResponse.httpResponse ? requestResponse.httpResponse : null
                setResponse(response)
            }
        }
    }, [activeEntry])

    const handleSendClick = async () => {
        try {
            setLoading(true);
            setRequestError(null);
            let startTime = Date.now();
            let response = await fetch(url, {
                method: method,
                headers: getHeadersInit(),
                body: (method === 'GET' || method === 'HEAD') ? undefined : getBodyInit()
            })
            setResponse(await parseHttpResponse(response, startTime))
            setLoading(false)
        }
        catch (error) {
            if (error instanceof Error) {
                setRequestError({
                    error: error.name,
                    message: error.message,
                })
            } else {
                setRequestError({
                    error: "Unknown",
                    message: "Unknown error Occured",
                })
            }
            setLoading(false)
        }
    }

    const handleSaveClick = () => {
        if(activeFolder !== 0 && activeEntry !== 0) {
            const updatedRequestResponse : RequestResponse = {
                id : activeEntry,
                name : folders.at(activeEntry)?.folderEntries.at(activeEntry)?.name || "New Request",
                httpRequest : {
                    method,
                    url,
                    body,
                    headers : getHeadersInit()
                },
                httpResponse : response || undefined
            }
            updateRequest(updatedRequestResponse, activeFolder, activeEntry)
        }
    }

    return (
        <div className='body'>
            <Sidebar 
                activeEntry={activeEntry}
                activeFolder={activeFolder}
                setActiveEntry={setActiveEntry}
                setActiveFolder={setActiveFolder}
            />
            
            <div className='main-area'>
                <MethodUrlSend
                    setMethod={setMethod}
                    setUrl={setUrl}
                    url={url}
                    method={method}
                    sendRequest={handleSendClick}
                    saveRequest={handleSaveClick}
                />

                <RequestArea
                    headers={headers}
                    setHeaders={setHeaders}
                    body={body}
                    setBody={setBody}
                />

                <ResponseArea 
                    response={response} 
                    error={requestError} 
                    loading={loading} 
                />
            </div>
        </div>
    );
}


async function parseHttpResponse(response: Response, startTime: number): Promise<HttpResponse> {
    const endTime = Date.now();
    const time = endTime - startTime;

    // Parse headers
    const headers: Record<string, string> = {};
    response.headers.forEach((value, key) => {
        headers[key] = value;
    });

    // Parse cookies from request and response
    const cookies = {
        requestCookies: getCookies(), // Current page cookies
        responseCookies: parseSetCookieHeaders(headers['set-cookie'])
    };

    // Parse body based on content type
    let body;
    const contentType = response.headers.get('content-type') || '';

    try {
        if (contentType.includes('application/json')) {
            body = await response.json();
        } else if (contentType.includes('text/')) {
            body = await response.text();
        } else {
            body = await response.blob();
        }
    } catch (error) {
        body = 'Unable to parse response body';
    }

    // Calculate size
    const size = calculateResponseSize(response, body);

    return {
        status: response.status,
        statusText: response.statusText,
        headers,
        cookies: cookies,
        body,
        size,
        time,
        ok: response.ok
    };
}

function calculateResponseSize(response: Response, body: any): number {
    let size = 0;

    // Calculate headers size
    response.headers.forEach((value, key) => {
        size += new Blob([key]).size + new Blob([value]).size;
    });

    // Calculate body size
    if (typeof body === 'string') {
        size += new Blob([body]).size;
    } else if (body instanceof Blob) {
        size += body.size;
    } else if (body) {
        size += new Blob([JSON.stringify(body)]).size;
    }

    return size;
}

// Helper function to parse Set-Cookie headers
function parseSetCookieHeaders(setCookieHeader: string | null): string[] {
    if (!setCookieHeader) return [];

    // Set-Cookie headers can contain multiple cookies separated by commas
    // This is a simplified parser - real parsing is more complex
    return setCookieHeader.split(',').map(cookie => cookie.trim());
}

// Get current page cookies
function getCookies(): Record<string, string> {
    return document.cookie.split(';').reduce((cookies, cookie) => {
        const [name, ...valueParts] = cookie.trim().split('=');
        const value = valueParts.join('='); // In case value contains '='
        if (name) {
            cookies[name] = decodeURIComponent(value);
        }
        return cookies;
    }, {} as Record<string, string>);
}

export default App;
