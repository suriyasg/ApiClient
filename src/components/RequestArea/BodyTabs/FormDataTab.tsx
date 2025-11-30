import React from 'react';
import { FormDataEntry } from '../../../types';

interface FormDataTabProps {
    data: FormDataEntry[];
    onChange: (data: FormDataEntry[]) => void;
}

export const FormDataTab: React.FC<FormDataTabProps> = ({ data, onChange }) => {
    const addField = () => {
        onChange([...data, { key: '', value: '', type: 'text' }]);
    };

    const updateField = (index: number, field: Partial<FormDataEntry>) => {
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
                    <select
                        value={entry.type}
                        onChange={(e) => updateField(index, { type: e.target.value as 'text' | 'file' })}
                    >
                        <option value="text">Text</option>
                        <option value="file">File</option>
                    </select>
                    <button onClick={() => removeField(index)}>Remove</button>
                </div>
            ))}
        </div>
    );
};