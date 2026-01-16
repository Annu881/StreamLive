import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    MONGO_URI = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/rtsp_overlay_db')
    RTSP_URL = os.getenv('RTSP_URL')
    STREAM_OUTPUT_PATH = os.getenv('STREAM_OUTPUT_PATH', './app/static/stream')
    CORS_ORIGINS = os.getenv('CORS_ORIGINS', 'http://localhost:5173')
