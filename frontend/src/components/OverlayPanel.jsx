import React, { useState } from 'react';
import { Plus, List, X, ChevronRight } from 'lucide-react';
import AddOverlayForm from './AddOverlayForm';
import OverlayList from './OverlayList';

const OverlayPanel = ({ isOpen, onClose, overlays, onSelect, onDelete, onCreate }) => {
    const [activeTab, setActiveTab] = useState('add');

    return (
        <div
            className={`fixed top-0 right-0 h-full w-96 bg-slate-900/95 backdrop-blur-md border-l border-slate-800 shadow-2xl transform transition-transform duration-300 z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
                <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Overlay Manager
                </h2>
                <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                    <X size={24} />
                </button>
            </div>

            <div className="flex border-b border-slate-800">
                <button
                    onClick={() => setActiveTab('add')}
                    className={`flex-1 py-3 text-sm font-medium transition-colors flex items-center justify-center ${activeTab === 'add' ? 'text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-white'}`}
                >
                    <Plus size={16} className="mr-2" /> Add New
                </button>
                <button
                    onClick={() => setActiveTab('list')}
                    className={`flex-1 py-3 text-sm font-medium transition-colors flex items-center justify-center ${activeTab === 'list' ? 'text-secondary border-b-2 border-secondary' : 'text-slate-400 hover:text-white'}`}
                >
                    <List size={16} className="mr-2" /> Manage ({overlays.length})
                </button>
            </div>

            <div className="overflow-y-auto h-[calc(100%-8rem)]">
                {activeTab === 'add' ? (
                    <AddOverlayForm onSubmit={onCreate} />
                ) : (
                    <OverlayList
                        overlays={overlays}
                        onSelect={onSelect}
                        onDelete={onDelete}
                    />
                )}
            </div>
        </div>
    );
};

export default OverlayPanel;
