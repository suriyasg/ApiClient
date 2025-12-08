import { RequestResponseFolder } from "./types";

export const dummy : RequestResponseFolder[] = [
    {
        id : 1,
        name : "Todo App",
        folderEntries: [{
            id: 1,
            name : "Todos",
            httpRequest : {
                method : "GET",
                url : "http://localhost:3001/todos",
                body : { type : "none"},
                headers : { "dummy" : "header" }
            }
        }, 
        {
            id: 2,
            name : "Create",
            httpRequest : {
                method : "POST",
                url : "http://localhost:3001/create",
                body : { type : "json" , data : JSON.stringify({
                    "task" : "Todo From Api CLient"
                })},
                headers : { "content-type" : "application/json" }
            },
            httpResponse : {
                status: 500,
                statusText : "Error",
                headers : { "dummy" : "header 3" },
                body : { type : "none"},
                size : 200,
                time : 200,
                ok : false,
            }
        }, 
        {
            id: 3,
            name : "Delete",
            httpRequest : {
                method : "POST",
                url : "http://localhost:3001/delete",
                body : { type : "json" , data : JSON.stringify({
                    "id" : "1"
                })},
                headers : { "content-type" : "application/json" }
            },
            httpResponse : {
                status: 200,
                statusText : "success",
                headers : { "dummy" : "header 3" },
                body : { type : "json", data: JSON.stringify({
                    "id" : "1",
                    "name" : "Suriya",
                    "age" : 20
                })},
                size : 200,
                time : 200,
                ok : true,
            }
        },
        {
            id: 4,
            name : "HEAD"
        }]
    }, 
    {
        id : 2,
        name : "Random Requests",
        folderEntries: [{
            id: 1,
            name : "GET",
            httpRequest : {
                method : "GET",
                url : "http://localhost:3001/api/user",
                body : { type : "none"},
                headers : { "dummy" : "header" }
            }
        }]
    }, 
]