import { useState } from "react";
import JsonView from "react18-json-view";
// import "react18-json-view/src/style.css"

interface ResponseBodyProps {
    body: any;
}

export const ResponseBodyTab: React.FC<ResponseBodyProps> = ({ body }) => {
    const [view, setView] = useState<'pretty' | 'raw'>('pretty');

    const renderBody = () => {
        if (body === null || body === undefined) {
            return <div className="empty-body">No body</div>;
        }

        // Handle string body
        if (typeof body === 'string') {
            if (view === 'pretty') {
                try {
                    // Try to parse as JSON for pretty printing
                    const parsed = JSON.parse(body);
                    return (
                        <JsonView
                            src={parsed}
                            // theme="winter-is-coming"
                            // collapsed={1}
                            // collapseStringsAfterLength={50}
                            // displayDataTypes={false}
                            // style={{ backgroundColor: 'transparent' }}
                        />
                    );
                } catch {
                    // If not JSON, return as plain text
                    return <pre className="plain-text">{body}</pre>;
                }
            } else {
                // Raw view for strings
                return <pre className="raw-text">{body}</pre>;
            }
        }

        // Handle Blob objects
        if (body instanceof Blob) {
            return (
                <div className="blob-content">
                    <p>Binary content (Blob)</p>
                    <p>Size: {body.size} bytes</p>
                    <p>Type: {body.type || 'Unknown'}</p>
                </div>
            );
        }

        // Handle object/array body (already parsed)
        if (view === 'pretty') {
            return (
                <JsonView
                    src={body}
                    theme="winter-is-coming"
                    // displayDataTypes={false}
                    style={{ backgroundColor: 'transparent' }}
                />
            );
        } else {
            // Raw view for objects
            return <pre className="raw-text">{JSON.stringify(body, null, 2)}</pre>;
        }
    };

    return (
        <div className="response-body">
            <div className="view-options">
                <button
                    className={view === 'pretty' ? 'active' : ''}
                    onClick={() => setView('pretty')}
                >
                    Pretty
                </button>
                <button
                    className={view === 'raw' ? 'active' : ''}
                    onClick={() => setView('raw')}
                >
                    Raw
                </button>
            </div>
            <div className="body-content scrollable-div ">
                {renderBody()}
            </div>
        </div>
    );
};