import {
useEffect,
useState
} from "react";


import {
getStudentProfile
}
from "../../api/studentApi";



export default function StudentProfile(){



const [profile,setProfile]=
useState<any>(null);



useEffect(()=>{


loadProfile();


},[]);



async function loadProfile(){


const data =
await getStudentProfile();


setProfile(data);


}



if(!profile)

return <h1>Loading...</h1>;




return (

<div>


<h1 className="text-3xl font-bold">

My Profile

</h1>



<div className="
shadow
p-6
mt-5
rounded
">


<p>

Name:
{profile.name}

</p>


<p>

Email:
{profile.email}

</p>


<p>

College:
{profile.college}

</p>



<p>

CGPA:
{profile.cgpa}

</p>



<p>

Skills:

{profile.skills?.join(",")}

</p>



</div>


</div>

)


}