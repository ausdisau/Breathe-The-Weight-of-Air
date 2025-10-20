export class EmotionAI {
    constructor() {
        this.currentEmotion = 'neutral';
        this.emotionHistory = [];
        this.interactionData = {
            cursorSpeed: [],
            dwellTime: [],
            microInteractions: [],
            breathingPattern: []
        };
        this.emotionWeights = {
            anger: 0,
            sadness: 0,
            fear: 0,
            joy: 0,
            surprise: 0,
            disgust: 0,
            peace: 0
        };
        this.adaptationRules = new Map();
        this.listeners = [];
        this.analysisInterval = null;
    }
    
    init() {
        this.setupAdaptationRules();
        this.startAnalysis();
        console.log('Emotion AI initialized');
    }
    
    setupAdaptationRules() {
        // Define how different emotions should affect content
        this.adaptationRules.set('anger', {
            visualIntensity: 1.5,
            audioTension: 1.3,
            pacing: 1.2,
            colorTemperature: 'warm',
            transitions: 'sharp'
        });
        
        this.adaptationRules.set('sadness', {
            visualIntensity: 0.7,
            audioTension: 0.6,
            pacing: 0.8,
            colorTemperature: 'cool',
            transitions: 'slow'
        });
        
        this.adaptationRules.set('fear', {
            visualIntensity: 1.2,
            audioTension: 1.4,
            pacing: 1.1,
            colorTemperature: 'cold',
            transitions: 'jagged'
        });
        
        this.adaptationRules.set('joy', {
            visualIntensity: 1.1,
            audioTension: 0.8,
            pacing: 1.0,
            colorTemperature: 'warm',
            transitions: 'smooth'
        });
        
        this.adaptationRules.set('peace', {
            visualIntensity: 0.9,
            audioTension: 0.5,
            pacing: 0.9,
            colorTemperature: 'neutral',
            transitions: 'gentle'
        });
        
        this.adaptationRules.set('surprise', {
            visualIntensity: 1.3,
            audioTension: 1.1,
            pacing: 1.1,
            colorTemperature: 'vibrant',
            transitions: 'sudden'
        });
        
        this.adaptationRules.set('disgust', {
            visualIntensity: 1.1,
            audioTension: 1.2,
            pacing: 0.9,
            colorTemperature: 'muted',
            transitions: 'hesitant'
        });
    }
    
    startAnalysis() {
        // Analyze user behavior every 2 seconds
        this.analysisInterval = setInterval(() => {
            this.analyzeUserBehavior();
        }, 2000);
    }
    
    analyzeUserBehavior() {
        // Analyze cursor movement patterns
        this.analyzeCursorMovement();
        
        // Analyze dwell time patterns
        this.analyzeDwellTime();
        
        // Analyze micro-interactions
        this.analyzeMicroInteractions();
        
        // Analyze breathing patterns
        this.analyzeBreathingPattern();
        
        // Calculate emotion scores
        this.calculateEmotionScores();
        
        // Update current emotion
        this.updateCurrentEmotion();
    }
    
    analyzeCursorMovement() {
        if (this.interactionData.cursorSpeed.length === 0) return;
        
        const recentSpeeds = this.interactionData.cursorSpeed.slice(-10);
        const avgSpeed = recentSpeeds.reduce((sum, speed) => sum + speed, 0) / recentSpeeds.length;
        const speedVariance = this.calculateVariance(recentSpeeds);
        
        // High speed + high variance = agitation/anger
        if (avgSpeed > 0.7 && speedVariance > 0.3) {
            this.emotionWeights.anger += 0.1;
        }
        
        // Low speed + low variance = calm/peace
        if (avgSpeed < 0.3 && speedVariance < 0.1) {
            this.emotionWeights.peace += 0.1;
        }
        
        // Erratic movement = fear/surprise
        if (speedVariance > 0.5) {
            this.emotionWeights.fear += 0.05;
            this.emotionWeights.surprise += 0.05;
        }
    }
    
    analyzeDwellTime() {
        if (this.interactionData.dwellTime.length === 0) return;
        
        const recentDwells = this.interactionData.dwellTime.slice(-5);
        const avgDwell = recentDwells.reduce((sum, time) => sum + time, 0) / recentDwells.length;
        
        // Long dwell times = sadness/contemplation
        if (avgDwell > 5000) {
            this.emotionWeights.sadness += 0.1;
        }
        
        // Very short dwell times = anxiety/fear
        if (avgDwell < 500) {
            this.emotionWeights.fear += 0.1;
        }
    }
    
    analyzeMicroInteractions() {
        if (this.interactionData.microInteractions.length === 0) return;
        
        const recentInteractions = this.interactionData.microInteractions.slice(-10);
        const interactionCount = recentInteractions.length;
        const avgIntensity = recentInteractions.reduce((sum, i) => sum + i.intensity, 0) / interactionCount;
        
        // High interaction intensity = anger/excitement
        if (avgIntensity > 0.7) {
            this.emotionWeights.anger += 0.05;
            this.emotionWeights.joy += 0.05;
        }
        
        // Low interaction count = sadness/withdrawal
        if (interactionCount < 2) {
            this.emotionWeights.sadness += 0.05;
        }
    }
    
    analyzeBreathingPattern(breathingData) {
        if (!breathingData) return;
        
        const { rhythm, intensity, pattern } = breathingData;
        
        // Shallow, fast breathing = fear/anxiety
        if (pattern === 'shallow' && rhythm > 0.7) {
            this.emotionWeights.fear += 0.1;
        }
        
        // Deep, slow breathing = peace/calm
        if (pattern === 'deep' && rhythm < 0.4) {
            this.emotionWeights.peace += 0.1;
        }
        
        // Holding breath = tension/fear
        if (pattern === 'holding') {
            this.emotionWeights.fear += 0.15;
        }
        
        // Hyperventilating = panic/fear
        if (pattern === 'hyperventilating') {
            this.emotionWeights.fear += 0.2;
        }
    }
    
    calculateEmotionScores() {
        // Normalize emotion weights
        const totalWeight = Object.values(this.emotionWeights).reduce((sum, weight) => sum + weight, 0);
        
        if (totalWeight > 0) {
            Object.keys(this.emotionWeights).forEach(emotion => {
                this.emotionWeights[emotion] = this.emotionWeights[emotion] / totalWeight;
            });
        }
        
        // Apply decay to prevent emotion from being too persistent
        Object.keys(this.emotionWeights).forEach(emotion => {
            this.emotionWeights[emotion] *= 0.95;
        });
    }
    
    updateCurrentEmotion() {
        const emotions = Object.keys(this.emotionWeights);
        const maxEmotion = emotions.reduce((max, emotion) => 
            this.emotionWeights[emotion] > this.emotionWeights[max] ? emotion : max
        );
        
        const maxWeight = this.emotionWeights[maxEmotion];
        
        // Only change emotion if confidence is high enough
        if (maxWeight > 0.3 && maxEmotion !== this.currentEmotion) {
            const previousEmotion = this.currentEmotion;
            this.currentEmotion = maxEmotion;
            
            // Record emotion change
            this.emotionHistory.push({
                emotion: maxEmotion,
                confidence: maxWeight,
                timestamp: Date.now(),
                previous: previousEmotion
            });
            
            // Notify listeners
            this.notifyListeners('emotionChange', {
                emotion: maxEmotion,
                confidence: maxWeight,
                previous: previousEmotion,
                weights: { ...this.emotionWeights }
            });
        }
    }
    
    calculateVariance(values) {
        const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
        const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
        return squaredDiffs.reduce((sum, diff) => sum + diff, 0) / values.length;
    }
    
    // Public API for tracking user interactions
    trackCursorMovement(speed) {
        this.interactionData.cursorSpeed.push(speed);
        
        // Keep only recent data
        if (this.interactionData.cursorSpeed.length > 50) {
            this.interactionData.cursorSpeed.shift();
        }
    }
    
    trackDwellTime(time) {
        this.interactionData.dwellTime.push(time);
        
        if (this.interactionData.dwellTime.length > 20) {
            this.interactionData.dwellTime.shift();
        }
    }
    
    trackMicroInteraction(intensity, type) {
        this.interactionData.microInteractions.push({
            intensity,
            type,
            timestamp: Date.now()
        });
        
        if (this.interactionData.microInteractions.length > 30) {
            this.interactionData.microInteractions.shift();
        }
    }
    
    // Breathing analysis integration
    analyzeBreathing(breathingData) {
        this.analyzeBreathingPattern(breathingData);
    }
    
    // Get current emotional state
    getCurrentEmotion() {
        return {
            emotion: this.currentEmotion,
            confidence: this.emotionWeights[this.currentEmotion],
            weights: { ...this.emotionWeights },
            history: this.emotionHistory.slice(-10) // Last 10 emotion changes
        };
    }
    
    // Get adaptation rules for current emotion
    getAdaptationRules() {
        return this.adaptationRules.get(this.currentEmotion) || {
            visualIntensity: 1.0,
            audioTension: 1.0,
            pacing: 1.0,
            colorTemperature: 'neutral',
            transitions: 'smooth'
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
    
    // Reset emotion state
    reset() {
        this.currentEmotion = 'neutral';
        this.emotionHistory = [];
        this.interactionData = {
            cursorSpeed: [],
            dwellTime: [],
            microInteractions: [],
            breathingPattern: []
        };
        
        Object.keys(this.emotionWeights).forEach(emotion => {
            this.emotionWeights[emotion] = 0;
        });
    }
    
    update(deltaTime) {
        // Update emotion analysis
        this.analyzeUserBehavior();
    }
    
    destroy() {
        if (this.analysisInterval) {
            clearInterval(this.analysisInterval);
        }
        
        this.listeners = [];
        this.reset();
    }
}