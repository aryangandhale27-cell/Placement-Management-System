from fastapi import APIRouter, Depends


from app.schemas.notification_schema import (
    NotificationCreate
)


from app.services.notification_service import (
    create_notification,
    get_notifications,
    mark_read
)


from app.utils.auth import get_current_user



router = APIRouter(

prefix="/api/v1/notifications",

tags=["Notifications"]

)



@router.post("/")
def create(

    data:NotificationCreate,

    user=Depends(get_current_user)

):


    return create_notification(
        data
    )





@router.get("/")
def get(

    user=Depends(get_current_user)

):


    return get_notifications(
        user["id"]
    )





@router.put("/{id}")
def read(

    id:str,

    user=Depends(get_current_user)

):


    return mark_read(
        id
    )