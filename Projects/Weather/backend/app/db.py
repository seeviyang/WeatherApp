from motor.motor_asyncio import AsyncIOMotorClient
from .config import settings

client: AsyncIOMotorClient | None = None

def get_database():
    global client
    if client is None:
        client = AsyncIOMotorClient(settings.mongo_uri)
    return client.get_default_database()
