import React, { useState } from 'react';
import { Radio, PlayCircle, StopCircle } from 'lucide-react';

const Header = ({ isStreaming, activeUrl, onStartStream, onStopStream, isLoading }) => {
    const [rtspUrl, setRtspUrl] = useState('rtsp://');

    React.useEffect(() => {
        if (activeUrl) {
            setRtspUrl(activeUrl);
        }
    }, [activeUrl]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isStreaming) {
            onStopStream();
        } else {
            onStartStream(rtspUrl);
        }
    };

    return (
        <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4 sticky top-0 z-40">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-glow">
                        <Radio className="text-white w-6 h-6" />
                    </div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">
                        Stream<span className="text-primary">Flow</span>
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="flex-1 max-w-2xl w-full flex items-center space-x-2">
                    <input
                        type="text"
                        value={rtspUrl}
                        onChange={(e) => setRtspUrl(e.target.value)}
                        placeholder="Enter RTSP URL (e.g., rtsp://...)"
                        className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary outline-none transition-all"
                        disabled={isStreaming}
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`px-6 py-2 rounded-lg font-bold flex items-center transition-all shadow-lg ${isStreaming
                            ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/20'
                            : 'bg-primary hover:bg-cyan-400 text-dark shadow-primary/20'
                            }`}
                    >
                        {isLoading ? (
                            <span className="animate-pulse">Processing...</span>
                        ) : isStreaming ? (
                            <><StopCircle className="mr-2" size={20} /> Stop</>
                        ) : (
                            <><PlayCircle className="mr-2" size={20} /> Start</>
                        )}
                    </button>
                </form>

                <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${isStreaming ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`} />
                    <span className="text-sm font-medium text-slate-400">
                        {isStreaming ? 'LIVE' : 'OFFLINE'}
                    </span>
                </div>
            </div>
        </header>
    );
};

export default Header;
