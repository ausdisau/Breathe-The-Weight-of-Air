/**
 * Adaptive Audio Manager - Dynamic audio mixing and ambient sound generation
 */

export class AdaptiveAudio {
  constructor() {
    this.audioContext = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.emotionGain = null;
    this.breathingGain = null;
    
    this.currentEmotion = 'calm';
    this.audioSources = new Map();
    this.ambientLayers = new Map();
    
    this.isInitialized = false;
    this.isPaused = false;
    this.isMuted = false;
    
    this.emotionProfiles = {
      calm: {
        frequency: 440, // A4
        waveform: 'sine',
        ambientLayers: ['nature', 'breath', 'heartbeat'],
        tempo: 60,
        volume: 0.3
      },
      anxiety: {
        frequency: 523, // C5
        waveform: 'sawtooth',
        ambientLayers: ['tension', 'breath-rapid', 'urban'],
        tempo: 120,
        volume: 0.4
      },
      hope: {
        frequency: 659, // E5
        waveform: 'triangle',
        ambientLayers: ['birds', 'wind', 'growth'],
        tempo: 80,
        volume: 0.35
      },
      grief: {
        frequency: 294, // D4
        waveform: 'sine',
        ambientLayers: ['rain', 'silence', 'distant'],
        tempo: 40,
        volume: 0.25
      },
      love: {
        frequency: 392, // G4
        waveform: 'sine',
        ambientLayers: ['warmth', 'family', 'home'],
        tempo: 70,
        volume: 0.4
      }
    };
  }

  async init() {
    try {
      await this.initializeAudioContext();
      this.setupAudioNodes();
      this.loadAudioAssets();
      this.setupEventListeners();
      
      this.isInitialized = true;
      console.log('🔊 Adaptive Audio initialized');
    } catch (error) {
      console.error('❌ Failed to initialize audio:', error);
    }
  }

  async initializeAudioContext() {
    // Create audio context
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Resume context if suspended (required by some browsers)
    if (this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
    
    // Handle audio context state changes
    this.audioContext.addEventListener('statechange', () => {
      console.log(`🔊 Audio context state: ${this.audioContext.state}`);
    });
  }

  setupAudioNodes() {
    // Master gain node
    this.masterGain = this.audioContext.createGain();
    this.masterGain.gain.value = 0.7;
    this.masterGain.connect(this.audioContext.destination);
    
    // Ambient audio gain
    this.ambientGain = this.audioContext.createGain();
    this.ambientGain.gain.value = 0.5;
    this.ambientGain.connect(this.masterGain);
    
    // Emotion-based audio gain
    this.emotionGain = this.audioContext.createGain();
    this.emotionGain.gain.value = 0.3;
    this.emotionGain.connect(this.masterGain);
    
    // Breathing synchronization audio gain
    this.breathingGain = this.audioContext.createGain();
    this.breathingGain.gain.value = 0.2;
    this.breathingGain.connect(this.masterGain);
    
    // Create compressor for dynamic range control
    this.compressor = this.audioContext.createDynamicsCompressor();
    this.compressor.threshold.value = -24;
    this.compressor.knee.value = 30;
    this.compressor.ratio.value = 12;
    this.compressor.attack.value = 0.003;
    this.compressor.release.value = 0.25;
    
    this.masterGain.connect(this.compressor);
    this.compressor.connect(this.audioContext.destination);
  }

  async loadAudioAssets() {
    // Load ambient sound layers
    const ambientSounds = [
      'nature', 'breath', 'heartbeat', 'tension', 'urban',
      'birds', 'wind', 'growth', 'rain', 'silence', 'distant',
      'warmth', 'family', 'home'
    ];
    
    for (const sound of ambientSounds) {
      try {
        const buffer = await this.loadAudioBuffer(`assets/audio/ambient/${sound}.mp3`);
        this.audioSources.set(sound, buffer);
      } catch (error) {
        console.warn(`⚠️ Could not load audio asset: ${sound}`);
        // Create synthetic audio as fallback
        this.audioSources.set(sound, this.createSyntheticAudio(sound));
      }
    }
    
    console.log('✓ Audio assets loaded');
  }

  async loadAudioBuffer(url) {
    try {
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      return await this.audioContext.decodeAudioData(arrayBuffer);
    } catch (error) {
      throw new Error(`Failed to load audio: ${url}`);
    }
  }

  createSyntheticAudio(soundType) {
    // Create synthetic audio buffers for missing assets
    const duration = 10; // 10 seconds
    const sampleRate = this.audioContext.sampleRate;
    const buffer = this.audioContext.createBuffer(2, duration * sampleRate, sampleRate);
    
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      
      switch (soundType) {
        case 'nature':
          this.generateNatureSound(channelData, sampleRate);
          break;
        case 'breath':
          this.generateBreathSound(channelData, sampleRate);
          break;
        case 'heartbeat':
          this.generateHeartbeatSound(channelData, sampleRate);
          break;
        case 'rain':
          this.generateRainSound(channelData, sampleRate);
          break;
        default:
          this.generateWhiteNoise(channelData, 0.1);
          break;
      }
    }
    
    return buffer;
  }

  generateNatureSound(channelData, sampleRate) {
    // Generate nature-like sound with filtered noise and bird chirps
    for (let i = 0; i < channelData.length; i++) {
      const time = i / sampleRate;
      
      // Base filtered noise
      let sample = (Math.random() - 0.5) * 0.1;
      
      // Add occasional bird chirp
      if (Math.random() < 0.001) {
        const chirpFreq = 2000 + Math.random() * 1000;
        sample += Math.sin(2 * Math.PI * chirpFreq * time) * 0.05 * Math.exp(-time * 10);
      }
      
      // Low-pass filter effect
      sample *= Math.exp(-time * 0.1);
      
      channelData[i] = sample;
    }
  }

  generateBreathSound(channelData, sampleRate) {
    // Generate breathing sound with sine wave modulation
    const breathRate = 0.25; // 4-second breath cycle
    
    for (let i = 0; i < channelData.length; i++) {
      const time = i / sampleRate;
      const breathCycle = Math.sin(2 * Math.PI * breathRate * time);
      
      // Filtered noise modulated by breathing pattern
      const noise = (Math.random() - 0.5) * 0.05;
      const breathSound = noise * Math.abs(breathCycle) * 0.3;
      
      channelData[i] = breathSound;
    }
  }

  generateHeartbeatSound(channelData, sampleRate) {
    // Generate heartbeat sound
    const heartRate = 1.2; // 72 BPM
    
    for (let i = 0; i < channelData.length; i++) {
      const time = i / sampleRate;
      const beat = Math.floor(time * heartRate) !== Math.floor((time - 1/sampleRate) * heartRate);
      
      if (beat) {
        const envelope = Math.exp(-((time % (1/heartRate)) * 20));
        channelData[i] = Math.sin(2 * Math.PI * 60 * time) * envelope * 0.1;
      } else {
        channelData[i] = 0;
      }
    }
  }

  generateRainSound(channelData, sampleRate) {
    // Generate rain sound with filtered noise
    for (let i = 0; i < channelData.length; i++) {
      const sample = (Math.random() - 0.5) * 0.2;
      
      // Apply simple low-pass filter
      if (i > 0) {
        channelData[i] = sample * 0.7 + channelData[i - 1] * 0.3;
      } else {
        channelData[i] = sample;
      }
    }
  }

  generateWhiteNoise(channelData, amplitude = 0.1) {
    for (let i = 0; i < channelData.length; i++) {
      channelData[i] = (Math.random() - 0.5) * amplitude;
    }
  }

  setupEventListeners() {
    // Listen for emotion changes
    document.addEventListener('emotion:detected', (event) => {
      this.adaptToEmotion(event.detail.emotion, event.detail.confidence);
    });
    
    // Listen for chapter changes
    document.addEventListener('app:chapterChanged', (event) => {
      this.setEmotionalContext(event.detail.chapter.emotion);
    });
    
    // Listen for breathing sync changes
    document.addEventListener('breathing:syncChanged', (event) => {
      this.adaptBreathingAudio(event.detail.synchronized);
    });
    
    // Listen for accessibility changes
    document.addEventListener('accessibility:toggled', (event) => {
      if (event.detail.feature === 'audioDescription') {
        this.handleAudioDescriptionToggle(event.detail.enabled);
      }
    });
    
    // Handle user interaction for audio context
    document.addEventListener('click', () => {
      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }
    }, { once: true });
  }

  setEmotionalContext(emotion) {
    if (!this.emotionProfiles[emotion]) {
      console.warn(`Unknown emotion: ${emotion}`);
      return;
    }
    
    this.currentEmotion = emotion;
    this.updateAmbientLayers(emotion);
    this.updateEmotionalTone(emotion);
    
    console.log(`🎵 Audio context set to: ${emotion}`);
  }

  updateAmbientLayers(emotion) {
    // Stop current ambient layers
    this.stopAllAmbientLayers();
    
    // Start new ambient layers for the emotion
    const profile = this.emotionProfiles[emotion];
    profile.ambientLayers.forEach((layerName, index) => {
      setTimeout(() => {
        this.startAmbientLayer(layerName, profile.volume);
      }, index * 1000); // Stagger layer starts
    });
  }

  startAmbientLayer(layerName, volume = 0.3) {
    const audioBuffer = this.audioSources.get(layerName);
    if (!audioBuffer) return;
    
    // Stop existing layer if playing
    if (this.ambientLayers.has(layerName)) {
      this.stopAmbientLayer(layerName);
    }
    
    // Create buffer source
    const source = this.audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.loop = true;
    
    // Create gain node for this layer
    const gainNode = this.audioContext.createGain();
    gainNode.gain.value = 0;
    
    // Connect audio graph
    source.connect(gainNode);
    gainNode.connect(this.ambientGain);
    
    // Fade in
    gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 2);
    
    // Start playback
    source.start();
    
    // Store references
    this.ambientLayers.set(layerName, { source, gainNode });
  }

  stopAmbientLayer(layerName) {
    const layer = this.ambientLayers.get(layerName);
    if (!layer) return;
    
    // Fade out
    layer.gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 1);
    
    // Stop after fade
    setTimeout(() => {
      layer.source.stop();
      this.ambientLayers.delete(layerName);
    }, 1000);
  }

  stopAllAmbientLayers() {
    this.ambientLayers.forEach((layer, layerName) => {
      this.stopAmbientLayer(layerName);
    });
  }

  updateEmotionalTone(emotion) {
    const profile = this.emotionProfiles[emotion];
    
    // Create emotional tone oscillator
    if (this.emotionalTone) {
      this.emotionalTone.stop();
    }
    
    this.emotionalTone = this.audioContext.createOscillator();
    this.emotionalTone.type = profile.waveform;
    this.emotionalTone.frequency.value = profile.frequency;
    
    // Create LFO for subtle modulation
    const lfo = this.audioContext.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.1; // Very slow modulation
    
    const lfoGain = this.audioContext.createGain();
    lfoGain.gain.value = 5; // Subtle frequency modulation
    
    lfo.connect(lfoGain);
    lfoGain.connect(this.emotionalTone.frequency);
    
    // Connect to emotion gain with very low volume
    const toneGain = this.audioContext.createGain();
    toneGain.gain.value = profile.volume * 0.1; // Very subtle
    
    this.emotionalTone.connect(toneGain);
    toneGain.connect(this.emotionGain);
    
    // Start oscillators
    this.emotionalTone.start();
    lfo.start();
    
    // Store reference
    this.emotionalToneGain = toneGain;
  }

  adaptToEmotion(emotion, intensity) {
    if (!this.isInitialized) return;
    
    const profile = this.emotionProfiles[emotion];
    if (!profile) return;
    
    // Adjust master volume based on intensity
    const targetVolume = 0.7 + (intensity - 0.5) * 0.3;
    this.masterGain.gain.linearRampToValueAtTime(
      targetVolume, 
      this.audioContext.currentTime + 2
    );
    
    // Adjust emotional tone intensity
    if (this.emotionalToneGain) {
      const toneVolume = profile.volume * intensity * 0.1;
      this.emotionalToneGain.gain.linearRampToValueAtTime(
        toneVolume,
        this.audioContext.currentTime + 1
      );
    }
    
    // Adjust ambient layer volumes
    this.ambientLayers.forEach((layer, layerName) => {
      const layerIntensity = this.getLayerIntensity(layerName, emotion, intensity);
      layer.gainNode.gain.linearRampToValueAtTime(
        layerIntensity,
        this.audioContext.currentTime + 1.5
      );
    });
  }

  getLayerIntensity(layerName, emotion, intensity) {
    // Calculate appropriate volume for each layer based on emotion and intensity
    const baseVolume = this.emotionProfiles[emotion].volume;
    
    switch (layerName) {
      case 'tension':
        return emotion === 'anxiety' ? baseVolume * intensity : baseVolume * 0.3;
      case 'rain':
        return emotion === 'grief' ? baseVolume * intensity : baseVolume * 0.2;
      case 'birds':
        return emotion === 'hope' ? baseVolume * intensity : baseVolume * 0.4;
      case 'warmth':
        return emotion === 'love' ? baseVolume * intensity : baseVolume * 0.3;
      default:
        return baseVolume * (0.5 + intensity * 0.5);
    }
  }

  adaptBreathingAudio(synchronized) {
    if (!this.isInitialized) return;
    
    // Adjust breathing audio layer based on synchronization
    const targetVolume = synchronized ? 0.3 : 0.1;
    
    this.breathingGain.gain.linearRampToValueAtTime(
      targetVolume,
      this.audioContext.currentTime + 1
    );
    
    // Start breathing audio if synchronized and not already playing
    if (synchronized && !this.breathingSource) {
      this.startBreathingAudio();
    }
  }

  startBreathingAudio() {
    const breathBuffer = this.audioSources.get('breath');
    if (!breathBuffer) return;
    
    this.breathingSource = this.audioContext.createBufferSource();
    this.breathingSource.buffer = breathBuffer;
    this.breathingSource.loop = true;
    
    this.breathingSource.connect(this.breathingGain);
    this.breathingSource.start();
  }

  handleAudioDescriptionToggle(enabled) {
    // Adjust audio mix to accommodate audio descriptions
    if (enabled) {
      // Lower ambient audio to make room for descriptions
      this.ambientGain.gain.linearRampToValueAtTime(0.2, this.audioContext.currentTime + 0.5);
      this.emotionGain.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 0.5);
    } else {
      // Restore normal levels
      this.ambientGain.gain.linearRampToValueAtTime(0.5, this.audioContext.currentTime + 0.5);
      this.emotionGain.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.5);
    }
  }

  // Environmental audio adaptation
  adaptToEnvironment(environmentNoise) {
    // Analyze user's environment and adapt audio accordingly
    if (environmentNoise > 0.3) {
      // Noisy environment - increase volume and clarity
      this.masterGain.gain.value = Math.min(0.9, 0.7 + environmentNoise * 0.3);
      
      // Reduce low frequencies that might be masked
      this.applyEnvironmentalEQ('noisy');
    } else {
      // Quiet environment - normal levels
      this.masterGain.gain.value = 0.7;
      this.applyEnvironmentalEQ('quiet');
    }
  }

  applyEnvironmentalEQ(environment) {
    // Apply EQ based on environment
    if (this.environmentalEQ) {
      this.environmentalEQ.disconnect();
    }
    
    this.environmentalEQ = this.audioContext.createBiquadFilter();
    
    if (environment === 'noisy') {
      // High-pass filter to reduce low-frequency masking
      this.environmentalEQ.type = 'highpass';
      this.environmentalEQ.frequency.value = 200;
      this.environmentalEQ.Q.value = 0.7;
    } else {
      // Gentle low-pass for warmth in quiet environments
      this.environmentalEQ.type = 'lowpass';
      this.environmentalEQ.frequency.value = 8000;
      this.environmentalEQ.Q.value = 0.5;
    }
    
    // Insert EQ in the signal chain
    this.masterGain.disconnect();
    this.masterGain.connect(this.environmentalEQ);
    this.environmentalEQ.connect(this.compressor);
  }

  // Control methods
  pause() {
    this.isPaused = true;
    
    if (this.audioContext.state === 'running') {
      this.audioContext.suspend();
    }
  }

  resume() {
    this.isPaused = false;
    
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  mute() {
    this.isMuted = true;
    this.masterGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.1);
  }

  unmute() {
    this.isMuted = false;
    this.masterGain.gain.linearRampToValueAtTime(0.7, this.audioContext.currentTime + 0.1);
  }

  setMasterVolume(volume) {
    if (!this.isMuted) {
      this.masterGain.gain.linearRampToValueAtTime(
        Math.max(0, Math.min(1, volume)),
        this.audioContext.currentTime + 0.1
      );
    }
  }

  // Public API
  getCurrentEmotion() {
    return this.currentEmotion;
  }

  getAudioContext() {
    return this.audioContext;
  }

  isPlaying() {
    return this.isInitialized && !this.isPaused && this.audioContext.state === 'running';
  }

  getAnalyserNode() {
    // Create analyser for visualizations
    if (!this.analyser) {
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      this.masterGain.connect(this.analyser);
    }
    
    return this.analyser;
  }
}