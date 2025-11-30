import React, { Dispatch, SetStateAction, useState } from 'react'
import './Sidebar.css';
import { useRequestFolderStore } from '../../requestStore';
import type { RequestResponseFolder, RequestResponse } from '../../types';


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

    const addNewRequest = (folderIndex : number) => {
        const folder = folders.filter((folder) => folder.id === activeFolder).at(0)
        if(folder) {
            const newRequest : RequestResponse = {
                id : folder.folderEntries.length + 1,
                name : requestNames[folderIndex]
            }
            addRequest(newRequest, activeFolder)
        }
    }

    const onRequestNameChange = (value : string, folderIndex : number) => {
        let newArray : string[] = requestNames.map((st) => st);
        newArray[folderIndex] = value
        setRequestName(newArray)
    }

    return (
        <div className='side-bar'>
            <input type="text" key={'new-folder'} value={folderName} onChange={(event) => setFolderName(event.target.value)}/>
            <button onClick={addNewFolder}>New Folder</button>
            <div className='folder-list'>
                {folders.map((folder, folderIndex) => {
                    return (
                        <div className='folder' key={`${folder.id}-folder`}>
                            <div className={`folder-name ${activeFolder === folder.id ? 'active-sidebar' : ''}`} onClick={()=> {activeFolder === folder.id ? setActiveFolder(0) : setActiveFolder(folder.id)}}>
                                {folder.name}
                            </div>
                            <input type="text" key={`${folder.id}-input`} value={requestNames[folderIndex]} onChange={(event) => onRequestNameChange(event.target.value, folderIndex)}/>
                            <button onClick={() => addNewRequest(folderIndex)}>+</button>
                            { activeFolder === folder.id && folder.folderEntries.length > 0 && (<div className='folder-content'>
                                {
                                    folder.folderEntries.map((entry) => {
                                        return (
                                            <div key={`${folder.id}-folder-${entry.id}-entry`} className={`folder-entry ${activeEntry === entry.id ? "active-sidebar" : ""}`} onClick={() => {activeEntry === entry.id ? setActiveEntry(0) : setActiveEntry(entry.id)}}>
                                                {entry.name}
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