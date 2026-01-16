from marshmallow import Schema, fields, validate

class PositionSchema(Schema):
    x = fields.Float(required=True, validate=validate.Range(min=0, max=100))
    y = fields.Float(required=True, validate=validate.Range(min=0, max=100))

class SizeSchema(Schema):
    width = fields.Float(required=True, validate=validate.Range(min=0, max=100))
    height = fields.Float(required=True, validate=validate.Range(min=0, max=100))

class StyleSchema(Schema):
    color = fields.String(missing="#FFFFFF")
    fontSize = fields.Integer(missing=24)

class OverlaySchema(Schema):
    _id = fields.String(dump_only=True)
    type = fields.String(required=True, validate=validate.OneOf(["text", "image"]))
    content = fields.String(required=True)
    position = fields.Nested(PositionSchema, required=True)
    size = fields.Nested(SizeSchema, required=True)
    zIndex = fields.Integer(missing=1)
    style = fields.Nested(StyleSchema, missing={})
    createdAt = fields.DateTime(dump_only=True)
    updatedAt = fields.DateTime(dump_only=True)
