export class BreathingSystem {
    constructor() {
        this.isCalibrated = false;
        this.breathingPattern = null;
        this.breathingData = {
            rhythm: 0,
            intensity: 0,
            phase: 'inhale', // 'inhale', 'exhale', 'hold'
            timestamp: 0
        };
        this.listeners = new Map();
        this.audioContext = null;
        this.mediaStream = null;
        this.analyser = null;
        this.dataArray = null;
        this.animationId = null;
    }

    async initialize() {
        try {
            // Initialize Web Audio API
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Get microphone access
            this.mediaStream = await navigator.mediaDevices.getUserMedia({ 
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                } 
            });
            
            // Create analyser
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 256;
            this.analyser.smoothingTimeConstant = 0.8;
            
            // Connect microphone to analyser
            const source = this.audioContext.createMediaStreamSource(this.mediaStream);
            source.connect(this.analyser);
            
            // Create data array for frequency analysis
            this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
            
            // Start breathing detection
            this.startBreathingDetection();
            
            console.log('Breathing system initialized');
            
        } catch (error) {
            console.error('Failed to initialize breathing system:', error);
            // Fallback to simulated breathing
            this.startSimulatedBreathing();
        }
    }

    async startCalibration() {
        return new Promise((resolve) => {
            this.showCalibrationUI();
            
            // Listen for calibration completion
            this.on('calibrationComplete', () => {
                this.isCalibrated = true;
                this.hideCalibrationUI();
                resolve();
            });
            
            // Auto-complete calibration after 10 seconds
            setTimeout(() => {
                if (!this.isCalibrated) {
                    this.completeCalibration();
                    resolve();
                }
            }, 10000);
        });
    }

    showCalibrationUI() {
        const calibrationUI = document.createElement('div');
        calibrationUI.id = 'breathing-calibration';
        calibrationUI.innerHTML = `
            <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                        background: rgba(0,0,0,0.8); padding: 2rem; border-radius: 8px; 
                        text-align: center; z-index: 1000;">
                <h3>Breathe Calibration</h3>
                <p>Please breathe naturally for a few moments</p>
                <div class="breathing-circle" style="width: 100px; height: 100px; 
                     border: 2px solid #333; border-radius: 50%; margin: 1rem auto;
                     animation: breathe 4s ease-in-out infinite;"></div>
                <button id="complete-calibration" style="margin-top: 1rem; padding: 0.5rem 1rem; 
                        background: #333; color: white; border: none; border-radius: 4px; cursor: pointer;">
                    Complete Calibration
                </button>
            </div>
        `;
        
        document.body.appendChild(calibrationUI);
        
        // Add click handler
        document.getElementById('complete-calibration').onclick = () => {
            this.completeCalibration();
        };
    }

    hideCalibrationUI() {
        const calibrationUI = document.getElementById('breathing-calibration');
        if (calibrationUI) {
            calibrationUI.remove();
        }
    }

    completeCalibration() {
        this.emit('calibrationComplete');
    }

    startBreathingDetection() {
        const detectBreathing = () => {
            if (this.analyser && this.dataArray) {
                this.analyser.getByteFrequencyData(this.dataArray);
                
                // Analyze frequency data for breathing patterns
                const breathingData = this.analyzeBreathingPattern();
                
                if (breathingData) {
                    this.updateBreathingData(breathingData);
                    this.emit('breathDetected', breathingData);
                }
            }
            
            this.animationId = requestAnimationFrame(detectBreathing);
        };
        
        detectBreathing();
    }

    analyzeBreathingPattern() {
        if (!this.dataArray) return null;
        
        // Calculate average frequency amplitude
        let sum = 0;
        for (let i = 0; i < this.dataArray.length; i++) {
            sum += this.dataArray[i];
        }
        const average = sum / this.dataArray.length;
        
        // Detect breathing rhythm based on frequency changes
        const currentTime = Date.now();
        const timeDiff = currentTime - this.breathingData.timestamp;
        
        // Simple breathing detection algorithm
        let phase = this.breathingData.phase;
        let intensity = average / 255; // Normalize to 0-1
        
        // Detect phase changes based on amplitude changes
        if (average > this.breathingData.intensity * 255 * 1.1) {
            phase = 'inhale';
        } else if (average < this.breathingData.intensity * 255 * 0.9) {
            phase = 'exhale';
        }
        
        // Calculate rhythm (breaths per minute)
        let rhythm = this.breathingData.rhythm;
        if (phase === 'inhale' && this.breathingData.phase === 'exhale') {
            // One breath cycle completed
            const cycleTime = timeDiff / 1000; // Convert to seconds
            rhythm = 60 / cycleTime; // Breaths per minute
        }
        
        return {
            rhythm: Math.min(rhythm, 30), // Cap at 30 BPM
            intensity: Math.min(intensity, 1),
            phase: phase,
            timestamp: currentTime
        };
    }

    startSimulatedBreathing() {
        // Fallback breathing simulation
        let phase = 'inhale';
        let intensity = 0.5;
        
        setInterval(() => {
            // Simulate breathing cycle
            if (phase === 'inhale') {
                intensity += 0.02;
                if (intensity >= 1) {
                    phase = 'exhale';
                }
            } else {
                intensity -= 0.02;
                if (intensity <= 0.3) {
                    phase = 'inhale';
                }
            }
            
            const breathingData = {
                rhythm: 12, // 12 breaths per minute
                intensity: intensity,
                phase: phase,
                timestamp: Date.now()
            };
            
            this.updateBreathingData(breathingData);
            this.emit('breathDetected', breathingData);
        }, 100);
    }

    updateBreathingData(newData) {
        this.breathingData = { ...this.breathingData, ...newData };
    }

    processBreathingInput(data) {
        // Process breathing input for scene synchronization
        const { rhythm, intensity, phase } = data;
        
        // Store breathing pattern for AI analysis
        if (!this.breathingPattern) {
            this.breathingPattern = [];
        }
        
        this.breathingPattern.push({
            rhythm,
            intensity,
            phase,
            timestamp: Date.now()
        });
        
        // Keep only last 100 data points
        if (this.breathingPattern.length > 100) {
            this.breathingPattern.shift();
        }
    }

    getBreathingPattern() {
        return this.breathingPattern;
    }

    getCurrentBreathingData() {
        return this.breathingData;
    }

    // Event system
    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    emit(event, data) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).forEach(callback => {
                callback(data);
            });
        }
    }

    destroy() {
        // Stop breathing detection
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        // Stop audio context
        if (this.audioContext) {
            this.audioContext.close();
        }
        
        // Stop media stream
        if (this.mediaStream) {
            this.mediaStream.getTracks().forEach(track => track.stop());
        }
        
        // Clear listeners
        this.listeners.clear();
    }
}