# 🎥 StreamLive - RTSP Livestream Overlay Manager

![StreamLive Dashboard](screenshots/dashboard-preview.png)

StreamLive is a powerful, full-stack web application designed for real-time management of RTSP livestreams. It allows users to play RTSP streams directly in the browser (converted to HLS) and overlay dynamic content such as text and images. The overlays are fully interactive—draggable, resizable, and persistent.

## 🚀 Features

- **📺 RTSP to HLS Streaming**: Seamlessly converts and plays RTSP streams in modern browsers using FFmpeg and HLS.js.
- **🎨 Dynamic Overlays**: Create, edit, and delete text and image overlays in real-time.
- **🖱️ Interactive UI**: Drag and drop overlays to position them, and resize them to fit your needs.
- **💾 Persistent State**: All overlay configurations (position, size, content) are saved to MongoDB, ensuring your setup is preserved.
- **⚡ Real-time Updates**: Immediate visual feedback for all overlay changes.
- **📱 Responsive Design**: Built with React and Tailwind CSS for a modern, fluid user experience.

## 🛠️ Tech Stack

### Backend
- **Language**: Python 3.9+
- **Framework**: Flask
- **Database**: MongoDB
- **Media Processing**: FFmpeg
- **Libraries**: `flask-cors`, `pymongo`, `python-dotenv`

### Frontend
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS
- **Video Player**: HLS.js
- **Interactivity**: `react-draggable`, `react-rnd`
- **Icons**: Lucide React

## 📂 Project Structure

```
StreamLive/
├── backend/                # Flask Backend
│   ├── app/               # Application logic (routes, models)
│   ├── static/            # Static files (HLS segments)
│   ├── config.py          # Configuration settings
│   ├── run.py             # Entry point
│   └── requirements.txt   # Python dependencies
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── App.jsx        # Main application component
│   │   └── main.jsx       # Entry point
│   └── package.json       # Node.js dependencies
└── README.md               # Project Documentation
```

## 🏁 Getting Started

### Prerequisites
- **Python** 3.9 or higher
- **Node.js** 16 or higher
- **MongoDB** (Local or Atlas)
- **FFmpeg** installed and added to system PATH

### 1. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Create a virtual environment:
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Configure Environment:
    Create a `.env` file in the `backend` directory with your MongoDB URI:
    ```env
    MONGO_URI=mongodb://localhost:27017/streamlive
    ```
5.  Start the server:
    ```bash
    python run.py
    ```
    The backend will run on `http://localhost:5000`.

### 2. Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The frontend will run on `http://localhost:5173`.

## 📖 Usage

1.  **Start the Backend**: Ensure the Flask server is running.
2.  **Start the Frontend**: Open the application in your browser.
3.  **Input Stream URL**: Enter a valid RTSP URL (e.g., `rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mov`) or use a local file path if supported.
4.  **Manage Overlays**:
    - Click **"Add New"** to create a text or image overlay.
    - **Drag** overlays to position them on the video.
    - **Resize** overlays using the corner handles.
    - **Edit/Delete** overlays using the overlay manager panel.

## 🔌 API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/overlays` | Retrieve all saved overlays |
| `POST` | `/api/overlays` | Create a new overlay |
| `PUT` | `/api/overlays/<id>` | Update an existing overlay |
| `DELETE` | `/api/overlays/<id>` | Delete an overlay |
| `POST` | `/api/stream/start` | Start RTSP stream conversion |
| `POST` | `/api/stream/stop` | Stop the current stream |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
