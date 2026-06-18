from app.database.storage import upload_file
from app.database.supabase import supabase



def upload_student_document(
    student_id,
    file,
    file_name,
    document_type
):


    path = (
        f"{student_id}/{file_name}"
    )


    upload_file(
        file,
        path
    )


    file_url = (
        supabase
        .storage
        .from_("student-documents")
        .get_public_url(
            path
        )
    )


    result = (

        supabase
        .table("documents")
        .insert(
            {

                "student_id":student_id,

                "document_type":document_type,

                "document_url":file_url

            }
        )
        .execute()

    )


    return result.data