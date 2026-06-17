import {
useEffect,
useState
}
from "react";


import {
getAttendance
}
from "../../api/studentApi";



export default function StudentAttendance(){



const [data,setData]=
useState<any[]>([]);



useEffect(()=>{


load();


},[]);



async function load(){


const result =
await getAttendance();


setData(result);


}




return (

<div>


<h1 className="text-3xl font-bold">

Attendance

</h1>



<div className="mt-5">


{
data.map((item)=>(


<div

key={item.id}

className="
shadow
p-4
mb-3
"

>


Date:

{item.date}


<br/>


Status:

{item.status}



</div>


))

}



</div>


</div>

)

}