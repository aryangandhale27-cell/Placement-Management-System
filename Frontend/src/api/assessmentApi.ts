import api from "./axios";



// Get available assessments

export const getAssessments = async()=>{

const response =
await api.get(
"/assessments"
);


return response.data;

};




// Submit assessment

export const submitAssessment =
async(data:any)=>{


const response =
await api.post(

"/assessments/submit",

data

);


return response.data;


};




// Student results

export const getResults =
async()=>{


const response =
await api.get(

"/assessments/results"

);


return response.data;


};