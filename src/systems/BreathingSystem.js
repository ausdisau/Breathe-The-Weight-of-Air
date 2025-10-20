export class BreathingSystem {
    constructor() {
        this.isCalibrated = false;
        this.isActive = false;
        this.breathingData = {
            rhythm: 0,
            intensity: 0,
            pattern: 'normal',
            syncLevel: 0
        };
        this.calibrationData = {
            baseline: 0,
            minIntensity: 0,
            maxIntensity: 0,
            averageRhythm: 0
        };
        this.listeners = [];
        this.microphone = null;
        this.audioContext = null;
        this.analyser = null;
        this.dataArray = null;
        this.breathingDetector = null;
    }
    
    async init() {
        try {
            await this.setupMicrophone();
            this.setupBreathingDetection();
            console.log('Breathing system initialized');
        } catch (error) {
            console.error('Failed to initialize breathing system:', error);
            // Fallback to simulated breathing for development
            this.enableSimulationMode();
        }
    }
    
    async setupMicrophone() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ 
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                } 
            });
            
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.microphone = this.audioContext.createMediaStreamSource(stream);
            this.analyser = this.audioContext.createAnalyser();
            
            this.analyser.fftSize = 2048;
            this.analyser.smoothingTimeConstant = 0.8;
            
            this.microphone.connect(this.analyser);
            
            const bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(bufferLength);
            
        } catch (error) {
            console.warn('Microphone access denied, using simulation mode');
            throw error;
        }
    }
    
    setupBreathingDetection() {
        this.breathingDetector = new BreathingDetector({
            onBreathDetected: (data) => this.handleBreathDetected(data),
            onCalibrationComplete: (data) => this.handleCalibrationComplete(data)
        });
    }
    
    enableSimulationMode() {
        console.log('Enabling breathing simulation mode');
        this.simulationMode = true;
        this.startSimulation();
    }
    
    startSimulation() {
        if (!this.simulationMode) return;
        
        // Simulate breathing patterns
        let time = 0;
        const simulateBreathing = () => {
            time += 0.016; // ~60fps
            
            // Simulate natural breathing rhythm
            const rhythm = Math.sin(time * 0.5) * 0.5 + 0.5;
            const intensity = Math.sin(time * 0.3) * 0.3 + 0.7;
            
            this.handleBreathDetected({
                rhythm: rhythm,
                intensity: intensity,
                pattern: 'simulated',
                timestamp: Date.now()
            });
            
            if (this.simulationMode) {
                requestAnimationFrame(simulateBreathing);
            }
        };
        
        simulateBreathing();
    }
    
    startCalibration() {
        console.log('Starting breathing calibration...');
        this.isCalibrating = true;
        this.calibrationStartTime = Date.now();
        this.calibrationSamples = [];
        
        if (this.simulationMode) {
            // Simulate calibration for development
            setTimeout(() => {
                this.handleCalibrationComplete({
                    baseline: 0.5,
                    minIntensity: 0.2,
                    maxIntensity: 0.8,
                    averageRhythm: 0.6
                });
            }, 3000);
        } else {
            this.breathingDetector.startCalibration();
        }
    }
    
    handleCalibrationComplete(data) {
        this.calibrationData = data;
        this.isCalibrated = true;
        this.isCalibrating = false;
        
        console.log('Breathing calibration complete:', data);
        this.notifyListeners('calibrationComplete', data);
    }
    
    handleBreathDetected(data) {
        if (!this.isCalibrated && !this.simulationMode) return;
        
        // Process breathing data
        this.breathingData = {
            ...data,
            syncLevel: this.calculateSyncLevel(data),
            timestamp: Date.now()
        };
        
        // Store calibration samples if calibrating
        if (this.isCalibrating) {
            this.calibrationSamples.push(data);
        }
        
        // Notify listeners
        this.notifyListeners('breathDetected', this.breathingData);
        
        // Update breathing pattern analysis
        this.updateBreathingPattern();
    }
    
    calculateSyncLevel(data) {
        if (!this.isCalibrated) return 0;
        
        const { baseline, minIntensity, maxIntensity, averageRhythm } = this.calibrationData;
        
        // Calculate how well the current breathing matches the calibrated pattern
        const intensityMatch = 1 - Math.abs(data.intensity - baseline) / (maxIntensity - minIntensity);
        const rhythmMatch = 1 - Math.abs(data.rhythm - averageRhythm);
        
        return (intensityMatch + rhythmMatch) / 2;
    }
    
    updateBreathingPattern() {
        const { rhythm, intensity } = this.breathingData;
        
        // Analyze breathing pattern
        if (rhythm < 0.3) {
            this.breathingData.pattern = 'shallow';
        } else if (rhythm > 0.7) {
            this.breathingData.pattern = 'deep';
        } else {
            this.breathingData.pattern = 'normal';
        }
        
        // Detect breathing anomalies
        if (intensity < 0.1) {
            this.breathingData.pattern = 'holding';
        } else if (intensity > 0.9) {
            this.breathingData.pattern = 'hyperventilating';
        }
    }
    
    // Breathing synchronization for scenes
    enableSynchronization() {
        this.synchronizationEnabled = true;
    }
    
    disableSynchronization() {
        this.synchronizationEnabled = false;
    }
    
    getBreathingSyncData() {
        if (!this.synchronizationEnabled) return null;
        
        return {
            rhythm: this.breathingData.rhythm,
            intensity: this.breathingData.intensity,
            pattern: this.breathingData.pattern,
            syncLevel: this.breathingData.syncLevel
        };
    }
    
    // Event system
    addListener(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    }
    
    removeListener(event, callback) {
        if (this.listeners[event]) {
            const index = this.listeners[event].indexOf(callback);
            if (index > -1) {
                this.listeners[event].splice(index, 1);
            }
        }
    }
    
    notifyListeners(event, data) {
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => callback(data));
        }
    }
    
    // Public API
    start() {
        this.isActive = true;
        if (!this.isCalibrated) {
            this.startCalibration();
        }
    }
    
    stop() {
        this.isActive = false;
        this.simulationMode = false;
    }
    
    getStatus() {
        return {
            isActive: this.isActive,
            isCalibrated: this.isCalibrated,
            isCalibrating: this.isCalibrating,
            breathingData: this.breathingData,
            calibrationData: this.calibrationData
        };
    }
    
    update(deltaTime) {
        if (!this.isActive) return;
        
        if (!this.simulationMode && this.analyser) {
            this.analyser.getByteFrequencyData(this.dataArray);
            this.breathingDetector.processAudioData(this.dataArray);
        }
    }
    
    destroy() {
        this.stop();
        
        if (this.microphone) {
            this.microphone.disconnect();
        }
        
        if (this.audioContext) {
            this.audioContext.close();
        }
        
        this.listeners = [];
    }
}

// Breathing detection algorithm
class BreathingDetector {
    constructor(options) {
        this.onBreathDetected = options.onBreathDetected;
        this.onCalibrationComplete = options.onCalibrationComplete;
        this.isCalibrating = false;
        this.samples = [];
        this.calibrationSamples = [];
        this.lastBreathTime = 0;
        this.breathThreshold = 0.1;
    }
    
    startCalibration() {
        this.isCalibrating = true;
        this.calibrationSamples = [];
        this.calibrationStartTime = Date.now();
    }
    
    processAudioData(dataArray) {
        // Calculate RMS (Root Mean Square) for volume detection
        const rms = Math.sqrt(
            dataArray.reduce((sum, value) => sum + value * value, 0) / dataArray.length
        ) / 255;
        
        const timestamp = Date.now();
        
        if (this.isCalibrating) {
            this.calibrationSamples.push({ rms, timestamp });
            
            // Complete calibration after 10 seconds
            if (timestamp - this.calibrationStartTime > 10000) {
                this.completeCalibration();
            }
        } else {
            this.detectBreathing(rms, timestamp);
        }
    }
    
    completeCalibration() {
        this.isCalibrating = false;
        
        // Calculate calibration data
        const rmsValues = this.calibrationSamples.map(s => s.rms);
        const baseline = rmsValues.reduce((sum, val) => sum + val, 0) / rmsValues.length;
        const minIntensity = Math.min(...rmsValues);
        const maxIntensity = Math.max(...rmsValues);
        
        // Calculate average rhythm (breaths per minute)
        const breathTimes = this.detectBreathTimes();
        const averageRhythm = breathTimes.length > 1 ? 
            (breathTimes.length * 60000) / (breathTimes[breathTimes.length - 1] - breathTimes[0]) : 0.5;
        
        this.onCalibrationComplete({
            baseline,
            minIntensity,
            maxIntensity,
            averageRhythm: Math.min(averageRhythm, 1)
        });
    }
    
    detectBreathing(rms, timestamp) {
        // Simple breath detection based on volume changes
        const timeSinceLastBreath = timestamp - this.lastBreathTime;
        
        // Detect breath as significant volume increase
        if (rms > this.breathThreshold && timeSinceLastBreath > 1000) {
            this.lastBreathTime = timestamp;
            
            // Calculate rhythm and intensity
            const rhythm = Math.min(rms * 2, 1);
            const intensity = Math.min(rms * 3, 1);
            
            this.onBreathDetected({
                rhythm,
                intensity,
                pattern: 'detected',
                timestamp
            });
        }
    }
    
    detectBreathTimes() {
        // Simple peak detection for rhythm calculation
        const breathTimes = [];
        let lastPeak = 0;
        
        for (let i = 1; i < this.calibrationSamples.length - 1; i++) {
            const prev = this.calibrationSamples[i - 1].rms;
            const curr = this.calibrationSamples[i].rms;
            const next = this.calibrationSamples[i + 1].rms;
            
            if (curr > prev && curr > next && curr > this.breathThreshold) {
                breathTimes.push(this.calibrationSamples[i].timestamp);
            }
        }
        
        return breathTimes;
    }
}