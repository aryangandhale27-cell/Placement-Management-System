import {
useState,
useEffect
}
from "react";


import {
uploadDocument,
getDocuments
}
from "../../api/documentApi";



export default function Documents(){



const [file,setFile]=
useState<File|null>(null);



const [docs,setDocs]=
useState<any[]>([]);




useEffect(()=>{


load();


},[]);



async function load(){


const data =
await getDocuments();


setDocs(data);


}




async function upload(){


if(!file)
return;



await uploadDocument(
file,
"resume"
);



alert(
"Uploaded"
);


load();


}



return (

<div>


<h1 className="text-3xl font-bold">

Documents

</h1>



<input

type="file"

onChange={
e=>
setFile(
e.target.files![0]
)
}

/>



<button

className="
bg-green-500
text-white
p-2
mt-3
"

onClick={upload}

>

Upload Resume

</button>




<h2 className="mt-5 text-xl">

Uploaded Files

</h2>



{

docs.map(
(doc)=>(


<div

key={doc.id}

className="shadow p-3 mt-2"

>

{doc.name}


<br/>

Status:

{doc.status}


</div>


)

)

}


</div>

)

}