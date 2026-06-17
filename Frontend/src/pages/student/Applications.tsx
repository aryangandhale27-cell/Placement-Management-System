import {
useEffect,
useState
}
from "react";


import {
getApplications
}
from "../../api/placementApi";



export default function Applications(){



const [apps,setApps]=
useState<any[]>([]);



useEffect(()=>{


async function load(){


const data =
await getApplications();


setApps(data);


}


load();


},[]);




return (

<div>


<h1 className="text-3xl font-bold">

My Applications

</h1>



<div className="mt-5">


{

apps.map(
(app)=>(


<div

key={app.id}

className="
shadow
p-5
mb-3
"


>


Company:

{app.company}



<br/>


Status:

<span className="font-bold">

{app.status}

</span>



</div>


)

)

}


</div>


</div>

)

}