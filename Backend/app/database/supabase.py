from supabase import create_client, Client

from app.config.settings import settings


server_key = settings.SUPABASE_SERVICE_ROLE_KEY or settings.SUPABASE_KEY



supabase: Client = create_client(
    settings.SUPABASE_URL,
    server_key
)

supabase_admin: Client = create_client(
    settings.SUPABASE_URL,
    server_key
)
