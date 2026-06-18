from fastapi import UploadFile, HTTPException

from app.database.supabase import supabase



# Supabase Storage Bucket Name

BUCKET_NAME = "student-documents"



# ==============================
# Upload File To Supabase Storage
# ==============================

def upload_file(
    file: bytes,
    file_path: str
):
    """Upload file to Supabase Storage, or update if it already exists."""
    try:
        response = (
            supabase
            .storage
            .from_(BUCKET_NAME)
            .upload(
                path=file_path,
                file=file,
                file_options={
                    "content-type": "application/octet-stream"
                }
            )
        )
        return response

    except Exception as e:
        error_msg = str(e)
        # If file already exists (409), try to update it
        if "already exists" in error_msg or "409" in error_msg:
            try:
                response = (
                    supabase
                    .storage
                    .from_(BUCKET_NAME)
                    .update(
                        path=file_path,
                        file=file,
                        file_options={
                            "content-type": "application/octet-stream"
                        }
                    )
                )
                return response
            except Exception as update_error:
                raise HTTPException(
                    status_code=500,
                    detail=f"File update failed: {str(update_error)}"
                )
        else:
            raise HTTPException(
                status_code=500,
                detail=f"File upload failed: {error_msg}"
            )




# ==============================
# Get Public File URL
# ==============================

def get_file_url(
    file_path: str
):

    try:

        url = (

            supabase
            .storage
            .from_(BUCKET_NAME)
            .get_public_url(
                file_path
            )

        )


        return url


    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Unable to get file URL: {str(e)}"
        )



# ==============================
# Delete File
# ==============================

def delete_file(
    file_path: str
):

    try:

        response = (

            supabase
            .storage
            .from_(BUCKET_NAME)
            .remove(
                [
                    file_path
                ]
            )

        )


        return response


    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"File deletion failed: {str(e)}"
        )