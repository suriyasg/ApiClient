export interface HttpResponse {
    status: number;
    statusText: string;
    headers: Record<string, string>;
    body: any;
    size: number;
    time: number;
    ok: boolean;
    cookies?: {
        requestCookies: Record<string, string>; // Cookies sent with request
        responseCookies: string[]; // Cookies set by response
    };
}
export interface RequestError {
    error: string;
    message: string;
    code?: string;
}


export interface HeaderEntry {
    key : string;
    value : string;
}

export type RequestBody = 
  | { type: 'json'; data: string; parsed?: any } 
  | { type: 'text'; data: string }
  | { type: 'form-data'; data: FormDataEntry[] }
  | { type: 'x-www-form-urlencoded'; data: FormUrlEncodedBodyEntry[] }
  | { type: 'none' };



export interface FormUrlEncodedBodyEntry {
  key: string;
  value: string;
}

export interface FormDataEntry {
  key: string;
  value: string;
  type: 'text' | 'file';
}

export interface HttpRequest {
  method: string;
  url: string;
  body: RequestBody;
  headers: Record<string, string>;
}

export interface RequestResponse {
    id: number;
    name : string
    httpRequest? : HttpRequest
    httpResponse? : HttpResponse
}

// A folder with list of Requests and respective Responses
export interface RequestResponseFolder {
    id : number;
    name : string;
    folderEntries : RequestResponse[];
}