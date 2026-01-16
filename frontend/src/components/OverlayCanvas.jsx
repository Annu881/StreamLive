import React, { useRef } from 'react';
import DraggableOverlay from './DraggableOverlay';

const OverlayCanvas = ({ overlays, selectedId, onSelect, onUpdate, onDelete }) => {
    const canvasRef = useRef(null);

    return (
        <div
            ref={canvasRef}
            className="absolute inset-0 z-10 overflow-hidden"
            onClick={() => onSelect(null)}
        >
            {overlays.map(overlay => (
                <DraggableOverlay
                    key={overlay._id}
                    overlay={overlay}
                    isSelected={selectedId === overlay._id}
                    onSelect={onSelect}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default OverlayCanvas;
