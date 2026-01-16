import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Play, Pause, Volume2, VolumeX, Maximize, Loader2 } from 'lucide-react';

const VideoPlayer = ({ src, isStreaming }) => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let hls;

        if (src && isStreaming) {
            setIsLoading(true);
            setError(null);

            if (Hls.isSupported()) {
                hls = new Hls({
                    debug: false,
                    enableWorker: true,
                    lowLatencyMode: true,
                });

                hls.loadSource(`http://localhost:5000${src}`);
                hls.attachMedia(videoRef.current);

                hls.on(Hls.Events.MEDIA_ATTACHED, () => {
                    videoRef.current.muted = true; // Auto-play requires muted often
                    videoRef.current.play().catch(e => console.log("Autoplay blocked", e));
                });

                hls.on(Hls.Events.MANIFEST_PARSED, () => {
                    setIsLoading(false);
                    setIsPlaying(true);
                });

                hls.on(Hls.Events.ERROR, (event, data) => {
                    if (data.fatal) {
                        switch (data.type) {
                            case Hls.ErrorTypes.NETWORK_ERROR:
                                console.error("Network error encountered");
                                hls.startLoad();
                                break;
                            case Hls.ErrorTypes.MEDIA_ERROR:
                                console.error("Media error encountered");
                                hls.recoverMediaError();
                                break;
                            default:
                                console.error("Fatal error, cannot recover");
                                hls.destroy();
                                setError("Stream failed to load");
                                break;
                        }
                    }
                });
            } else if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
                videoRef.current.src = `http://localhost:5000${src}`;
                videoRef.current.addEventListener('loadedmetadata', () => {
                    videoRef.current.play();
                    setIsLoading(false);
                    setIsPlaying(true);
                });
            }
        } else {
            setIsLoading(false);
        }

        return () => {
            if (hls) {
                hls.destroy();
            }
        };
    }, [src, isStreaming]);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const toggleFullscreen = () => {
        if (videoRef.current) {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else {
                videoRef.current.requestFullscreen();
            }
        }
    };

    return (
        <div className="relative w-full h-full bg-black rounded-xl overflow-hidden group shadow-2xl border border-slate-800">
            {!isStreaming && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900 z-10">
                    <div className="text-slate-400 flex flex-col items-center">
                        <div className="w-16 h-16 mb-4 rounded-full bg-slate-800 flex items-center justify-center">
                            <Play className="w-8 h-8 ml-1" />
                        </div>
                        <p className="text-lg font-medium">Start stream to view content</p>
                    </div>
                </div>
            )}

            {isLoading && isStreaming && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-20 backdrop-blur-sm">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                </div>
            )}

            {error && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-20">
                    <p className="text-red-500 font-medium">{error}</p>
                </div>
            )}

            <video
                ref={videoRef}
                className="w-full h-full object-contain"
                playsInline
            />

            {/* Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <button onClick={togglePlay} className="text-white hover:text-primary transition-colors">
                            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                        </button>
                        <button onClick={toggleMute} className="text-white hover:text-primary transition-colors">
                            {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                        </button>
                    </div>
                    <button onClick={toggleFullscreen} className="text-white hover:text-primary transition-colors">
                        <Maximize className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;
