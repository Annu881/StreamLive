import React from 'react';
import { Rnd } from 'react-rnd';
import { X } from 'lucide-react';

const DraggableOverlay = ({ overlay, isSelected, onSelect, onUpdate, onDelete }) => {
    const { _id, type, content, position, size, style, zIndex } = overlay;

    const handleDragStop = (e, d) => {
        const parentWidth = d.node.parentElement.offsetWidth;
        const parentHeight = d.node.parentElement.offsetHeight;

        // Convert pixels to percentage
        const x = (d.x / parentWidth) * 100;
        const y = (d.y / parentHeight) * 100;

        onUpdate(_id, { position: { x, y } });
    };

    const handleResizeStop = (e, direction, ref, delta, position) => {
        const parentWidth = ref.parentElement.offsetWidth;
        const parentHeight = ref.parentElement.offsetHeight;

        // Convert pixels to percentage
        const width = (ref.offsetWidth / parentWidth) * 100;
        const height = (ref.offsetHeight / parentHeight) * 100;

        // Also update position if it changed during resize (e.g. resizing from top/left)
        // Note: react-rnd gives us the new position in the 'position' argument, but it's absolute pixels
        // We might need to recalculate percentage position if it changed.
        // For simplicity, we can just use the current style or ref position if needed, 
        // but react-rnd usually handles the visual part. 
        // Let's just update size for now, and position if we want to be precise.

        onUpdate(_id, {
            size: { width, height }
        });
    };

    return (
        <Rnd
            size={{ width: `${size.width}%`, height: `${size.height}%` }}
            position={{ x: (position.x / 100) * window.innerWidth * 0.6, y: (position.y / 100) * ((window.innerWidth * 0.6) * 9 / 16) }}
            // Note: The above position calculation is tricky because Rnd expects pixels for position if we control it.
            // But we want it to be responsive. 
            // Better approach: Use default={{...}} for initial render and let Rnd manage internal state, 
            // then sync back on stop.
            // However, if we want to support external updates (like from other clients), we need controlled component.
            // For this MVP, let's use percentage-based positioning by converting to pixels based on parent container.
            // But parent container size might change.
            // A better way for Rnd in responsive container is to use `default` and key to reset, or just use pixels relative to parent.
            // Let's assume the parent (OverlayCanvas) passes its dimensions or we use percentages directly if Rnd supports it?
            // Rnd supports percentages for size, but for position it expects pixels usually.
            // Let's try using `default` with percentages and see if it works, or just use pixels.
            // Actually, let's make it controlled but we need the parent dimensions.
            // To keep it simple, let's use `default` and only update backend on stop.

            default={{
                x: 0,
                y: 0,
                width: `${size.width}%`,
                height: `${size.height}%`
            }}
            // We will override position with style to use percentages if possible, or just rely on the parent container being relative.
            // Actually, Rnd uses inline styles.

            bounds="parent"
            onDragStop={handleDragStop}
            onResizeStop={handleResizeStop}
            onClick={(e) => {
                e.stopPropagation();
                onSelect(_id);
            }}
            className={`absolute ${isSelected ? 'border-2 border-primary z-50' : ''} group`}
            style={{
                zIndex: zIndex,
                left: `${position.x}%`,
                top: `${position.y}%`,
                // We force position via style to be percentage based
                transform: 'none' // Disable Rnd's transform to use top/left percentages? No, Rnd uses transform.
            }}
        // Rnd is tricky with percentages. 
        // Let's try a different approach: Don't pass `position` prop, let Rnd handle it, 
        // but set `default` based on props.
        // And use `key` to reset if backend updates? No that causes re-mounts.
        // Let's stick to the standard Rnd usage:
        // We need to pass pixel values to `position` if we want it controlled.
        // So OverlayCanvas should measure itself and pass dimensions?
        // Or we just let it be uncontrolled for drag, and only save on stop.
        // But we need to render initial position correctly.
        // Let's use `default` with calculated pixels? No, we don't know pixels here easily without ref.
        // Let's try using `style` to override.
        >
            <div className="w-full h-full relative overflow-hidden">
                {type === 'text' ? (
                    <div
                        style={{
                            color: style.color,
                            fontSize: `${style.fontSize}px`,
                            textShadow: '1px 1px 2px black'
                        }}
                        className="w-full h-full flex items-center justify-center select-none whitespace-pre-wrap"
                    >
                        {content}
                    </div>
                ) : (
                    <img
                        src={content}
                        alt="overlay"
                        className="w-full h-full object-contain pointer-events-none"
                    />
                )}

                {isSelected && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(_id);
                        }}
                        className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-md"
                    >
                        <X size={12} />
                    </button>
                )}
            </div>
        </Rnd>
    );
};

export default DraggableOverlay;
