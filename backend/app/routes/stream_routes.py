from flask import Blueprint, request, jsonify
from app.services.stream_service import stream_service

stream_bp = Blueprint('stream_bp', __name__)

@stream_bp.route('/start', methods=['POST'])
def start_stream():
    data = request.json
    rtsp_url = data.get('rtspUrl')
    if not rtsp_url:
        return jsonify({"success": False, "error": "RTSP URL is required"}), 400
    
    result = stream_service.start_stream(rtsp_url)
    if result['success']:
        return jsonify(result), 200
    else:
        return jsonify(result), 500

@stream_bp.route('/stop', methods=['POST'])
def stop_stream():
    result = stream_service.stop_stream()
    return jsonify(result), 200

@stream_bp.route('/status', methods=['GET'])
def get_status():
    result = stream_service.get_status()
    return jsonify(result), 200
