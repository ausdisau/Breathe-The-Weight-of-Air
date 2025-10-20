/**
 * Breathing Manager - Handles breathing calibration and synchronization
 */

import { EMOTION_STATES } from '../core/data-model.js';

export class BreathingManager {
  constructor() {
    this.isCalibrated = false;
    this.isCalibrating = false;
    this.isSynchronized = false;
    this.isPaused = false;
    
    this.calibrationData = {
      userBreathingRate: 4000, // Default 4 seconds
      preferredPattern: 'steady',
      sensitivity: 0.5
    };
    
    this.currentPattern = 'steady';
    this.breathingAnimation = null;
    this.syncDetection = null;
    
    this.patterns = {
      steady: { inhale: 4000, exhale: 4000, hold: 0 },
      rapid: { inhale: 2000, exhale: 2000, hold: 0 },
      slow: { inhale: 6000, exhale: 6000, hold: 0 },
      meditative: { inhale: 4000, exhale: 6000, hold: 2000 },
      irregular: { inhale: 3000, exhale: 2000, hold: 1000 },
      slowing: { inhale: 5000, exhale: 7000, hold: 1000 },
      mechanical: { inhale: 3000, exhale: 3000, hold: 0 },
      gentle: { inhale: 4500, exhale: 4500, hold: 500 },
      agitated: { inhale: 2500, exhale: 1500, hold: 0 },
      floating: { inhale: 5000, exhale: 5000, hold: 2000 },
      awakening: { inhale: 3500, exhale: 4500, hold: 500 },
      struggling: { inhale: 2000, exhale: 3000, hold: 0 },
      energized: { inhale: 3000, exhale: 2500, hold: 0 },
      tense: { inhale: 2000, exhale: 1800, hold: 200 },
      confident: { inhale: 4000, exhale: 3500, hold: 500 },
      harmonious: { inhale: 4500, exhale: 4500, hold: 1000 },
      purposeful: { inhale: 4000, exhale: 4000, hold: 0 },
      collective: { inhale: 5000, exhale: 5000, hold: 0 },
      mindful: { inhale: 6000, exhale: 8000, hold: 2000 },
      eternal: { inhale: 8000, exhale: 8000, hold: 4000 }
    };
  }

  async init() {
    this.setupBreathingElements();
    this.setupEventListeners();
    
    // Load saved calibration if available
    const savedCalibration = localStorage.getItem('breathe-calibration');
    if (savedCalibration) {
      this.loadCalibration(JSON.parse(savedCalibration));
    }
    
    console.log('✓ Breathing Manager initialized');
  }

  setupBreathingElements() {
    // Setup main breathing indicator
    const breathIndicator = document.getElementById('breathing-indicator');
    if (breathIndicator) {
      this.setupBreathingIndicator(breathIndicator);
    }

    // Setup calibration modal elements
    const calibrationCircle = document.getElementById('calibration-circle');
    if (calibrationCircle) {
      this.setupCalibrationCircle(calibrationCircle);
    }
  }

  setupBreathingIndicator(container) {
    const breathCircle = container.querySelector('.breath-circle-small');
    if (breathCircle) {
      // Add breathing animation
      this.startBreathingAnimation(breathCircle);
    }

    // Add click handler for manual sync
    container.addEventListener('click', () => {
      this.toggleManualSync();
    });

    // Add accessibility
    container.setAttribute('role', 'button');
    container.setAttribute('aria-label', 'Breathing synchronization indicator');
    container.setAttribute('tabindex', '0');
    
    container.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.toggleManualSync();
      }
    });
  }

  setupCalibrationCircle(circle) {
    // Make calibration circle interactive
    circle.addEventListener('click', () => {
      this.recordBreathInput();
    });

    circle.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.recordBreathInput();
      }
    });

    circle.setAttribute('role', 'button');
    circle.setAttribute('aria-label', 'Click or press space to sync with your breathing');
    circle.setAttribute('tabindex', '0');
  }

  setupEventListeners() {
    // Listen for emotion changes
    document.addEventListener('emotion:changed', (event) => {
      this.adaptToEmotion(event.detail.emotion, event.detail.intensity);
    });

    // Listen for chapter changes
    document.addEventListener('app:chapterChanged', (event) => {
      this.setBreathingPattern(event.detail.chapter.breathingPattern);
    });

    // Listen for visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else {
        this.resume();
      }
    });

    // Setup microphone access for breath detection (optional)
    this.setupMicrophoneDetection();
  }

  async startCalibration() {
    if (this.isCalibrating) return;
    
    this.isCalibrating = true;
    this.calibrationData = {
      userBreathingRate: 4000,
      preferredPattern: 'steady',
      sensitivity: 0.5,
      breathInputs: [],
      startTime: Date.now()
    };

    console.log('🫁 Starting breathing calibration...');

    // Show calibration instructions
    this.showCalibrationInstructions();
    
    // Start calibration animation
    await this.runCalibrationSequence();
  }

  showCalibrationInstructions() {
    const instructions = document.getElementById('breathing-instructions');
    const circle = document.getElementById('calibration-circle');
    
    if (instructions && circle) {
      // Animate instructions
      let phase = 'inhale';
      const pattern = this.patterns.steady;
      
      const updateInstructions = () => {
        if (!this.isCalibrating) return;
        
        const inhaleText = instructions.querySelector('.inhale-text');
        const exhaleText = instructions.querySelector('.exhale-text');
        
        if (phase === 'inhale') {
          inhaleText.style.opacity = '1';
          exhaleText.style.opacity = '0.3';
          circle.classList.add('inhaling');
          circle.classList.remove('exhaling');
          
          setTimeout(() => {
            phase = 'exhale';
            updateInstructions();
          }, pattern.inhale);
        } else {
          inhaleText.style.opacity = '0.3';
          exhaleText.style.opacity = '1';
          circle.classList.add('exhaling');
          circle.classList.remove('inhaling');
          
          setTimeout(() => {
            phase = 'inhale';
            updateInstructions();
          }, pattern.exhale);
        }
      };
      
      updateInstructions();
    }
  }

  async runCalibrationSequence() {
    const totalDuration = 30000; // 30 seconds calibration
    const startTime = Date.now();
    
    return new Promise((resolve) => {
      const updateProgress = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / totalDuration, 1);
        
        // Update progress bar
        const progressBar = document.getElementById('calibration-progress');
        const progressText = document.getElementById('calibration-percentage');
        
        if (progressBar) {
          progressBar.style.width = `${progress * 100}%`;
        }
        
        if (progressText) {
          progressText.textContent = `${Math.round(progress * 100)}%`;
        }
        
        if (progress >= 1) {
          this.completeCalibration();
          resolve();
        } else {
          requestAnimationFrame(updateProgress);
        }
      };
      
      updateProgress();
    });
  }

  recordBreathInput() {
    if (!this.isCalibrating) return;
    
    const timestamp = Date.now();
    this.calibrationData.breathInputs.push(timestamp);
    
    // Provide feedback
    const circle = document.getElementById('calibration-circle');
    if (circle) {
      circle.classList.add('breath-recorded');
      setTimeout(() => {
        circle.classList.remove('breath-recorded');
      }, 200);
    }
    
    // Analyze breathing pattern
    this.analyzeBreathingPattern();
  }

  analyzeBreathingPattern() {
    const inputs = this.calibrationData.breathInputs;
    if (inputs.length < 3) return;
    
    // Calculate intervals between breaths
    const intervals = [];
    for (let i = 1; i < inputs.length; i++) {
      intervals.push(inputs[i] - inputs[i - 1]);
    }
    
    // Calculate average breathing rate
    const averageInterval = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length;
    this.calibrationData.userBreathingRate = averageInterval;
    
    // Determine preferred pattern based on consistency
    const variance = this.calculateVariance(intervals);
    if (variance < 500) {
      this.calibrationData.preferredPattern = 'steady';
    } else if (variance > 2000) {
      this.calibrationData.preferredPattern = 'irregular';
    } else {
      this.calibrationData.preferredPattern = 'gentle';
    }
    
    console.log(`📊 Breathing analysis: ${averageInterval}ms average, pattern: ${this.calibrationData.preferredPattern}`);
  }

  calculateVariance(values) {
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    const squaredDiffs = values.map(value => Math.pow(value - mean, 2));
    return squaredDiffs.reduce((sum, diff) => sum + diff, 0) / values.length;
  }

  completeCalibration() {
    this.isCalibrating = false;
    this.isCalibrated = true;
    
    // Save calibration data
    localStorage.setItem('breathe-calibration', JSON.stringify(this.calibrationData));
    
    // Start breathing synchronization
    this.startBreathingSynchronization();
    
    // Dispatch calibration complete event
    document.dispatchEvent(new CustomEvent('breathing:calibrated', {
      detail: this.calibrationData
    }));
    
    console.log('✓ Breathing calibration completed');
  }

  loadCalibration(calibrationData) {
    this.calibrationData = calibrationData;
    this.isCalibrated = true;
    this.startBreathingSynchronization();
    
    console.log('✓ Breathing calibration loaded');
  }

  startBreathingSynchronization() {
    if (this.syncDetection) {
      clearInterval(this.syncDetection);
    }
    
    // Monitor for synchronization
    this.syncDetection = setInterval(() => {
      this.checkSynchronization();
    }, 1000);
    
    // Start visual breathing animation
    this.updateBreathingAnimation();
  }

  checkSynchronization() {
    // This would integrate with microphone or other input methods
    // For now, simulate synchronization detection
    const randomSync = Math.random() > 0.7; // 30% chance of sync detection
    
    if (randomSync !== this.isSynchronized) {
      this.isSynchronized = randomSync;
      this.updateSyncStatus();
    }
  }

  updateSyncStatus() {
    const syncStatus = document.getElementById('breath-sync-status');
    const breathIndicator = document.getElementById('breathing-indicator');
    
    if (syncStatus) {
      syncStatus.textContent = this.isSynchronized ? 'In sync' : 'Finding rhythm...';
    }
    
    if (breathIndicator) {
      breathIndicator.classList.toggle('synchronized', this.isSynchronized);
    }
    
    // Dispatch sync change event
    document.dispatchEvent(new CustomEvent('breathing:syncChanged', {
      detail: { synchronized: this.isSynchronized }
    }));
  }

  setBreathingPattern(patternName) {
    if (!this.patterns[patternName]) {
      console.warn(`Unknown breathing pattern: ${patternName}`);
      return;
    }
    
    this.currentPattern = patternName;
    this.updateBreathingAnimation();
    
    console.log(`🫁 Breathing pattern changed to: ${patternName}`);
  }

  updateBreathingAnimation() {
    if (this.breathingAnimation) {
      this.breathingAnimation.cancel();
    }
    
    const breathCircles = document.querySelectorAll('.breath-circle-small, .calibration-circle');
    const pattern = this.patterns[this.currentPattern];
    
    if (!pattern) return;
    
    breathCircles.forEach(circle => {
      this.animateBreathingCircle(circle, pattern);
    });
    
    // Update CSS custom properties for breathing timing
    document.documentElement.style.setProperty('--breath-cycle', `${pattern.inhale + pattern.exhale + pattern.hold}ms`);
    document.documentElement.style.setProperty('--inhale-duration', `${pattern.inhale}ms`);
    document.documentElement.style.setProperty('--exhale-duration', `${pattern.exhale}ms`);
  }

  animateBreathingCircle(circle, pattern) {
    const totalCycle = pattern.inhale + pattern.exhale + pattern.hold;
    
    const keyframes = [
      { transform: 'scale(1)', opacity: '0.6' },
      { transform: 'scale(1.3)', opacity: '1', offset: pattern.inhale / totalCycle },
      { transform: 'scale(1.3)', opacity: '1', offset: (pattern.inhale + pattern.hold) / totalCycle },
      { transform: 'scale(1)', opacity: '0.6' }
    ];
    
    const animation = circle.animate(keyframes, {
      duration: totalCycle,
      iterations: Infinity,
      easing: 'ease-in-out'
    });
    
    this.breathingAnimation = animation;
    
    // Pause animation if needed
    if (this.isPaused) {
      animation.pause();
    }
  }

  adaptToEmotion(emotion, intensity) {
    const emotionState = EMOTION_STATES[emotion];
    if (!emotionState) return;
    
    // Adjust breathing rate based on emotion
    const baseRate = this.calibrationData.userBreathingRate;
    const emotionRate = emotionState.breathingRate;
    
    // Blend user's natural rate with emotion-appropriate rate
    const blendFactor = intensity * 0.5; // 50% max influence
    const adjustedRate = baseRate + (emotionRate - baseRate) * blendFactor;
    
    // Create adaptive pattern
    const adaptivePattern = {
      inhale: adjustedRate * 0.5,
      exhale: adjustedRate * 0.5,
      hold: emotion === 'anxiety' ? 0 : adjustedRate * 0.1
    };
    
    // Apply pattern
    this.patterns.adaptive = adaptivePattern;
    this.setBreathingPattern('adaptive');
    
    console.log(`🎭 Breathing adapted to ${emotion} (intensity: ${intensity})`);
  }

  toggleManualSync() {
    this.isSynchronized = !this.isSynchronized;
    this.updateSyncStatus();
    
    // Provide haptic feedback if available
    if (navigator.vibrate) {
      navigator.vibrate(this.isSynchronized ? [100, 50, 100] : [200]);
    }
  }

  pause() {
    this.isPaused = true;
    
    if (this.breathingAnimation) {
      this.breathingAnimation.pause();
    }
    
    if (this.syncDetection) {
      clearInterval(this.syncDetection);
    }
  }

  resume() {
    this.isPaused = false;
    
    if (this.breathingAnimation) {
      this.breathingAnimation.play();
    }
    
    if (this.isCalibrated) {
      this.startBreathingSynchronization();
    }
  }

  async setupMicrophoneDetection() {
    // Optional: Set up microphone for actual breath detection
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          audio: { 
            echoCancellation: true,
            noiseSuppression: true,
            sampleRate: 44100 
          } 
        });
        
        this.setupAudioAnalysis(stream);
        console.log('🎤 Microphone breathing detection enabled');
      }
    } catch (error) {
      console.log('🎤 Microphone access not available, using visual sync only');
    }
  }

  setupAudioAnalysis(stream) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const microphone = audioContext.createMediaStreamSource(stream);
    
    analyser.smoothingTimeConstant = 0.8;
    analyser.fftSize = 1024;
    
    microphone.connect(analyser);
    
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    const detectBreathing = () => {
      analyser.getByteFrequencyData(dataArray);
      
      // Analyze low-frequency range for breathing sounds
      const lowFreqSum = dataArray.slice(0, 10).reduce((sum, val) => sum + val, 0);
      const breathingDetected = lowFreqSum > 500; // Threshold for breathing detection
      
      if (breathingDetected && !this.lastBreathDetected) {
        this.recordBreathInput();
      }
      
      this.lastBreathDetected = breathingDetected;
      
      if (!this.isPaused) {
        requestAnimationFrame(detectBreathing);
      }
    };
    
    detectBreathing();
  }

  // Public API
  getCalibrationData() {
    return this.calibrationData;
  }

  getCurrentPattern() {
    return this.currentPattern;
  }

  isSyncronized() {
    return this.isSynchronized;
  }

  getBreathingRate() {
    return this.calibrationData.userBreathingRate;
  }
}