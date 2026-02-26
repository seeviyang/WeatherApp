import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    def __init__(self):
        self.openweather_api_key = os.getenv('OPENWEATHER_API_KEY', '')
        self.mongo_uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017/weatherdb')
        self.host = os.getenv('HOST', '0.0.0.0')
        self.port = int(os.getenv('PORT', 8000))

settings = Settings()
