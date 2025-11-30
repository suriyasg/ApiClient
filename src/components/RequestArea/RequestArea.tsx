import React, { Dispatch, SetStateAction, useState } from 'react'
import { RequestBodyArea } from './Tabs/RequestBodyArea';
import { RequestHeaderArea } from './Tabs/RequestHeaderArea';
import { HeaderEntry, RequestBody } from '../../types';

import './RequestArea.css'

interface RequestAreaProps {
    body: RequestBody;
    setBody: (body: RequestBody) => void;
    headers : HeaderEntry[]
    setHeaders : Dispatch<SetStateAction<HeaderEntry[]>>
}

function RequestArea({body, setBody, headers, setHeaders } : RequestAreaProps) {
    const [activeTab, setActiveTab] = useState<"body" | "headers" | "cookies">("body");
    return (
        <div className='request-area'>
            <div className="body-header-cookie-selection-area">
                <button
                    className={`request-area-tab-button ${activeTab === 'body' ? 'active' : ''}`}
                    onClick={() => setActiveTab('body')}
                >
                    Body
                </button>
                <button
                    className={`request-area-tab-button ${activeTab === 'headers' ? 'active' : ''}`}
                    onClick={() => setActiveTab('headers')}
                >
                    Headers
                </button>
                <button
                    className={`request-area-tab-button ${activeTab === 'cookies' ? 'active' : ''}`}
                    onClick={() => setActiveTab('cookies')}
                >
                    Cookies
                </button>
            </div>
            <div className='body-header-cookie-area'>
                {activeTab === 'body' &&
                    <RequestBodyArea
                        body={body}
                        setBody={setBody}
                    />
                }
                {activeTab === 'headers' &&
                    <RequestHeaderArea
                        headers={headers}
                        setHeaders={setHeaders}
                    />
                }
            </div>
        </div>
    )
}

export default RequestArea