import React from 'react';

interface TextBodyTabProps {
    data: string;
    onChange: (data: string) => void;
}

export const TextBodyTab: React.FC<TextBodyTabProps> = ({ data, onChange }) => {
    return (
        <div className="text-body">
            <textarea
                value={data}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Enter text data..."
            />
        </div>
    );
};