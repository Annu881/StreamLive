import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Menu } from 'lucide-react';
import Header from './components/Header';
import VideoPlayer from './components/VideoPlayer';
import OverlayCanvas from './components/OverlayCanvas';
import OverlayPanel from './components/OverlayPanel';
import { useOverlays } from './hooks/useOverlays';
import { useStream } from './hooks/useStream';

function App() {
  const {
    overlays,
    createOverlay,
    updateOverlay,
    deleteOverlay,
    refreshOverlays
  } = useOverlays();

  const {
    isStreaming,
    hlsUrl,
    activeUrl,
    loading: streamLoading,
    startStream,
    stopStream,
    checkStatus
  } = useStream();

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedOverlayId, setSelectedOverlayId] = useState(null);

  // Check stream status on mount
  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  const handleSelectOverlay = (id) => {
    setSelectedOverlayId(id);
    if (id && !isPanelOpen) {
      // Optional: Open panel when selecting? Maybe not.
    }
  };

  return (
    <div className="min-h-screen bg-dark text-slate-100 flex flex-col font-sans overflow-hidden">
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1E293B',
          color: '#fff',
          border: '1px solid #334155'
        }
      }} />

      <Header
        isStreaming={isStreaming}
        activeUrl={activeUrl}
        onStartStream={startStream}
        onStopStream={stopStream}
        isLoading={streamLoading}
      />

      <main className="flex-1 relative flex overflow-hidden">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col p-4 md:p-6 overflow-hidden relative">

          {/* Video Container */}
          <div className="flex-1 flex items-center justify-center relative w-full h-full max-h-full">
            <div className="relative w-full aspect-video max-h-full bg-black rounded-xl shadow-2xl overflow-hidden border border-slate-800">
              <VideoPlayer src={hlsUrl} isStreaming={isStreaming} />

              <OverlayCanvas
                overlays={overlays}
                selectedId={selectedOverlayId}
                onSelect={handleSelectOverlay}
                onUpdate={updateOverlay}
                onDelete={deleteOverlay}
              />
            </div>
          </div>

          {/* Floating Toggle Button for Panel */}
          {!isPanelOpen && (
            <button
              onClick={() => setIsPanelOpen(true)}
              className="absolute top-6 right-6 z-30 bg-primary text-dark p-3 rounded-full shadow-lg hover:shadow-glow transition-all transform hover:scale-105"
            >
              <Menu size={24} />
            </button>
          )}
        </div>

        {/* Sidebar Panel */}
        <OverlayPanel
          isOpen={isPanelOpen}
          onClose={() => setIsPanelOpen(false)}
          overlays={overlays}
          onSelect={handleSelectOverlay}
          onDelete={deleteOverlay}
          onCreate={createOverlay}
        />
      </main>
    </div>
  );
}

export default App;
