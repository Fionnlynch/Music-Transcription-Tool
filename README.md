# 🎵 Music Transcription Tool

A browser-based audio utility built to help musicians slow down, isolate, and transcribe tracks locally without uploading files to a server.

---

### ✨ Features

* **Instrument Isolation (Frequency Filter):** Uses the browser's Web Audio API (`BiquadFilterNode`) to focus on the 1kHz midrange, reducing heavy bass and treble so buried instruments and vocals are easier to hear.
* **Real-Time Speed Control:** Adjusts audio playback speed smoothly between **0.5x and 1.5x** using JavaScript (`playbackRate`) without needing external software.
* **Local & Private Playback:** Loads audio files directly into the browser using `URL.createObjectURL`, keeping files on your device with zero server uploads.
* **Clean, Responsive Interface:** Built with semantic HTML, CSS variables, and an object-oriented JavaScript structure (`VisualizerTheme`) to manage UI settings cleanly.

---

### 💻 Tech Stack
* **HTML & CSS** (Semantic layout, CSS custom properties)
* **JavaScript** (Web Audio API, DOM manipulation, Object-Oriented Programming)

---

### 🚀 How to Run Locally
1. Clone or download this repository to your computer.
2. Open `index.html` in any modern web browser (Chrome, Safari, Firefox, or Edge).
3. Select an audio file from your device and use the controls to adjust playback speed or toggle frequency isolation.

---

### 🔮 Planned Improvements
* **Live Audio Waveform:** Connect an `AnalyserNode` to an HTML `<canvas>` element to display a real-time visual waveform as tracks play.
