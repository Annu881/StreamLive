import React, { useState } from 'react';
import { Type, Image, Plus } from 'lucide-react';

const AddOverlayForm = ({ onSubmit, isLoading }) => {
    const [type, setType] = useState('text');
    const [formData, setFormData] = useState({
        content: '',
        color: '#FFFFFF',
        fontSize: 24,
        x: 10,
        y: 10,
        width: 20,
        height: 10
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            type,
            content: formData.content,
            position: {
                x: parseFloat(formData.x),
                y: parseFloat(formData.y)
            },
            size: {
                width: parseFloat(formData.width),
                height: parseFloat(formData.height)
            },
            style: type === 'text' ? {
                color: formData.color,
                fontSize: parseInt(formData.fontSize)
            } : {}
        };

        onSubmit(payload);
        // Reset form
        setFormData({
            content: '',
            color: '#FFFFFF',
            fontSize: 24,
            x: 10,
            y: 10,
            width: 20,
            height: 10
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-4">
            <div className="flex space-x-2 mb-4">
                <button
                    type="button"
                    onClick={() => setType('text')}
                    className={`flex-1 flex items-center justify-center py-2 rounded-lg transition-colors ${type === 'text' ? 'bg-primary text-dark font-bold' : 'bg-slate-700 text-slate-300'}`}
                >
                    <Type size={18} className="mr-2" /> Text
                </button>
                <button
                    type="button"
                    onClick={() => setType('image')}
                    className={`flex-1 flex items-center justify-center py-2 rounded-lg transition-colors ${type === 'image' ? 'bg-secondary text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
                >
                    <Image size={18} className="mr-2" /> Image
                </button>
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-400">Content</label>
                {type === 'text' ? (
                    <textarea
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Enter text..."
                        className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-primary outline-none"
                        required
                    />
                ) : (
                    <input
                        type="url"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Image URL..."
                        className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-2 focus:ring-secondary outline-none"
                        required
                    />
                )}
            </div>

            {type === 'text' && (
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-400">Color</label>
                        <input
                            type="color"
                            name="color"
                            value={formData.color}
                            onChange={handleChange}
                            className="w-full h-10 rounded-md cursor-pointer"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-400">Size (px)</label>
                        <input
                            type="number"
                            name="fontSize"
                            value={formData.fontSize}
                            onChange={handleChange}
                            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white outline-none"
                        />
                    </div>
                </div>
            )}

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">X Position (%)</label>
                    <input
                        type="number"
                        name="x"
                        value={formData.x}
                        onChange={handleChange}
                        min="0"
                        max="100"
                        className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">Y Position (%)</label>
                    <input
                        type="number"
                        name="y"
                        value={formData.y}
                        onChange={handleChange}
                        min="0"
                        max="100"
                        className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white outline-none"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">Width (%)</label>
                    <input
                        type="number"
                        name="width"
                        value={formData.width}
                        onChange={handleChange}
                        min="0"
                        max="100"
                        className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">Height (%)</label>
                    <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        min="0"
                        max="100"
                        className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white outline-none"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-2 rounded-lg shadow-lg hover:shadow-glow transition-all flex items-center justify-center"
            >
                {isLoading ? 'Creating...' : <><Plus size={20} className="mr-2" /> Create Overlay</>}
            </button>
        </form>
    );
};

export default AddOverlayForm;
