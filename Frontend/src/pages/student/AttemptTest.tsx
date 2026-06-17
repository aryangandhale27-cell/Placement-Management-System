import {
useState
}
from "react";


import {
submitAssessment
}
from "../../api/assessmentApi";



export default function AttemptTest(){



const [answer,setAnswer]=
useState("");



async function submit(){


await submitAssessment({

answers:answer

});


alert(
"Submitted"
);


}



return (

<div>


<h1 className="text-3xl font-bold">

Attempt Test

</h1>



<div className="shadow p-5 mt-5">


<p>

What is Python?

</p>



<textarea

className="border w-full p-2"

onChange={
e=>setAnswer(e.target.value)
}

/>



<button

onClick={submit}

className="
bg-blue-500
text-white
p-2
mt-3
"


>

Submit

</button>



</div>



</div>

)

}