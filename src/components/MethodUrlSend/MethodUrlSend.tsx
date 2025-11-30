import { Dispatch, SetStateAction } from 'react'
import './MethodUrlSend.css';

interface HeaderProps {
    setUrl: Dispatch<SetStateAction<string>>
    setMethod: Dispatch<SetStateAction<string>>
    method: string;
    url: string;
    sendRequest : () => void
    saveRequest : () => void
}

export function MethodUrlSend({ setUrl, setMethod, sendRequest, saveRequest, method, url }: HeaderProps) {
    return (
        <>
            <div className='method-url-send'>
                <div className='method-area'>
                    <input className="method-input" type="text" value={method} onChange={(event) => setMethod(event.target.value)} />
                </div>
                <div className='url-area'>
                    <input className="url-input" type="text" value={url} onChange={(event) => setUrl(event.target.value)} />
                </div>
                <div className='send-area'>
                    <button className='send-btn' onClick={sendRequest}>Send</button>
                    <button className='save-btn' onClick={saveRequest}>Save</button>
                </div>
            </div>
        </>

    )
}
