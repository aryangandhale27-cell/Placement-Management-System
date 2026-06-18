from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware


from app.routers import (
    auth,
    test,
    roles,
    student,
    documents,
    attendance,
    assessment,
    placement,
    interview,
    notification,
    analytics,
    reports
)

from app.utils.exceptions import global_exception_handler

app = FastAPI(

    title="Student Placement Management System",

    version="1.0"

)


app.add_exception_handler(Exception, global_exception_handler)


app.include_router(auth.router)

app.include_router(test.router)

app.include_router(roles.router)

app.include_router(student.router)

app.include_router(documents.router)

app.include_router(attendance.router)

app.include_router(assessment.router)

app.include_router(placement.router)

app.include_router(interview.router)

app.include_router(notification.router)

app.include_router(analytics.router)

app.include_router(reports.router)

@app.get("/")
def root():

    return {

        "message":
        "SPMS Backend Running"

    }

app.add_middleware(

    CORSMiddleware,

    allow_origins=[
        "*"
    ],

    allow_credentials=True,

    allow_methods=[
        "*"
    ],

    allow_headers=[
        "*"
    ]

)

@app.get("/health")
def health():


    return {

    "status":
    "running",

    "service":
    "Student Placement API"

    }