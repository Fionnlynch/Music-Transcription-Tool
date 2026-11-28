// Grab HTML elements from the page
const audioFile = document.getElementById('audio-file');
const audioPlayer = document.getElementById('audio-player');
const speedSlider = document.getElementById('speed-slider');
const speedValue = document.getElementById('speed-value');
const filterSlider = document.getElementById('filter-slider');
const filterStatus = document.getElementById('filter-status');

// Web Audio API variables
let audioContext;
let trackNode;
let biquadFilter;

// 1. Set up the Web Audio routing on first user interaction
function initAudioGraph() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Connect the HTML audio player to the Web Audio API
        trackNode = audioContext.createMediaElementSource(audioPlayer);
        
        // Create a bandpass filter focused around 1kHz to help isolate instruments/vocals
        biquadFilter = audioContext.createBiquadFilter();
        biquadFilter.type = "bandpass";
        biquadFilter.frequency.value = 1000;
        biquadFilter.Q.value = 1.0;
        
        // Default state: bypass filter and send audio straight to speakers
        trackNode.connect(audioContext.destination);
        biquadFilter.connect(audioContext.destination);
    }
}

// 2. Load a local audio file into the player without uploading to a server
audioFile.addEventListener('change', function(event) {
    const file = event.target.files;
    if (file && file[0]) {
        const fileURL = URL.createObjectURL(file[0]);
        audioPlayer.src = fileURL;
    }
});

// 3. Adjust playback speed in real time (0.5x to 1.5x)
speedSlider.addEventListener('input', function(event) {
    const speed = event.target.value;
    audioPlayer.playbackRate = speed;
    speedValue.textContent = `${parseFloat(speed).toFixed(1)}x`;
});

// 4. Toggle the 1kHz frequency filter on or off
filterSlider.addEventListener('input', function(event) {
    initAudioGraph();
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    const state = parseInt(event.target.value);
    
    // Clear existing routing from the audio source before switching paths
    trackNode.disconnect();

    if (state === 1) {
        // Route audio through the 1kHz bandpass filter
        biquadFilter.frequency.setValueAtTime(1000, audioContext.currentTime);
        trackNode.connect(biquadFilter);
        filterStatus.textContent = "ISOLATED (1kHz)";
        filterStatus.style.color = "#38bdf8";
    } else {
        // Bypass filter and route original audio directly to speakers
        trackNode.connect(audioContext.destination);
        filterStatus.textContent = "OFF";
        filterStatus.style.color = "#94a3b8";
    }
});

// =========================================================================
// PLANNED FEATURE: Visualizer Theme Settings (OOP Class Practice)
// =========================================================================

class VisualizerTheme {
    constructor(themeName, primaryColor, barWidth) {
        this.themeName = themeName;
        this.primaryColor = primaryColor;
        this.barWidth = barWidth;
    }

    logConfiguration() {
        console.log(`Visualizer Theme: [${this.themeName}] - Color: ${this.primaryColor}, Bar Width: ${this.barWidth}px`);
    }
}

// Create theme instances for upcoming canvas waveform visualizer
const cyberNeon = new VisualizerTheme("Cyber Neon", "#38bdf8", 3);
const classicSunset = new VisualizerTheme("Classic Sunset", "#f43f5e", 5);
const acousticMinimal = new VisualizerTheme("Acoustic Minimal", "#94a3b8", 2);

const availableThemes = [cyberNeon, classicSunset, acousticMinimal];
availableThemes.forEach(theme => theme.logConfiguration());

const activeTheme = availableThemes[0];
console.log(`Default visualizer theme ready: ${activeTheme.themeName}`);
