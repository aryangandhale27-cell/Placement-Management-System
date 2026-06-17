import api from "./axios";



// Get all jobs

export const getJobs = async()=>{


const response =
await api.get(
"/placement/jobs"
);


return response.data;


};




// Apply job

export const applyJob =
async(job_id:string)=>{


const response =
await api.post(

"/placement/apply",

{
job_id
}

);


return response.data;


};




// Student applications

export const getApplications =
async()=>{


const response =
await api.get(
"/placement/applications"
);


return response.data;


};




// Interview status

export const getInterviewStatus =
async()=>{


const response =
await api.get(
"/interviews/student/me"
);


return response.data;


};