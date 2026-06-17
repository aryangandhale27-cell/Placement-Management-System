import {
useEffect,
useState
} from "react";


import {
getJobs,
applyJob
}
from "../../api/placementApi";



export default function Jobs(){


const [jobs,setJobs]=
useState<any[]>([]);



useEffect(()=>{


loadJobs();


},[]);



async function loadJobs(){


const data =
await getJobs();


setJobs(data);


}



async function apply(
id:string
){


await applyJob(id);


alert(
"Applied Successfully"
);


}



return (

<div>


<h1 className="text-3xl font-bold">

Available Jobs

</h1>



<div className="
grid
grid-cols-3
gap-5
mt-6
">


{
jobs.map(
(job)=>(


<div

key={job.id}

className="
shadow
rounded
p-5
"


>


<h2 className="text-xl font-bold">

{job.title}

</h2>



<p>

Company:

{job.company}

</p>



<p>

Location:

{job.location}

</p>



<button

className="
bg-blue-500
text-white
p-2
mt-3
rounded
"


onClick={()=>
apply(job.id)
}

>

Apply

</button>



</div>


)

)

}



</div>



</div>

)


}