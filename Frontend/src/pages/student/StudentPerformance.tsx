import {
useEffect,
useState
}
from "react";


import {
getPerformance
}
from "../../api/studentApi";



export default function StudentPerformance(){



const [data,setData]=
useState<any>({});



useEffect(()=>{


async function load(){


const result =
await getPerformance();


setData(result);


}


load();


},[]);



return (

<div>


<h1 className="text-3xl font-bold">

Performance

</h1>



<div className="
shadow
p-5
mt-5
">


Tests Attempted:

{data.tests_attempted}


<br/>


Average Score:

{data.average_score}



</div>


</div>

)

}