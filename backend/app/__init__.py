from flask import Flask
from flask_cors import CORS
from flask_pymongo import PyMongo
from config import Config

mongo = PyMongo()

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    CORS(app, resources={r"/*": {"origins": "*"}})
    mongo.init_app(app)

    # Register blueprints
    from app.routes.overlay_routes import overlay_bp
    from app.routes.stream_routes import stream_bp

    app.register_blueprint(overlay_bp, url_prefix='/api/overlays')
    app.register_blueprint(stream_bp, url_prefix='/api/stream')

    return app
