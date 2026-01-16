import subprocess
import os
import signal
from flask import current_app

class StreamService:
    def __init__(self):
        self.process = None
        self.current_rtsp_url = None

    def start_stream(self, rtsp_url):
        if self.process:
            self.stop_stream()

        self.current_rtsp_url = rtsp_url
        output_path = current_app.config['STREAM_OUTPUT_PATH']
        
        # Ensure output directory exists
        os.makedirs(output_path, exist_ok=True)
        
        # Clean up old segments
        for f in os.listdir(output_path):
            if f.endswith(".ts") or f.endswith(".m3u8"):
                os.remove(os.path.join(output_path, f))

        output_file = os.path.join(output_path, 'output.m3u8')
        
        command = ['ffmpeg']
        
        if rtsp_url.startswith('rtsp://'):
            command.extend(['-rtsp_transport', 'tcp'])
            
        command.extend([
            '-i', rtsp_url,
            '-c:v', 'libx264',
            '-preset', 'ultrafast',
            '-tune', 'zerolatency',
            '-c:a', 'aac',
            '-ar', '44100',
            '-b:a', '128k',
            '-f', 'hls',
            '-hls_time', '2',
            '-hls_list_size', '5',
            '-hls_flags', 'delete_segments+append_list',
            '-start_number', '0',
            output_file
        ])

        try:
            # Run in background
            log_file = open('ffmpeg_log.txt', 'w')
            self.process = subprocess.Popen(
                command,
                stdout=log_file,
                stderr=log_file
            )
            return {"success": True, "hlsUrl": "/static/stream/output.m3u8"}
        except FileNotFoundError:
            return {"success": False, "error": "FFmpeg is not installed. Please install it using 'sudo apt install ffmpeg'."}
        except Exception as e:
            return {"success": False, "error": str(e)}

    def stop_stream(self):
        if self.process:
            self.process.send_signal(signal.SIGTERM)
            self.process.wait()
            self.process = None
            self.current_rtsp_url = None
            return {"success": True, "message": "Stream stopped"}
        return {"success": True, "message": "No stream running"}

    def get_status(self):
        is_streaming = self.process is not None and self.process.poll() is None
        return {
            "success": True,
            "isStreaming": is_streaming,
            "hlsUrl": "/static/stream/output.m3u8" if is_streaming else None,
            "rtspUrl": self.current_rtsp_url if is_streaming else None
        }

stream_service = StreamService()
