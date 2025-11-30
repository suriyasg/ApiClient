import React, { useState } from 'react';

interface JsonBodyTabProps {
    data: string;
    onChange: (data: string) => void;
}

export const JsonBodyTab: React.FC<JsonBodyTabProps> = ({ data, onChange }) => {
    const [error, setError] = useState<string | null>(null);

    const handleChange = (value: string) => {
        onChange(value);
        try {
            JSON.parse(value);
            setError(null);
        } catch (err) {
            setError('Invalid JSON');
        }
    };

    const formatJson = () => {
        try {
            const parsed = JSON.parse(data);
            onChange(JSON.stringify(parsed, null, 2));
            setError(null);
        } catch (err) {
            setError('Cannot format invalid JSON');
        }
    };

    return (
        <div className="json-body">
            <div className="body-toolbar">
                <button onClick={formatJson} disabled={!!error}>
                    Format JSON
                </button>
                {error && <span className="error-message">{error}</span>}
            </div>
            <textarea
                value={data}
                onChange={(e) => handleChange(e.target.value)}
                placeholder="Enter JSON data..."
                className={error ? 'error' : ''}
            />
        </div>
    );
};