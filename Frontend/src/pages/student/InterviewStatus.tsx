import {
useEffect,
useState
}
from "react";


import {
getInterviewStatus
}
from "../../api/placementApi";



export default function InterviewStatus(){


const [data,setData]=
useState<any[]>([]);



useEffect(()=>{


async function load(){


const result =
await getInterviewStatus();


setData(result);


}


load();


},[]);



return (

<div>


<h1 className="text-3xl font-bold">

Interview Status

</h1>



{

data.map(
(item)=>(


<div

key={item.id}

className="
shadow
p-5
mt-3
"


>


Round:

{item.round_name}


<br/>


Status:

{item.status}


<br/>


Feedback:

{item.feedback || "Pending"}


</div>


)

)

}


</div>

)

}