from flask import Blueprint, request, jsonify
from app import mongo
from app.models.overlay_model import OverlaySchema
from bson.objectid import ObjectId
from datetime import datetime

overlay_bp = Blueprint('overlay_bp', __name__)
overlay_schema = OverlaySchema()
overlays_schema = OverlaySchema(many=True)

@overlay_bp.route('', methods=['POST'])
def create_overlay():
    try:
        data = request.json
        errors = overlay_schema.validate(data)
        if errors:
            return jsonify({"success": False, "error": errors}), 400

        data['createdAt'] = datetime.utcnow()
        data['updatedAt'] = datetime.utcnow()
        
        result = mongo.db.overlays.insert_one(data)
        data['_id'] = str(result.inserted_id)
        
        return jsonify({"success": True, "overlay": data, "message": "Overlay created"}), 201
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@overlay_bp.route('', methods=['GET'])
def get_overlays():
    try:
        overlays = list(mongo.db.overlays.find())
        return jsonify({"success": True, "overlays": overlays_schema.dump(overlays)}), 200
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@overlay_bp.route('/<id>', methods=['GET'])
def get_overlay(id):
    try:
        overlay = mongo.db.overlays.find_one({"_id": ObjectId(id)})
        if not overlay:
            return jsonify({"success": False, "error": "Overlay not found"}), 404
        return jsonify({"success": True, "overlay": overlay_schema.dump(overlay)}), 200
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@overlay_bp.route('/<id>', methods=['PUT'])
def update_overlay(id):
    try:
        data = request.json
        # Validate partial update if needed, or full
        # For simplicity, we just update fields present
        data['updatedAt'] = datetime.utcnow()
        
        result = mongo.db.overlays.update_one(
            {"_id": ObjectId(id)},
            {"$set": data}
        )
        
        if result.matched_count == 0:
            return jsonify({"success": False, "error": "Overlay not found"}), 404
            
        updated_overlay = mongo.db.overlays.find_one({"_id": ObjectId(id)})
        return jsonify({"success": True, "overlay": overlay_schema.dump(updated_overlay), "message": "Overlay updated"}), 200
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@overlay_bp.route('/<id>', methods=['DELETE'])
def delete_overlay(id):
    try:
        result = mongo.db.overlays.delete_one({"_id": ObjectId(id)})
        if result.deleted_count == 0:
            return jsonify({"success": False, "error": "Overlay not found"}), 404
        return jsonify({"success": True, "message": "Overlay deleted"}), 200
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500
