import {
useState
} from "react";


import api from "../api/axios";



export default function Register(){



const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [role,setRole]=useState("student");




async function register(){


await api.post(
"/auth/register",
{

email,

password,

role

}
);


alert(
"Account Created"
)

}



return (

<div className="flex justify-center items-center h-screen">


<div className="shadow p-8 w-96">


<h1 className="text-xl mb-4">

Register

</h1>



<input

className="border p-2 w-full mb-2"

placeholder="Email"

onChange={
e=>setEmail(e.target.value)
}

/>



<input

className="border p-2 w-full mb-2"

placeholder="Password"

type="password"

onChange={
e=>setPassword(e.target.value)
}

/>



<select

className="border p-2 w-full"

onChange={
e=>setRole(e.target.value)
}

>

<option value="student">

Student

</option>


<option value="trainer">

Trainer

</option>


<option value="recruiter">

Recruiter

</option>


</select>



<button

className="bg-green-500 text-white mt-4 p-2 w-full"

onClick={register}

>

Register

</button>


</div>

</div>

)

}