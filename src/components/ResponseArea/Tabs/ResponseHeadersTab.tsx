interface ResponseHeadersProps {
    headers: Record<string, string>;
}

export const ResponseHeadersTab: React.FC<ResponseHeadersProps> = ({ headers }) => {
    return (
        <div className="response-headers">
            <table className="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Value</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(headers).map(([key, value]) => (
                        <tr key={key}>
                            <td className="header-name">{key}</td>
                            <td className="header-value">{value}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};