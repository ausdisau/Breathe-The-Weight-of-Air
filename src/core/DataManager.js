export class DataManager {
    constructor() {
        this.userData = null;
        this.chapterData = new Map();
        this.emotionHistory = [];
        this.interactionHistory = [];
        this.breathPrint = null;
        this.memoirData = null;
    }

    async loadUserData() {
        try {
            // Load user data from localStorage
            const storedData = localStorage.getItem('breatheUserData');
            if (storedData) {
                this.userData = JSON.parse(storedData);
            } else {
                this.userData = this.createDefaultUserData();
            }
            
            // Load chapter data
            await this.loadChapterData();
            
            console.log('User data loaded successfully');
        } catch (error) {
            console.error('Failed to load user data:', error);
            this.userData = this.createDefaultUserData();
        }
    }

    createDefaultUserData() {
        return {
            id: this.generateUserId(),
            preferences: {
                mode: null, // Will be set when user selects mode
                accessibility: {
                    highContrast: false,
                    reducedMotion: false,
                    captions: true,
                    audioDescription: false,
                    auslan: false
                },
                audio: {
                    masterVolume: 0.8,
                    musicVolume: 0.6,
                    sfxVolume: 0.7,
                    voiceVolume: 0.9
                }
            },
            progress: {
                currentChapter: 0,
                completedChapters: [],
                totalTimeSpent: 0,
                lastSession: null
            },
            emotionalProfile: {
                dominantEmotions: [],
                empathyLevel: 0,
                interactionStyle: 'unknown'
            },
            breathingProfile: {
                averageRhythm: 0,
                patterns: [],
                calibrationData: null
            }
        };
    }

    generateUserId() {
        return 'user_' + Math.random().toString(36).substr(2, 9);
    }

    async loadChapterData() {
        // Load chapter data from JSON files
        const chapterFiles = [
            'chapters/act1_formation_collapse.json',
            'chapters/act2_descent_reflection.json',
            'chapters/act3_reconstruction_conflict.json',
            'chapters/act4_integration_legacy.json'
        ];
        
        for (const file of chapterFiles) {
            try {
                const response = await fetch(`/src/data/${file}`);
                const data = await response.json();
                
                // Store chapter data
                data.chapters.forEach(chapter => {
                    this.chapterData.set(chapter.id, chapter);
                });
                
            } catch (error) {
                console.warn(`Failed to load chapter data from ${file}:`, error);
                // Create fallback chapter data
                this.createFallbackChapterData();
            }
        }
    }

    createFallbackChapterData() {
        // Create fallback chapter data if files can't be loaded
        for (let i = 1; i <= 20; i++) {
            const chapter = {
                id: i,
                title: `Chapter ${i}`,
                type: 'linear_progression',
                content: {
                    text: `This is chapter ${i} content.`,
                    audio: null,
                    visual: null
                },
                interactions: [],
                emotions: ['neutral'],
                lighting: {
                    emotion: { ambientColor: 0x404040, directionalColor: 0xffffff, accentColor: 0xffffff },
                    timeOfDay: 'day',
                    intensity: 0.8
                },
                branches: [],
                triggers: []
            };
            
            this.chapterData.set(i, chapter);
        }
    }

    async getChapterData(chapterId) {
        if (this.chapterData.has(chapterId)) {
            return this.chapterData.get(chapterId);
        }
        
        // Return default chapter data if not found
        return {
            id: chapterId,
            title: `Chapter ${chapterId}`,
            type: 'linear_progression',
            content: {
                text: `Chapter ${chapterId} content`,
                audio: null,
                visual: null
            },
            interactions: [],
            emotions: ['neutral'],
            lighting: {
                emotion: { ambientColor: 0x404040, directionalColor: 0xffffff, accentColor: 0xffffff },
                timeOfDay: 'day',
                intensity: 0.8
            },
            branches: [],
            triggers: []
        };
    }

    recordEmotion(emotion) {
        const emotionRecord = {
            emotion: emotion,
            timestamp: Date.now(),
            chapter: this.userData.progress.currentChapter,
            context: this.getCurrentContext()
        };
        
        this.emotionHistory.push(emotionRecord);
        
        // Update emotional profile
        this.updateEmotionalProfile(emotion);
        
        // Keep only last 1000 emotion records
        if (this.emotionHistory.length > 1000) {
            this.emotionHistory.shift();
        }
    }

    recordInteraction(interaction) {
        const interactionRecord = {
            type: interaction.type,
            data: interaction.data,
            timestamp: Date.now(),
            chapter: this.userData.progress.currentChapter,
            success: interaction.success || false
        };
        
        this.interactionHistory.push(interactionRecord);
        
        // Update interaction style
        this.updateInteractionStyle(interaction);
        
        // Keep only last 500 interaction records
        if (this.interactionHistory.length > 500) {
            this.interactionHistory.shift();
        }
    }

    updateEmotionalProfile(emotion) {
        const profile = this.userData.emotionalProfile;
        
        // Update dominant emotions
        if (!profile.dominantEmotions.includes(emotion.type)) {
            profile.dominantEmotions.push(emotion.type);
        }
        
        // Update empathy level based on emotional responses
        if (emotion.intensity > 0.7) {
            profile.empathyLevel = Math.min(profile.empathyLevel + 0.1, 1.0);
        }
    }

    updateInteractionStyle(interaction) {
        const profile = this.userData.emotionalProfile;
        
        // Analyze interaction patterns
        const recentInteractions = this.interactionHistory.slice(-10);
        const interactionTypes = recentInteractions.map(i => i.type);
        
        // Determine interaction style
        if (interactionTypes.includes('breathing_sync') && interactionTypes.includes('emotional_response')) {
            profile.interactionStyle = 'empathic';
        } else if (interactionTypes.includes('navigation') && interactionTypes.includes('exploration')) {
            profile.interactionStyle = 'exploratory';
        } else if (interactionTypes.includes('creation') && interactionTypes.includes('customization')) {
            profile.interactionStyle = 'creative';
        }
    }

    getCurrentContext() {
        return {
            chapter: this.userData.progress.currentChapter,
            mode: this.userData.preferences.mode,
            timeSpent: Date.now() - (this.userData.progress.lastSession || Date.now())
        };
    }

    async generateMemoir() {
        // Generate personalized memoir based on user's journey
        const memoir = {
            id: this.generateUserId(),
            title: "My Breath: A Personal Journey",
            generatedAt: new Date().toISOString(),
            chapters: [],
            emotionalArc: this.generateEmotionalArc(),
            breathingPatterns: this.analyzeBreathingPatterns(),
            keyMoments: this.extractKeyMoments(),
            personalInsights: this.generatePersonalInsights()
        };
        
        // Generate chapter summaries
        for (let i = 1; i <= 20; i++) {
            const chapterData = await this.getChapterData(i);
            const chapterMemoir = {
                chapter: i,
                title: chapterData.title,
                personalReflection: this.generateChapterReflection(i),
                emotionalResponse: this.getChapterEmotionalResponse(i),
                timeSpent: this.getChapterTimeSpent(i),
                interactions: this.getChapterInteractions(i)
            };
            
            memoir.chapters.push(chapterMemoir);
        }
        
        this.memoirData = memoir;
        return memoir;
    }

    generateEmotionalArc() {
        // Analyze emotion history to create emotional arc
        const emotions = this.emotionHistory.map(record => record.emotion);
        const timeline = this.emotionHistory.map(record => record.timestamp);
        
        return {
            start: emotions[0] || { type: 'neutral', intensity: 0.5 },
            peak: this.findPeakEmotion(emotions),
            end: emotions[emotions.length - 1] || { type: 'peace', intensity: 0.8 },
            transitions: this.analyzeEmotionalTransitions(emotions, timeline)
        };
    }

    findPeakEmotion(emotions) {
        return emotions.reduce((peak, current) => {
            return current.intensity > peak.intensity ? current : peak;
        }, { type: 'neutral', intensity: 0 });
    }

    analyzeEmotionalTransitions(emotions, timeline) {
        const transitions = [];
        
        for (let i = 1; i < emotions.length; i++) {
            const prev = emotions[i - 1];
            const current = emotions[i];
            const timeDiff = timeline[i] - timeline[i - 1];
            
            if (prev.type !== current.type) {
                transitions.push({
                    from: prev.type,
                    to: current.type,
                    intensity: Math.abs(current.intensity - prev.intensity),
                    duration: timeDiff
                });
            }
        }
        
        return transitions;
    }

    analyzeBreathingPatterns() {
        // Analyze breathing patterns from user data
        const breathingProfile = this.userData.breathingProfile;
        
        return {
            averageRhythm: breathingProfile.averageRhythm,
            patternVariability: this.calculatePatternVariability(breathingProfile.patterns),
            stressIndicators: this.detectStressIndicators(breathingProfile.patterns),
            relaxationMoments: this.detectRelaxationMoments(breathingProfile.patterns)
        };
    }

    calculatePatternVariability(patterns) {
        if (patterns.length < 2) return 0;
        
        const rhythms = patterns.map(p => p.rhythm);
        const mean = rhythms.reduce((a, b) => a + b, 0) / rhythms.length;
        const variance = rhythms.reduce((sum, rhythm) => sum + Math.pow(rhythm - mean, 2), 0) / rhythms.length;
        
        return Math.sqrt(variance);
    }

    detectStressIndicators(patterns) {
        // Detect rapid, shallow breathing patterns
        return patterns.filter(pattern => 
            pattern.rhythm > 20 && pattern.intensity < 0.5
        ).length;
    }

    detectRelaxationMoments(patterns) {
        // Detect slow, deep breathing patterns
        return patterns.filter(pattern => 
            pattern.rhythm < 10 && pattern.intensity > 0.7
        ).length;
    }

    extractKeyMoments() {
        // Extract key moments from interaction history
        const keyMoments = [];
        
        this.interactionHistory.forEach(interaction => {
            if (interaction.type === 'emotional_breakthrough' || 
                interaction.type === 'breathing_sync' ||
                interaction.type === 'perspective_shift') {
                keyMoments.push({
                    type: interaction.type,
                    timestamp: interaction.timestamp,
                    chapter: interaction.chapter,
                    description: this.describeKeyMoment(interaction)
                });
            }
        });
        
        return keyMoments;
    }

    describeKeyMoment(interaction) {
        switch (interaction.type) {
            case 'emotional_breakthrough':
                return 'A moment of emotional clarity and understanding';
            case 'breathing_sync':
                return 'Synchronized breathing with the narrative';
            case 'perspective_shift':
                return 'A shift in perspective or understanding';
            default:
                return 'A significant moment in the journey';
        }
    }

    generatePersonalInsights() {
        // Generate personal insights based on user's journey
        const insights = [];
        
        // Analyze emotional patterns
        const emotionalProfile = this.userData.emotionalProfile;
        if (emotionalProfile.empathyLevel > 0.7) {
            insights.push("You showed high levels of empathy throughout the experience");
        }
        
        // Analyze interaction style
        if (emotionalProfile.interactionStyle === 'empathic') {
            insights.push("Your interaction style suggests a deep emotional connection to the narrative");
        }
        
        // Analyze breathing patterns
        const breathingProfile = this.userData.breathingProfile;
        if (breathingProfile.averageRhythm > 0) {
            insights.push(`Your average breathing rhythm was ${breathingProfile.averageRhythm.toFixed(1)} breaths per minute`);
        }
        
        return insights;
    }

    generateChapterReflection(chapterId) {
        // Generate personal reflection for a specific chapter
        const chapterEmotions = this.emotionHistory.filter(record => record.chapter === chapterId);
        const chapterInteractions = this.interactionHistory.filter(record => record.chapter === chapterId);
        
        if (chapterEmotions.length === 0) {
            return "This chapter awaits your exploration";
        }
        
        const dominantEmotion = this.findDominantEmotion(chapterEmotions.map(e => e.emotion));
        return `In this chapter, you experienced ${dominantEmotion.type} with ${(dominantEmotion.intensity * 100).toFixed(0)}% intensity`;
    }

    findDominantEmotion(emotions) {
        const emotionCounts = {};
        emotions.forEach(emotion => {
            emotionCounts[emotion.type] = (emotionCounts[emotion.type] || 0) + 1;
        });
        
        const dominantType = Object.keys(emotionCounts).reduce((a, b) => 
            emotionCounts[a] > emotionCounts[b] ? a : b
        );
        
        const dominantEmotions = emotions.filter(e => e.type === dominantType);
        const averageIntensity = dominantEmotions.reduce((sum, e) => sum + e.intensity, 0) / dominantEmotions.length;
        
        return { type: dominantType, intensity: averageIntensity };
    }

    getChapterEmotionalResponse(chapterId) {
        const chapterEmotions = this.emotionHistory.filter(record => record.chapter === chapterId);
        return chapterEmotions.map(record => record.emotion);
    }

    getChapterTimeSpent(chapterId) {
        // Calculate time spent in chapter (simplified)
        const chapterInteractions = this.interactionHistory.filter(record => record.chapter === chapterId);
        if (chapterInteractions.length === 0) return 0;
        
        const startTime = Math.min(...chapterInteractions.map(i => i.timestamp));
        const endTime = Math.max(...chapterInteractions.map(i => i.timestamp));
        
        return endTime - startTime;
    }

    getChapterInteractions(chapterId) {
        return this.interactionHistory.filter(record => record.chapter === chapterId);
    }

    async exportBreathPrint() {
        // Export user's BreathPrint data
        this.breathPrint = {
            userId: this.userData.id,
            generatedAt: new Date().toISOString(),
            emotionalProfile: this.userData.emotionalProfile,
            breathingProfile: this.userData.breathingProfile,
            interactionStyle: this.userData.emotionalProfile.interactionStyle,
            totalTimeSpent: this.userData.progress.totalTimeSpent,
            completedChapters: this.userData.progress.completedChapters,
            keyInsights: this.generatePersonalInsights(),
            memoir: this.memoirData
        };
        
        // Save to localStorage
        localStorage.setItem('breatheBreathPrint', JSON.stringify(this.breathPrint));
        
        // Trigger download
        this.downloadBreathPrint();
        
        return this.breathPrint;
    }

    downloadBreathPrint() {
        const dataStr = JSON.stringify(this.breathPrint, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `BreathPrint_${this.userData.id}_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    saveUserData() {
        // Save user data to localStorage
        localStorage.setItem('breatheUserData', JSON.stringify(this.userData));
    }

    destroy() {
        // Save data before destroying
        this.saveUserData();
    }
}