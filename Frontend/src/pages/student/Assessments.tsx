import {
useEffect,
useState
}
from "react";


import {
getAssessments
}
from "../../api/assessmentApi";



export default function Assessments(){



const [tests,setTests]=
useState<any[]>([]);



useEffect(()=>{


async function load(){


const data =
await getAssessments();


setTests(data);


}


load();


},[]);



return (

<div>


<h1 className="text-3xl font-bold">

Assessments

</h1>



<div className="grid grid-cols-3 gap-5 mt-5">


{

tests.map(
(test)=>(


<div

key={test.id}

className="
shadow
p-5
rounded
"


>


<h2 className="font-bold">

{test.title}

</h2>



<p>

Duration:

{test.duration}

min

</p>



<button

className="
bg-green-500
text-white
p-2
mt-3
rounded
"

>

Start Test

</button>



</div>


)

)

}


</div>


</div>

)

}