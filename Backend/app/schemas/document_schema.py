from pydantic import BaseModel



class DocumentResponse(BaseModel):

    file_name:str

    file_url:str