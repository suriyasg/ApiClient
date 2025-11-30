import { Dispatch, SetStateAction } from 'react'
import './MethodUrlSend.css';

interface HeaderProps {
    setUrl: Dispatch<SetStateAction<string>>
    setMethod: Dispatch<SetStateAction<string>>
    method: string;
    url: string;
    onClick : () => void
}

export function MethodUrlSend({ setUrl, setMethod, onClick, method, url }: HeaderProps) {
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
                    <button className='send-btn' onClick={onClick}>Send</button>
                </div>
            </div>
        </>

    )
}
