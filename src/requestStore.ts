import { create } from 'zustand'
import { persist, devtools, createJSONStorage } from 'zustand/middleware';
import { RequestResponse, RequestResponseFolder } from './types';
import { dummy } from './DummyData';

interface foldersState {
    folders: RequestResponseFolder[];
    addFolder: (folder : RequestResponseFolder) => void;
    addRequest: (request : RequestResponse, folderId :number) => void;
    updateRequest: (updatedRequest : RequestResponse, folderId :number, requestId : number) => void;
}

export const useRequestFolderStore = create<foldersState>()(
    persist(
        (set) => ({
        folders : dummy,
        addFolder : (folder) => {
            set((state) => ({
                folders : [folder, ...state.folders]
            }))
        },
        addRequest : (newRequest, folderIndex) => {
            set((state) => ({
                folders : state.folders.map((folder) => {
                    if(folderIndex !== folder.id) return folder
                    folder.folderEntries.push(newRequest)
                    return folder
                })
            }))
        },
        updateRequest : (updatedRequest, folderId, requestId) => {
            set((state) => ({
                folders : state.folders.map((folder, index) => {
                    if(folderId !== folder.id) return folder
                    folder.folderEntries.map((entry, index, array) => {
                        if(entry.id === requestId) {
                            array[index] = {
                                id : entry.id,
                                name : entry.name,
                                httpRequest : updatedRequest.httpRequest,
                                httpResponse : updatedRequest.httpResponse
                            }
                        }
                    })
                    return folder
                })
            }))
        }
        }),{
            name: 'folder-storage', // name of the item in the storage (must be unique)
            // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
        }
    )
)