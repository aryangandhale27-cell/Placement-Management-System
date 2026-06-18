from pydantic_settings import BaseSettings


class Settings(BaseSettings):

    PROJECT_NAME:str

    ENVIRONMENT:str


    SUPABASE_URL:str

    SUPABASE_KEY:str

    SUPABASE_SERVICE_ROLE_KEY:str | None = None


    SECRET_KEY:str

    ALGORITHM:str


    ACCESS_TOKEN_EXPIRE_MINUTES:int

    # 👇 Mail configuration
    MAIL_USERNAME: str
    MAIL_PASSWORD: str
    MAIL_SERVER: str = "smtp.gmail.com"
    MAIL_PORT: int = 587


    class Config:

        env_file=".env"



settings = Settings()