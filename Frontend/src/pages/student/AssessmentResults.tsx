import {
useEffect,
useState
}
from "react";


import {
getResults
}
from "../../api/assessmentApi";



export default function AssessmentResults(){


const [results,setResults]=
useState<any[]>([]);



useEffect(()=>{


async function load(){


const data =
await getResults();


setResults(data);


}


load();


},[]);



return (

<div>


<h1 className="text-3xl font-bold">

My Results

</h1>


{

results.map(
(item)=>(


<div

className="shadow p-4 mt-3"

key={item.id}

>

Score:

{item.score}


</div>


)

)

}


</div>

)

}