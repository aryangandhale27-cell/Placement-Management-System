import api from "./axios";



export const uploadDocument =
async(
file:File,
type:string
)=>{


const formData =
new FormData();


formData.append(
"file",
file
);


formData.append(
"type",
type
);



const response =
await api.post(

"/students/documents",

formData,

{

headers:{

"Content-Type":
"multipart/form-data"

}

}

);



return response.data;

};





export const getDocuments =
async()=>{


const response =
await api.get(

"/students/documents"

);


return response.data;


};