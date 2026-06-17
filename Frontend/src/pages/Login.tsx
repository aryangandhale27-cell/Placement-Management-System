import {
useState
} from "react";


import api from "../api/axios";

import {
useAuth
} from "../context/AuthContext";



export default function Login(){


const {login}=useAuth();


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");




async function handleLogin(){


try{


const response =
await api.post(
"/auth/login",
{

email,

password

}
);



login(
response.data.access_token
);



alert(
"Login Successful"
);



}
catch(error){

alert(
"Invalid Credentials"
)

}


}



return (

<div className="min-h-screen flex items-center justify-center">


<div className="p-8 shadow rounded w-96">


<h1 className="text-2xl mb-5">

Login

</h1>



<input

className="border p-2 w-full mb-3"

placeholder="Email"

onChange={
e=>setEmail(e.target.value)
}

/>



<input

className="border p-2 w-full mb-3"

type="password"

placeholder="Password"

onChange={
e=>setPassword(e.target.value)
}

/>



<button

className="bg-blue-500 text-white p-2 w-full"

onClick={handleLogin}

>

Login

</button>



</div>

</div>

)

}