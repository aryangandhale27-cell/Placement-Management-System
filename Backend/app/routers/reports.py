from fastapi import APIRouter, Depends


from fastapi.responses import FileResponse



from app.services.report_service import (

    generate_excel_report,

    generate_pdf_report

)


from app.utils.auth import get_current_user

from app.utils.permissions import role_required




router = APIRouter(

prefix="/api/v1/reports",

tags=["Reports"]

)





# =============================
# Excel Report
# =============================


@router.get("/excel")
def excel_report(

user=Depends(get_current_user)

):


    role_required(

        [
        "admin",
        "trainer"
        ]

    )(user)



    file = generate_excel_report()



    return FileResponse(

        path=file,

        filename="student_report.xlsx"

    )






# =============================
# PDF Report
# =============================


@router.get("/pdf")
def pdf_report(

user=Depends(get_current_user)

):


    role_required(

        [
        "admin",
        "trainer"
        ]

    )(user)



    file = generate_pdf_report()



    return FileResponse(

        path=file,

        filename="student_report.pdf"

    )