from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Depends,
    Form
)



from app.utils.auth import get_current_user

from app.utils.permissions import role_required


from app.services.document_service import (
    upload_student_document
)



router = APIRouter(

    prefix="/api/v1/documents",

    tags=["Documents"]

)



@router.post("/upload")
async def upload_document(

    document_type:str = Form(...),

    file:UploadFile = File(...),

    user=Depends(get_current_user)

):


    role_required(
        ["student"]
    )(user)



    file_data = await file.read()



    result = upload_student_document(

        user["id"],

        file_data,

        file.filename,

        document_type

    )


    return {

        "message":
        "Document uploaded successfully",

        "data":
        result

    }