import React, { useState } from 'react';
import '../RequestArea.css'

import { RequestBody } from '../../../types';
import { JsonBodyTab } from '../BodyTabs/JsonBodyTab';
import { TextBodyTab } from '../BodyTabs/TextBodyTab';
import { FormDataTab } from '../BodyTabs/FormDataTab';
import { FormUrlEncodedTab } from '../BodyTabs/FormUrlEncodedTab';

interface RequestBodyAreaProps {
    body: RequestBody;
    setBody: (body: RequestBody) => void;
}

export const RequestBodyArea: React.FC<RequestBodyAreaProps> = ({ body, setBody }) => {
    const [activeTab, setActiveTab] = useState<'json' | 'text' | 'form-data' | 'x-www-form-urlencoded' | 'none'>('none');

    const handleTabChange = (tab: 'json' | 'text' | 'form-data' | 'x-www-form-urlencoded' |'none') => {
        setActiveTab(tab);
        if (tab === 'none') {
            setBody({ type: 'none' });
        } else if (tab !== body.type) {
            // Initialize with empty data when switching tabs
            switch (tab) {
                case 'json':
                    setBody({ type: 'json', data: '{\n  \n}' });
                    break;
                case 'text':
                    setBody({ type: 'text', data: '' });
                    break;
                case 'form-data':
                    setBody({ type: 'form-data', data: [] });
                    break;
                case 'x-www-form-urlencoded':
                    setBody({ type: 'x-www-form-urlencoded', data: [] });
            }
        }
    };

    const renderBodyContent = () => {
        switch (body.type) {
            case 'json':
                return (
                    <JsonBodyTab
                        data={body.data}
                        onChange={(data) => setBody({ ...body, data })}
                    />
                );
            case 'text':
                return (
                    <TextBodyTab
                        data={body.data}
                        onChange={(data) => setBody({ ...body, data })}
                    />
                );
            case 'form-data':
                return (
                    <FormDataTab
                        data={body.data}
                        onChange={(data) => setBody({ ...body, data })}
                    />
                );
            case 'x-www-form-urlencoded':
                return (
                    <FormUrlEncodedTab
                        data={body.data}
                        onChange={(data) => setBody({ ...body, data })}
                    />
                );
            case 'none':
                return (
                    <div className="no-body">
                        <p>This request does not have a body</p>
                    </div>
                );
        }
    };

    return (
        <div className="request-body-area">
            <div className="body-tabs">
                <button
                    className={activeTab === 'none' ? 'active' : ''}
                    onClick={() => handleTabChange('none')}
                >
                    None
                </button>
                <button
                    className={activeTab === 'json' ? 'active' : ''}
                    onClick={() => handleTabChange('json')}
                >
                    JSON
                </button>
                <button
                    className={activeTab === 'text' ? 'active' : ''}
                    onClick={() => handleTabChange('text')}
                >
                    Text
                </button>
                <button
                    className={activeTab === 'form-data' ? 'active' : ''}
                    onClick={() => handleTabChange('form-data')}
                >
                    Form Data
                </button>
                <button
                    className={activeTab === 'x-www-form-urlencoded' ? 'active' : ''}
                    onClick={() => handleTabChange('x-www-form-urlencoded')}
                >
                    Form urlencoded
                </button>
            </div>
            <div className="body-content">
                {renderBodyContent()}
            </div>
        </div>
    );
};