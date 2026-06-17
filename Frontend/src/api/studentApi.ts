import api from "./axios";



// Get Student Profile

export const getStudentProfile = async()=>{

const response =
await api.get(
"/students/profile"
);

return response.data;

};



// Update Profile

export const updateStudentProfile =
async(data:any)=>{


const response =
await api.put(
"/students/profile",
data
);


return response.data;


};



// Get Attendance

export const getAttendance =
async()=>{


const response =
await api.get(
"/attendance/student"
);


return response.data;


};



// Get Performance

export const getPerformance =
async()=>{


const response =
await api.get(
"/analytics/performance/me"
);


return response.data;


};