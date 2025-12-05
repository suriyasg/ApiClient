import { Dispatch, SetStateAction, useState } from 'react'
import './Sidebar.css';
import { useRequestFolderStore } from '../../requestStore';
import type { RequestResponseFolder, RequestResponse } from '../../types';
import { ArrowDownUp, ArrowUpDown, Folder, FolderOpen } from 'lucide-react';


interface SidebarProps {
    activeFolder : number;
    setActiveFolder : Dispatch<SetStateAction<number>>;
    activeEntry : number;
    setActiveEntry : Dispatch<SetStateAction<number>>;
}

export function Sidebar({activeFolder, activeEntry, setActiveFolder, setActiveEntry} : SidebarProps) {
    const folders = useRequestFolderStore((state) => state.folders)
    const addFolder = useRequestFolderStore((state) => state.addFolder)
    const addRequest = useRequestFolderStore((state) => state.addRequest)

    const [folderName, setFolderName] = useState<string>("New Folder")
    const initialNames = folders.map(() => "New Request")
    const [requestNames, setRequestName] = useState<string[]>(initialNames)

    const addNewFolder = () => {
        const newFolder : RequestResponseFolder = {
            id : folders.length + 1,
            name : folderName,
            folderEntries : []
        }
        addFolder(newFolder)
    }

    const addNewRequest = (folderIndex : number, folderId : number) => {
        const folder = folders.filter((folder) => folder.id === folderId).at(0)
        if(folder) {
            const newRequest : RequestResponse = {
                id : folder.folderEntries.length + 1,
                name : requestNames[folderIndex]
            }
            addRequest(newRequest, folderId)
        }
    }

    const onRequestNameChange = (value : string, folderIndex : number) => {
        let newArray : string[] = requestNames.map((st) => st);
        newArray[folderIndex] = value
        setRequestName(newArray)
    }

    return (
        <div className='side-bar'>
            <div className='folder-input-section'>
                <input type="text" key={'new-folder'} value={folderName} className={'new-folder-input'} onChange={(event) => setFolderName(event.target.value)}/>
                <button onClick={addNewFolder} className={'new-folder-btn'}>+</button>
            </div>
            <div className='folder-list-section'>
                {folders.map((folder, folderIndex) => {
                    return (
                        <div className='folder' key={`${folder.id}-folder`}>
                            <div className={`folder-name-icon ${activeFolder === folder.id ? 'active-folder' : ''}`} onClick={()=> {activeFolder === folder.id ? setActiveFolder(0) : setActiveFolder(folder.id)}}>
                                <div className='folder-icon'>
                                    {
                                        activeFolder === folder.id ? <FolderOpen /> : <Folder />
                                    }
                                </div>
                                <div className='folder-name'>
                                    {folder.name}
                                </div>
                            </div>
                            <div className={`request-input-section ${activeFolder === folder.id ? "" : "hidden"}`}>
                                <input type="text" key={`${folder.id}-input`} value={requestNames[folderIndex]} onChange={(event) => onRequestNameChange(event.target.value, folderIndex)} className={'new-request-input'}/>
                                <button onClick={() => addNewRequest(folderIndex, folder.id)} className={'new-request-btn'}>+</button>
                            </div>
                            { activeFolder === folder.id && folder.folderEntries.length > 0 && (<div className='folder-content'>
                                {
                                    folder.folderEntries.map((entry) => {
                                        return (
                                            <div key={`${folder.id}-folder-${entry.id}-entry`} className={`folder-entry ${activeEntry === entry.id ? "active-request" : ""}`} onClick={() => {activeEntry === entry.id ? setActiveEntry(0) : setActiveEntry(entry.id)}}>
                                                <div className="request-icon">
                                                    {
                                                        activeEntry === entry.id ? <ArrowUpDown /> : <ArrowDownUp />
                                                    }
                                                </div>
                                                <div className="request-name">
                                                    {entry.name}
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>)}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}