FreqFlow – Audio Visualizer Web App

FreqFlow is an audio visualization web application that transforms sound into dynamic, interactive visuals. It is built using modern frontend technologies and renders real-time frequency-based animations from both microphone input and uploaded audio files.

Live Demo

https://freq-flow.vercel.app/

Features
Real-time microphone input visualization
Audio file upload and visualization
Smooth and dynamic animations
High-performance rendering using Three.js
Responsive and modern user interface
Frequency-based visual effects using Web Audio API
How It Works

FreqFlow uses the Web Audio API to capture and analyze audio signals. The frequency data extracted from the audio is processed and passed into a Three.js rendering engine, which generates real-time visual animations based on sound intensity and frequency variations.

Tech Stack
Frontend: React.js
3D Rendering: Three.js
Audio Processing: Web Audio API
Styling: CSS / Bootstrap
Build Tool: Vite or Create React App





Project Structure
src/
│
├── components/
│   ├── UI/
│   │   ├── Navbar.jsx
│   │   ├── ControlsPanel.jsx
│   │   └── Loader.jsx
│
├── core/
│   └── render/
│       └── Renderer.jsx
│
├── utils/
│   ├── math.js
│   ├── color.js
│   └── performance.js
│
├── hooks/
│   └── useAudio.js
│
└── App.jsx




Installation and Setup
# Clone the repository
git clone https://github.com/your-username/freqflow.git

# Navigate into the project directory
cd freqflow

# Install dependencies
npm install

# Run the development server
npm run dev


Screenshots
![alt text](image.png)

Future Improvements
Additional visualization modes
Audio controls such as bass and treble adjustment
Custom themes and color palettes
Mobile responsiveness improvements
Beat detection using advanced algorithms
Contributing

Contributions are welcome. You can fork the repository and submit a pull request with improvements.

License

This project is licensed under the MIT License.

Author

Shashank Kumar
GitHub: https://github.com/shashanks226

