import React, { useState } from 'react'
import './ResponseArea.css';

import { ResponseBodyTab } from './Tabs/ResponseBodyTab';
import { ResponseHeadersTab } from './Tabs/ResponseHeadersTab';
import { ResponseCookiesTab } from './Tabs/ResponseCookiesTab';

import { formatSize } from '../../utils';
import { HttpResponse, RequestError } from '../../types';

interface ResponseAreaProps {
    response: HttpResponse | null;
    error: RequestError | null;
    loading: boolean;
}

export const ResponseArea: React.FC<ResponseAreaProps> = ({ response, error, loading }) => {
    const [activeTab, setActiveTab] = useState<'body' | 'headers' | 'cookies'>('body');

    if (loading) {
        return (
            <div className='response-area'>
                    <p>Sending request...</p>
                <div className='loader-container no-response2'>
                    <div className="loader"></div>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="response-area">
                <h3 className='error'>Error: {error.error}</h3>
                <p className='error'>Message : {error.message}</p>
            </div>
        );
    }

    if (!response) {
        return <div className="response-area no-response"><p>No response yet</p></div>;
    }

    return (
        <div className="response-area">
            {/* Status Bar */}
            <div className={`status-bar ${response.ok ? 'success' : 'error'}`}>
                <div>• Status: {response.status} {response.statusText} •</div>
                <div>• Time: {response.time}ms •</div>
                <div>• Size: {formatSize(response.size)} •</div>
            </div>

            {/* Tabs */}
            <div className="tab-selection-area">
                <button
                    className={`tab-button ${activeTab === 'body' ? 'active' : ''}`}
                    onClick={() => setActiveTab('body')}
                >
                    Body
                </button>
                <button
                    className={`tab-button ${activeTab === 'headers' ? 'active' : ''}`}
                    onClick={() => setActiveTab('headers')}
                >
                    Headers ({Object.keys(response.headers).length})
                </button>
                <button
                    className={`tab-button ${activeTab === 'cookies' ? 'active' : ''}`}
                    onClick={() => setActiveTab('cookies')}
                >
                    Cookies
                </button>
            </div>

            {/* Content */}
            <div className="tab-content">
                {activeTab === 'body' && <ResponseBodyTab body={response.body} />}
                {activeTab === 'headers' && <ResponseHeadersTab headers={response.headers} />}
                {activeTab === 'cookies' && (response.cookies ? <ResponseCookiesTab cookies={response.cookies}/> : <>Cookies not available for this request</>)}
            </div>
        </div>
    );
}