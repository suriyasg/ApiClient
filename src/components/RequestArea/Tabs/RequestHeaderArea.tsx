import { Dispatch, ReactElement, SetStateAction } from 'react'
import { HeaderEntry } from '../../../types'
import '../RequestArea.css'

interface RequestHeaderAreaProps {
    headers : HeaderEntry[]
    setHeaders : Dispatch<SetStateAction<HeaderEntry[]>>
}

export function RequestHeaderArea({headers, setHeaders} : RequestHeaderAreaProps) {

    const addNew = () => {
        setHeaders([...headers, {key : "key", value : "value"}])

    }
    const onKeyChange = (id : number, newKey : string) => {
        const newHeaders = [...headers]
        newHeaders[id] = {
            key : newKey,
            value : headers[id].value
        }
        setHeaders(newHeaders)
    }

    const onValueChange = (id : number, value : string) => {
        const newHeaders = [...headers]
        newHeaders[id] = {
            key : headers[id].key,
            value : value
        }
        setHeaders(newHeaders)
    } 

    const removeHeaderEntry = (id : number) => {
        const newHeaders = [...headers]
        delete newHeaders[id]
        setHeaders(newHeaders)
    } 

    const renderInput = () => {
        let divs : ReactElement[] = []
        Object.entries(headers).forEach(([id, entry], index)=> {
            divs.push(<input type="text" name="" key={`header-key-${index}`} value={entry.key} onChange={(event) => onKeyChange(index, event.target.value)}/>)
            divs.push(<input type="text" name="" key={`header-vaule-${index}`} value={entry.value}  onChange={(event) => onValueChange(index, event.target.value)}/>)
        })
        return divs.map((element) => element)
    }


    return (
        <div className="body-content">
            <div className="form-data-body">
                <div className="form-data-header">
                    <button onClick={addNew}>Add Field</button>
                </div>
                {headers.map((entry, index) => {
                    if(!entry) return
                    return (
                    <div key={index} className="form-data-row">
                        <input type="text" name="" key={`header-key-${index}`} value={entry.key} onChange={(event) => onKeyChange(index, event.target.value)}/>
                        <input type="text" name="" key={`header-vaule-${index}`} value={entry.value}  onChange={(event) => onValueChange(index, event.target.value)}/>
                        <button onClick={() => removeHeaderEntry(index)}>remove</button>
                    </div>)
                })}
            </div>
        </div>
    )
}