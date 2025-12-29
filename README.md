# Optical Link // A-34 (Gesture Control Interface)

A sci-fi themed gesture control interface that uses computer vision to control system volume.

## Project Structure
- **backend/**: Python Flask server with OpenCV and MediaPipe for hand tracking.
- **frontend/**: React/Vite application with a Cyberpunk/Sci-Fi UI.

## Prerequisites
- Python 3.x
- Node.js & npm
- A webcam

## Setup & Running

### 1. Backend
Navigate to the backend directory and install dependencies:
```bash
cd backend
pip install -r requirements.txt
```

Run the backend server:
```bash
python3 app.py
```
Server runs on: `http://127.0.0.1:5001`

### 2. Frontend
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

Run the frontend development server:
```bash
npm run dev
```
Frontend runs on: `http://localhost:5173`

## Usage
1. Open the frontend in your browser.
2. Click **"INITIATE LINK"** to start the camera feed.
3. Use hand gestures to control volume:
   - **Pinch** thumb and index finger.
   - **Move apart** to increase volume.
   - **Move closer** to decrease volume.
