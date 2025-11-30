import React from 'react';
import { FormUrlEncodedBodyEntry } from '../../../types';

interface FormUrlEncodedTabProps {
    data: FormUrlEncodedBodyEntry[];
    onChange: (data: FormUrlEncodedBodyEntry[]) => void;
}

export const FormUrlEncodedTab: React.FC<FormUrlEncodedTabProps> = ({ data, onChange }) => {
    const addField = () => {
        onChange([...data, { key: '', value: ''}]);
    };

    const updateField = (index: number, field: Partial<FormUrlEncodedBodyEntry>) => {
        const newData = [...data];
        newData[index] = { ...newData[index], ...field };
        onChange(newData);
    };

    const removeField = (index: number) => {
        onChange(data.filter((_, i) => i !== index));
    };

    return (
        <div className="form-data-body">
            <div className="form-data-header">
                <button onClick={addField}>Add Field</button>
            </div>
            {data.map((entry, index) => (
                <div key={index} className="form-data-row">
                    <input
                        type="text"
                        placeholder="Key"
                        value={entry.key}
                        onChange={(e) => updateField(index, { key: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Value"
                        value={entry.value}
                        onChange={(e) => updateField(index, { value: e.target.value })}
                    />
                    <button onClick={() => removeField(index)}>Remove</button>
                </div>
            ))}
        </div>
    );
};