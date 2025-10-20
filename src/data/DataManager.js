export class DataManager {
    constructor() {
        this.breathPrint = {
            userId: this.generateUserId(),
            createdAt: Date.now(),
            lastUpdated: Date.now(),
            emotionalProfile: {},
            interactionPatterns: {},
            breathingProfile: {},
            chapterProgress: {},
            personalization: {},
            accessibility: {}
        };
        this.storageKey = 'breathe_breathprint';
        this.loadBreathPrint();
    }
    
    generateUserId() {
        return 'user_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    }
    
    loadBreathPrint() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                const parsed = JSON.parse(stored);
                this.breathPrint = { ...this.breathPrint, ...parsed };
                console.log('BreathPrint loaded from storage');
            }
        } catch (error) {
            console.warn('Failed to load BreathPrint from storage:', error);
        }
    }
    
    saveBreathPrint() {
        try {
            this.breathPrint.lastUpdated = Date.now();
            localStorage.setItem(this.storageKey, JSON.stringify(this.breathPrint));
            console.log('BreathPrint saved to storage');
        } catch (error) {
            console.error('Failed to save BreathPrint to storage:', error);
        }
    }
    
    // Emotional profile tracking
    updateEmotionalProfile(emotion, confidence, context) {
        if (!this.breathPrint.emotionalProfile[emotion]) {
            this.breathPrint.emotionalProfile[emotion] = {
                frequency: 0,
                averageConfidence: 0,
                contexts: [],
                lastSeen: 0
            };
        }
        
        const profile = this.breathPrint.emotionalProfile[emotion];
        profile.frequency += 1;
        profile.averageConfidence = (profile.averageConfidence + confidence) / 2;
        profile.contexts.push(context);
        profile.lastSeen = Date.now();
        
        // Keep only recent contexts
        if (profile.contexts.length > 50) {
            profile.contexts = profile.contexts.slice(-50);
        }
        
        this.saveBreathPrint();
    }
    
    // Interaction pattern tracking
    updateInteractionPattern(type, data) {
        if (!this.breathPrint.interactionPatterns[type]) {
            this.breathPrint.interactionPatterns[type] = [];
        }
        
        this.breathPrint.interactionPatterns[type].push({
            ...data,
            timestamp: Date.now()
        });
        
        // Keep only recent interactions
        if (this.breathPrint.interactionPatterns[type].length > 100) {
            this.breathPrint.interactionPatterns[type] = 
                this.breathPrint.interactionPatterns[type].slice(-100);
        }
        
        this.saveBreathPrint();
    }
    
    // Breathing profile tracking
    updateBreathingProfile(breathingData) {
        if (!this.breathPrint.breathingProfile.baseline) {
            this.breathPrint.breathingProfile.baseline = breathingData;
        } else {
            // Update baseline with weighted average
            const weight = 0.1;
            this.breathPrint.breathingProfile.baseline = {
                rhythm: this.breathPrint.breathingProfile.baseline.rhythm * (1 - weight) + 
                        breathingData.rhythm * weight,
                intensity: this.breathPrint.breathingProfile.baseline.intensity * (1 - weight) + 
                          breathingData.intensity * weight,
                pattern: breathingData.pattern
            };
        }
        
        // Track breathing patterns over time
        if (!this.breathPrint.breathingProfile.patterns) {
            this.breathPrint.breathingProfile.patterns = [];
        }
        
        this.breathPrint.breathingProfile.patterns.push({
            ...breathingData,
            timestamp: Date.now()
        });
        
        // Keep only recent patterns
        if (this.breathPrint.breathingProfile.patterns.length > 200) {
            this.breathPrint.breathingProfile.patterns = 
                this.breathPrint.breathingProfile.patterns.slice(-200);
        }
        
        this.saveBreathPrint();
    }
    
    // Chapter progress tracking
    updateChapterProgress(chapterId, progress, choices) {
        this.breathPrint.chapterProgress[chapterId] = {
            progress,
            choices: choices || [],
            completedAt: progress === 1 ? Date.now() : null,
            lastAccessed: Date.now()
        };
        
        this.saveBreathPrint();
    }
    
    // Personalization data
    updatePersonalization(key, value) {
        this.breathPrint.personalization[key] = {
            value,
            timestamp: Date.now()
        };
        
        this.saveBreathPrint();
    }
    
    // Accessibility preferences
    updateAccessibilityPreferences(preferences) {
        this.breathPrint.accessibility = {
            ...this.breathPrint.accessibility,
            ...preferences,
            lastUpdated: Date.now()
        };
        
        this.saveBreathPrint();
    }
    
    // Get personalized recommendations
    getPersonalizedContent() {
        const emotionalProfile = this.breathPrint.emotionalProfile;
        const interactionPatterns = this.breathPrint.interactionPatterns;
        const breathingProfile = this.breathPrint.breathingProfile;
        
        // Analyze user preferences
        const dominantEmotion = this.getDominantEmotion();
        const preferredInteractionStyle = this.getPreferredInteractionStyle();
        const breathingTendency = this.getBreathingTendency();
        
        return {
            recommendedMode: this.getRecommendedMode(),
            pacingAdjustment: this.getPacingAdjustment(),
            visualIntensity: this.getVisualIntensity(),
            audioLevel: this.getAudioLevel(),
            accessibility: this.breathPrint.accessibility
        };
    }
    
    getDominantEmotion() {
        const emotions = Object.keys(this.breathPrint.emotionalProfile);
        if (emotions.length === 0) return 'neutral';
        
        return emotions.reduce((max, emotion) => {
            const current = this.breathPrint.emotionalProfile[emotion];
            const maxProfile = this.breathPrint.emotionalProfile[max];
            return current.frequency > maxProfile.frequency ? emotion : max;
        });
    }
    
    getPreferredInteractionStyle() {
        const patterns = this.breathPrint.interactionPatterns;
        
        // Analyze cursor movement patterns
        const cursorData = patterns.cursorMovement || [];
        if (cursorData.length === 0) return 'balanced';
        
        const avgSpeed = cursorData.reduce((sum, data) => sum + data.speed, 0) / cursorData.length;
        
        if (avgSpeed > 0.7) return 'active';
        if (avgSpeed < 0.3) return 'contemplative';
        return 'balanced';
    }
    
    getBreathingTendency() {
        const patterns = this.breathPrint.breathingProfile.patterns || [];
        if (patterns.length === 0) return 'normal';
        
        const recentPatterns = patterns.slice(-20);
        const patternCounts = {};
        
        recentPatterns.forEach(pattern => {
            patternCounts[pattern.pattern] = (patternCounts[pattern.pattern] || 0) + 1;
        });
        
        return Object.keys(patternCounts).reduce((max, pattern) => 
            patternCounts[pattern] > patternCounts[max] ? pattern : max
        );
    }
    
    getRecommendedMode() {
        const interactionStyle = this.getPreferredInteractionStyle();
        const dominantEmotion = this.getDominantEmotion();
        
        if (interactionStyle === 'active' && dominantEmotion === 'joy') {
            return 'creator';
        } else if (interactionStyle === 'contemplative' || dominantEmotion === 'sadness') {
            return 'empathy';
        } else {
            return 'observer';
        }
    }
    
    getPacingAdjustment() {
        const breathingTendency = this.getBreathingTendency();
        
        switch (breathingTendency) {
            case 'shallow': return 0.8; // Slower pacing
            case 'deep': return 1.2; // Faster pacing
            case 'hyperventilating': return 0.6; // Much slower
            default: return 1.0;
        }
    }
    
    getVisualIntensity() {
        const dominantEmotion = this.getDominantEmotion();
        
        switch (dominantEmotion) {
            case 'anger': return 1.3;
            case 'fear': return 1.2;
            case 'sadness': return 0.7;
            case 'peace': return 0.9;
            default: return 1.0;
        }
    }
    
    getAudioLevel() {
        const breathingTendency = this.getBreathingTendency();
        
        switch (breathingTendency) {
            case 'shallow': return 0.8;
            case 'deep': return 1.1;
            case 'hyperventilating': return 0.6;
            default: return 1.0;
        }
    }
    
    // Export BreathPrint
    exportBreathPrint() {
        const exportData = {
            ...this.breathPrint,
            exportDate: Date.now(),
            version: '1.0.0'
        };
        
        // Create downloadable file
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        // Create download link
        const link = document.createElement('a');
        link.href = url;
        link.download = `breathprint_${this.breathPrint.userId}_${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        return exportData;
    }
    
    // Import BreathPrint
    importBreathPrint(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    this.breathPrint = { ...this.breathPrint, ...data };
                    this.saveBreathPrint();
                    resolve(data);
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = reject;
            reader.readAsText(file);
        });
    }
    
    // Reset BreathPrint
    resetBreathPrint() {
        this.breathPrint = {
            userId: this.generateUserId(),
            createdAt: Date.now(),
            lastUpdated: Date.now(),
            emotionalProfile: {},
            interactionPatterns: {},
            breathingProfile: {},
            chapterProgress: {},
            personalization: {},
            accessibility: {}
        };
        
        this.saveBreathPrint();
    }
    
    // Get BreathPrint summary
    getBreathPrintSummary() {
        return {
            userId: this.breathPrint.userId,
            createdAt: this.breathPrint.createdAt,
            lastUpdated: this.breathPrint.lastUpdated,
            dominantEmotion: this.getDominantEmotion(),
            preferredMode: this.getRecommendedMode(),
            chaptersCompleted: Object.keys(this.breathPrint.chapterProgress).length,
            totalInteractions: Object.values(this.breathPrint.interactionPatterns)
                .reduce((sum, patterns) => sum + patterns.length, 0),
            breathingSessions: this.breathPrint.breathingProfile.patterns?.length || 0
        };
    }
}