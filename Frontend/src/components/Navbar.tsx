import {
useAuth
} from "../context/AuthContext";


export default function Navbar(){


const {
logout
}=useAuth();



return (

<div className="
h-16
bg-white
shadow
flex
justify-between
items-center
px-6
">


<h2 className="font-semibold">

Student Placement Dashboard

</h2>



<button

onClick={logout}

className="
bg-red-500
text-white
px-4
py-2
rounded
"

>

Logout

</button>


</div>

)

}