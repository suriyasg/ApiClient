import React from 'react';

interface CookiesData {
    requestCookies: Record<string, string>;
    responseCookies: string[];
}

interface CookiesDisplayProps {
    cookies: CookiesData;
}

export const ResponseCookiesTab: React.FC<CookiesDisplayProps> = ({ cookies }) => {
    return (
        <div className="cookies-display">
            <h4>Cookies</h4>
            
            <div className="cookies-section">
                <h5>Request Cookies (Sent to Server)</h5>
                {Object.keys(cookies.requestCookies).length > 0 ? (
                    <table className="cookies-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(cookies.requestCookies).map(([name, value]) => (
                                <tr key={name}>
                                    <td className="cookie-name">{name}</td>
                                    <td className="cookie-value">{value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No cookies sent with request</p>
                )}
            </div>
            
            <div className="cookies-section">
                <h5>Response Cookies (Set by Server)</h5>
                {cookies.responseCookies.length > 0 ? (
                    <div className="response-cookies">
                        {cookies.responseCookies.map((cookie, index) => (
                            <div key={index} className="cookie-string">
                                <code>{cookie}</code>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No cookies set by response</p>
                )}
            </div>
        </div>
    );
};