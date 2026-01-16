import React from 'react';
import { Trash2, Edit, Type, Image } from 'lucide-react';

const OverlayList = ({ overlays, onSelect, onDelete }) => {
    if (overlays.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                <p>No overlays yet</p>
            </div>
        );
    }

    return (
        <div className="space-y-3 p-4">
            {overlays.map(overlay => (
                <div
                    key={overlay._id}
                    className="bg-slate-800 rounded-lg p-3 flex items-center justify-between border border-slate-700 hover:border-primary transition-colors cursor-pointer group"
                    onClick={() => onSelect(overlay._id)}
                >
                    <div className="flex items-center space-x-3 overflow-hidden">
                        <div className={`p-2 rounded-lg ${overlay.type === 'text' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}`}>
                            {overlay.type === 'text' ? <Type size={16} /> : <Image size={16} />}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                                {overlay.type === 'text' ? overlay.content : 'Image Overlay'}
                            </p>
                            <p className="text-xs text-slate-400">
                                {overlay.position.x.toFixed(0)}% x {overlay.position.y.toFixed(0)}%
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(overlay._id);
                        }}
                        className="text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-2"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default OverlayList;
