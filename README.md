# 🎥 StreamLive - RTSP Livestream Overlay Manager

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-4.0-646CFF?style=for-the-badge&logo=vite)
![Python](https://img.shields.io/badge/Python-3.9-3776AB?style=for-the-badge&logo=python)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask)
![MongoDB](https://img.shields.io/badge/MongoDB-4.4-47A248?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)


A powerful, full-stack web application for playing RTSP livestreams with real-time, draggable, and resizable overlays.

[🚀 Live Demo](#) • [📖 API Docs](#api-documentation) • [🐛 Report Bug](https://github.com/Annu881/StreamLive/issues)

![StreamLive Dashboard](screenshots/dashboard-preview.png)

</div>

---

## 📑 Table of Contents

- [🎯 Overview](#-overview)
- [🏗️ Architecture](#️-architecture)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📦 Getting Started](#-getting-started)
- [🌐 Deployment Guide](#-deployment-guide)
- [📊 API Documentation](#-api-documentation)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🎯 Overview

StreamLive is a production-ready application that allows users to play RTSP streams directly in the browser (converted to HLS) and manage dynamic content such as text and images. The overlays are fully interactive—draggable, resizable, and persistent.

### Key Highlights

- 📺 **RTSP to HLS Streaming** - Seamlessly converts and plays RTSP streams in modern browsers using FFmpeg and HLS.js.
- 🎨 **Dynamic Overlays** - Create, edit, and delete text and image overlays in real-time.
- 🖱️ **Interactive UI** - Drag and drop overlays to position them, and resize them to fit your needs.
- 💾 **Persistent State** - All overlay configurations (position, size, content) are saved to MongoDB.
- ⚡ **Real-time Updates** - Immediate visual feedback for all overlay changes.
- 📱 **Responsive Design** - Built with React and Tailwind CSS for a modern, fluid user experience.

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│                      (Web Browser / Mobile)                      │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTPS
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND - Vite React                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   React 18   │  │   HLS.js     │  │  Tailwind    │          │
│  │   UI Logic   │  │ Video Player │  │   Styling    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└────────────────────────────┬────────────────────────────────────┘
                             │ REST API / HLS Stream
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND - Flask                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │    Flask     │  │    FFmpeg    │  │   PyMongo    │          │
│  │    Server    │  │  Transcoder  │  │     ORM      │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└────────────────────────────┬────────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                ▼                         ▼
    ┌───────────────────┐     ┌───────────────────┐
    │     MongoDB       │     │   RTSP Source     │
    │    (Atlas/Local)  │     │  (Camera/Stream)  │
    │    Persistence    │     │    Input Video    │
    └───────────────────┘     └───────────────────┘
```

### Request Flow

```
1. User Action (Browser)
   ↓
2. React Frontend (Vite)
   ↓
3. API Request → Flask Backend
   ↓
4. Process Request
   ├─ Stream: FFmpeg converts RTSP -> HLS (.m3u8)
   └─ Overlays: CRUD operations on MongoDB
   ↓
5. Return JSON Response / Video Segments
   ↓
6. Update UI with Video/Overlays
```

---

## ✨ Features

### 📺 Streaming Engine
- **RTSP Support** - Connect to any standard RTSP stream.
- **HLS Conversion** - Real-time transcoding to HLS for browser compatibility.
- **Low Latency** - Optimized FFmpeg settings for minimal delay.

### 🎨 Overlay Management
- **Text & Images** - Support for multiple overlay types.
- **Drag & Drop** - Intuitive positioning using `react-draggable`.
- **Resizing** - Easy resizing with `react-rnd`.
- **Custom Styling** - Control colors, fonts, and opacity.

### 💾 Data Persistence
- **MongoDB Integration** - Stores overlay coordinates, dimensions, and content.
- **Auto-Save** - Changes are automatically persisted.

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose | Version |
|------------|---------|---------|
| [React](https://reactjs.org/) | UI Library | 18.x |
| [Vite](https://vitejs.dev/) | Build Tool | 4.x |
| [TailwindCSS](https://tailwindcss.com/) | Styling | 3.x |
| [HLS.js](https://github.com/video-dev/hls.js/) | Video Player | Latest |
| [Lucide React](https://lucide.dev/) | Icons | Latest |
| [React Draggable](https://github.com/react-grid-layout/react-draggable) | Drag Interactions | Latest |

### Backend
| Technology | Purpose | Version |
|------------|---------|---------|
| [Python](https://www.python.org/) | Language | 3.9+ |
| [Flask](https://flask.palletsprojects.com/) | Web Framework | 3.0+ |
| [MongoDB](https://www.mongodb.com/) | Database | 4.4+ |
| [FFmpeg](https://ffmpeg.org/) | Media Processing | 4.4+ |
| [PyMongo](https://pymongo.readthedocs.io/) | DB Driver | 4.6+ |

---

## 📦 Getting Started

### Prerequisites

```bash
Node.js >= 16.0.0
Python >= 3.9
MongoDB >= 4.4
FFmpeg (Installed and in PATH)
```

### Quick Start

#### 1️⃣ Clone Repository

```bash
git clone https://github.com/Annu881/StreamLive.git
cd StreamLive
```

#### 2️⃣ Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
# Create .env file with:
# MONGO_URI=mongodb://localhost:27017/streamlive

# Start server
python run.py
```

**Backend runs on:** `http://localhost:5000`

#### 3️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend runs on:** `http://localhost:5173`

---

## 🌐 Deployment Guide

### Backend Deployment (Render/Railway)

1. **Create Service**
   - Connect GitHub repo.
   - Set build command: `pip install -r requirements.txt`.
   - Set start command: `gunicorn run:app`.
   - Ensure FFmpeg is available in the environment.

2. **Environment Variables**
   ```bash
   MONGO_URI=<your-mongodb-uri>
   ```

### Frontend Deployment (Vercel)

1. **Import Project**
   - Set root directory: `frontend`.
   - Vercel auto-detects Vite.

2. **Environment Variables**
   ```bash
   VITE_API_URL=https://your-backend-url.com
   ```

---

## 📊 API Documentation

### Stream Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/stream/start` | Start RTSP stream conversion |
| POST | `/api/stream/stop` | Stop the current stream |
| GET | `/api/stream/status` | Get current stream status |

### Overlay Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/overlays` | Retrieve all saved overlays |
| POST | `/api/overlays` | Create a new overlay |
| PUT | `/api/overlays/<id>` | Update overlay properties |
| DELETE | `/api/overlays/<id>` | Delete an overlay |

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to branch** (`git push origin feature/AmazingFeature`)
5. **Open Pull Request**

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

**Annu881**

- GitHub: [@Annu881](https://github.com/Annu881)
- Repository: [StreamLive](https://github.com/Annu881/StreamLive)

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Made with ❤️ by [Annu881](https://github.com/Annu881)

</div>
