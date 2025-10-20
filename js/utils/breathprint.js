/**
 * BreathPrint Manager - Personalized emotional signatures and user data
 */

export class BreathPrintManager {
  constructor() {
    this.breathPrint = {
      sessionId: null,
      timestamp: null,
      emotionalSignature: {},
      interactionPatterns: {},
      breathingProfile: {},
      accessibilityPreferences: {},
      journeyMap: [],
      personalReflections: []
    };
    
    this.isRecording = false;
    this.dataPoints = [];
    this.emotionalJourney = [];
  }

  async init() {
    this.breathPrint.sessionId = this.generateSessionId();
    this.breathPrint.timestamp = Date.now();
    
    this.setupEventListeners();
    this.loadExistingBreathPrint();
    this.startRecording();
    
    console.log('🫁 BreathPrint Manager initialized');
  }

  generateSessionId() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2);
    return `breathe-${timestamp}-${random}`;
  }

  setupEventListeners() {
    // Listen for emotional state changes
    document.addEventListener('emotion:detected', (event) => {
      this.recordEmotionalState(event.detail);
    });
    
    // Listen for breathing synchronization
    document.addEventListener('breathing:syncChanged', (event) => {
      this.recordBreathingSync(event.detail);
    });
    
    // Listen for chapter progress
    document.addEventListener('chapter:progress', (event) => {
      this.recordChapterProgress(event.detail);
    });
    
    // Listen for interaction events
    document.addEventListener('interaction:exploration', (event) => {
      this.recordInteraction('exploration', event.detail);
    });
    
    document.addEventListener('interaction:fragment', (event) => {
      this.recordInteraction('fragment', event.detail);
    });
    
    document.addEventListener('interaction:perspective', (event) => {
      this.recordInteraction('perspective', event.detail);
    });
    
    // Listen for accessibility usage
    document.addEventListener('accessibility:toggled', (event) => {
      this.recordAccessibilityUsage(event.detail);
    });
    
    // Save before page unload
    window.addEventListener('beforeunload', () => {
      this.saveBreathPrint();
    });
    
    // Periodic auto-save
    setInterval(() => {
      this.saveBreathPrint();
    }, 30000); // Save every 30 seconds
  }

  loadExistingBreathPrint() {
    try {
      const savedData = localStorage.getItem('breathprint-data');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        
        // Merge with existing data, keeping current session info
        this.breathPrint = {
          ...parsed,
          sessionId: this.breathPrint.sessionId,
          timestamp: this.breathPrint.timestamp,
          previousSessions: parsed.previousSessions || []
        };
        
        console.log('✓ Existing BreathPrint loaded');
      }
    } catch (error) {
      console.warn('⚠️ Could not load existing BreathPrint:', error);
    }
  }

  startRecording() {
    this.isRecording = true;
    console.log('🎬 BreathPrint recording started');
  }

  stopRecording() {
    this.isRecording = false;
    this.finalizeBreathPrint();
    console.log('⏹️ BreathPrint recording stopped');
  }

  recordEmotionalState(emotionData) {
    if (!this.isRecording) return;
    
    const dataPoint = {
      timestamp: Date.now(),
      type: 'emotion',
      emotion: emotionData.emotion,
      confidence: emotionData.confidence,
      previousEmotion: emotionData.previousEmotion
    };
    
    this.dataPoints.push(dataPoint);
    this.emotionalJourney.push(dataPoint);
    
    // Update emotional signature
    this.updateEmotionalSignature(emotionData.emotion, emotionData.confidence);
  }

  recordBreathingSync(breathingData) {
    if (!this.isRecording) return;
    
    const dataPoint = {
      timestamp: Date.now(),
      type: 'breathing',
      synchronized: breathingData.synchronized
    };
    
    this.dataPoints.push(dataPoint);
    
    // Update breathing profile
    this.updateBreathingProfile(breathingData);
  }

  recordChapterProgress(progressData) {
    if (!this.isRecording) return;
    
    const dataPoint = {
      timestamp: Date.now(),
      type: 'progress',
      chapterId: progressData.chapterId,
      progress: progressData.progress,
      completedBranches: progressData.completedBranches
    };
    
    this.dataPoints.push(dataPoint);
    
    // Update journey map
    this.updateJourneyMap(progressData);
  }

  recordInteraction(interactionType, interactionData) {
    if (!this.isRecording) return;
    
    const dataPoint = {
      timestamp: Date.now(),
      type: 'interaction',
      interactionType,
      chapterId: interactionData.chapterId,
      details: interactionData
    };
    
    this.dataPoints.push(dataPoint);
    
    // Update interaction patterns
    this.updateInteractionPatterns(interactionType, interactionData);
  }

  recordAccessibilityUsage(accessibilityData) {
    const dataPoint = {
      timestamp: Date.now(),
      type: 'accessibility',
      feature: accessibilityData.feature,
      enabled: accessibilityData.enabled
    };
    
    this.dataPoints.push(dataPoint);
    
    // Update accessibility preferences
    this.breathPrint.accessibilityPreferences[accessibilityData.feature] = {
      enabled: accessibilityData.enabled,
      lastUsed: Date.now(),
      usageCount: (this.breathPrint.accessibilityPreferences[accessibilityData.feature]?.usageCount || 0) + 1
    };
  }

  updateEmotionalSignature(emotion, confidence) {
    if (!this.breathPrint.emotionalSignature[emotion]) {
      this.breathPrint.emotionalSignature[emotion] = {
        totalOccurrences: 0,
        averageConfidence: 0,
        peakConfidence: 0,
        duration: 0,
        contexts: []
      };
    }
    
    const signature = this.breathPrint.emotionalSignature[emotion];
    signature.totalOccurrences++;
    signature.averageConfidence = (signature.averageConfidence + confidence) / 2;
    signature.peakConfidence = Math.max(signature.peakConfidence, confidence);
    
    // Calculate emotional dominance
    this.calculateEmotionalDominance();
  }

  calculateEmotionalDominance() {
    const emotions = Object.keys(this.breathPrint.emotionalSignature);
    const totalOccurrences = emotions.reduce((sum, emotion) => 
      sum + this.breathPrint.emotionalSignature[emotion].totalOccurrences, 0
    );
    
    emotions.forEach(emotion => {
      const signature = this.breathPrint.emotionalSignature[emotion];
      signature.dominancePercentage = (signature.totalOccurrences / totalOccurrences) * 100;
    });
  }

  updateBreathingProfile(breathingData) {
    if (!this.breathPrint.breathingProfile.syncHistory) {
      this.breathPrint.breathingProfile.syncHistory = [];
    }
    
    this.breathPrint.breathingProfile.syncHistory.push({
      timestamp: Date.now(),
      synchronized: breathingData.synchronized
    });
    
    // Keep only recent history (last 100 entries)
    if (this.breathPrint.breathingProfile.syncHistory.length > 100) {
      this.breathPrint.breathingProfile.syncHistory.shift();
    }
    
    // Calculate breathing metrics
    this.calculateBreathingMetrics();
  }

  calculateBreathingMetrics() {
    const history = this.breathPrint.breathingProfile.syncHistory;
    if (history.length === 0) return;
    
    const syncCount = history.filter(entry => entry.synchronized).length;
    const syncPercentage = (syncCount / history.length) * 100;
    
    // Calculate improvement over time
    const recentHistory = history.slice(-20);
    const recentSyncCount = recentHistory.filter(entry => entry.synchronized).length;
    const recentSyncPercentage = recentHistory.length > 0 ? 
      (recentSyncCount / recentHistory.length) * 100 : 0;
    
    this.breathPrint.breathingProfile.overallSyncPercentage = syncPercentage;
    this.breathPrint.breathingProfile.recentSyncPercentage = recentSyncPercentage;
    this.breathPrint.breathingProfile.improvement = recentSyncPercentage - syncPercentage;
  }

  updateJourneyMap(progressData) {
    const existingEntry = this.breathPrint.journeyMap.find(
      entry => entry.chapterId === progressData.chapterId
    );
    
    if (existingEntry) {
      existingEntry.progress = Math.max(existingEntry.progress, progressData.progress);
      existingEntry.completedBranches = [...new Set([
        ...existingEntry.completedBranches,
        ...progressData.completedBranches
      ])];
      existingEntry.lastVisited = Date.now();
    } else {
      this.breathPrint.journeyMap.push({
        chapterId: progressData.chapterId,
        progress: progressData.progress,
        completedBranches: progressData.completedBranches,
        firstVisited: Date.now(),
        lastVisited: Date.now(),
        timeSpent: 0
      });
    }
    
    // Calculate time spent in chapters
    this.calculateTimeSpent();
  }

  calculateTimeSpent() {
    // Calculate time spent in each chapter based on data points
    const chapterTimes = {};
    
    this.dataPoints.forEach((point, index) => {
      if (point.type === 'progress') {
        const chapterId = point.chapterId;
        const nextPoint = this.dataPoints[index + 1];
        
        if (nextPoint && nextPoint.chapterId === chapterId) {
          const timeSpent = nextPoint.timestamp - point.timestamp;
          chapterTimes[chapterId] = (chapterTimes[chapterId] || 0) + timeSpent;
        }
      }
    });
    
    // Update journey map with time spent
    this.breathPrint.journeyMap.forEach(entry => {
      entry.timeSpent = chapterTimes[entry.chapterId] || 0;
    });
  }

  updateInteractionPatterns(interactionType, interactionData) {
    if (!this.breathPrint.interactionPatterns[interactionType]) {
      this.breathPrint.interactionPatterns[interactionType] = {
        count: 0,
        averageTime: 0,
        preferences: {},
        contexts: []
      };
    }
    
    const pattern = this.breathPrint.interactionPatterns[interactionType];
    pattern.count++;
    pattern.contexts.push({
      timestamp: Date.now(),
      chapterId: interactionData.chapterId,
      details: interactionData
    });
    
    // Analyze interaction preferences
    this.analyzeInteractionPreferences(interactionType, interactionData);
  }

  analyzeInteractionPreferences(interactionType, interactionData) {
    // Analyze user preferences based on interaction patterns
    const pattern = this.breathPrint.interactionPatterns[interactionType];
    
    switch (interactionType) {
      case 'exploration':
        this.analyzeExplorationPreferences(pattern, interactionData);
        break;
      case 'fragment':
        this.analyzeFragmentPreferences(pattern, interactionData);
        break;
      case 'perspective':
        this.analyzePerspectivePreferences(pattern, interactionData);
        break;
    }
  }

  analyzeExplorationPreferences(pattern, data) {
    const hotspotType = data.hotspot?.action;
    if (hotspotType) {
      pattern.preferences[hotspotType] = (pattern.preferences[hotspotType] || 0) + 1;
    }
  }

  analyzeFragmentPreferences(pattern, data) {
    const emotionalWeight = data.fragment?.emotional_weight;
    if (emotionalWeight) {
      pattern.preferences[emotionalWeight] = (pattern.preferences[emotionalWeight] || 0) + 1;
    }
  }

  analyzePerspectivePreferences(pattern, data) {
    const character = data.viewpoint?.character;
    if (character) {
      pattern.preferences[character] = (pattern.preferences[character] || 0) + 1;
    }
  }

  generatePersonalizedInsights() {
    const insights = {
      emotionalProfile: this.generateEmotionalProfile(),
      breathingJourney: this.generateBreathingJourney(),
      interactionStyle: this.generateInteractionStyle(),
      accessibilityNeeds: this.generateAccessibilityNeeds(),
      storyResonance: this.generateStoryResonance()
    };
    
    return insights;
  }

  generateEmotionalProfile() {
    const signature = this.breathPrint.emotionalSignature;
    const dominantEmotions = Object.keys(signature)
      .sort((a, b) => signature[b].dominancePercentage - signature[a].dominancePercentage)
      .slice(0, 3);
    
    return {
      dominantEmotions,
      emotionalRange: Object.keys(signature).length,
      emotionalStability: this.calculateEmotionalStability(),
      empathyLevel: this.calculateEmpathyLevel()
    };
  }

  calculateEmotionalStability() {
    // Calculate emotional stability based on emotion transitions
    const transitions = this.emotionalJourney.length;
    const uniqueEmotions = new Set(this.emotionalJourney.map(e => e.emotion)).size;
    
    return transitions > 0 ? Math.max(0, 1 - (uniqueEmotions / transitions)) : 0.5;
  }

  calculateEmpathyLevel() {
    // Calculate empathy level based on emotional resonance with story
    const emotionalEngagement = this.dataPoints.filter(
      point => point.type === 'emotion' && point.confidence > 0.7
    ).length;
    
    const totalEmotionalPoints = this.dataPoints.filter(
      point => point.type === 'emotion'
    ).length;
    
    return totalEmotionalPoints > 0 ? emotionalEngagement / totalEmotionalPoints : 0.5;
  }

  generateBreathingJourney() {
    const profile = this.breathPrint.breathingProfile;
    
    return {
      overallSync: profile.overallSyncPercentage || 0,
      improvement: profile.improvement || 0,
      consistency: this.calculateBreathingConsistency(),
      mindfulness: this.calculateMindfulness()
    };
  }

  calculateBreathingConsistency() {
    const history = this.breathPrint.breathingProfile.syncHistory || [];
    if (history.length < 10) return 0.5;
    
    // Calculate variance in sync states
    const syncStates = history.map(entry => entry.synchronized ? 1 : 0);
    const mean = syncStates.reduce((sum, state) => sum + state, 0) / syncStates.length;
    const variance = syncStates.reduce((sum, state) => sum + Math.pow(state - mean, 2), 0) / syncStates.length;
    
    return Math.max(0, 1 - variance);
  }

  calculateMindfulness() {
    // Calculate mindfulness based on breathing attention and sync improvement
    const improvement = this.breathPrint.breathingProfile.improvement || 0;
    const consistency = this.calculateBreathingConsistency();
    
    return (improvement + consistency) / 2;
  }

  generateInteractionStyle() {
    const patterns = this.breathPrint.interactionPatterns;
    
    const totalInteractions = Object.values(patterns)
      .reduce((sum, pattern) => sum + pattern.count, 0);
    
    const preferredInteractions = Object.keys(patterns)
      .sort((a, b) => patterns[b].count - patterns[a].count);
    
    return {
      totalInteractions,
      preferredInteractions,
      explorationLevel: this.calculateExplorationLevel(),
      engagementDepth: this.calculateEngagementDepth()
    };
  }

  calculateExplorationLevel() {
    const explorationPattern = this.breathPrint.interactionPatterns.exploration;
    if (!explorationPattern) return 0.5;
    
    const uniqueExplorations = Object.keys(explorationPattern.preferences).length;
    const totalExplorations = explorationPattern.count;
    
    return totalExplorations > 0 ? uniqueExplorations / totalExplorations : 0.5;
  }

  calculateEngagementDepth() {
    // Calculate engagement depth based on time spent and interaction variety
    const totalTime = this.breathPrint.journeyMap.reduce(
      (sum, entry) => sum + entry.timeSpent, 0
    );
    
    const totalChapters = this.breathPrint.journeyMap.length;
    const averageTimePerChapter = totalChapters > 0 ? totalTime / totalChapters : 0;
    
    // Normalize to 0-1 scale (assuming 2 minutes average is high engagement)
    return Math.min(1, averageTimePerChapter / 120000);
  }

  generateAccessibilityNeeds() {
    const preferences = this.breathPrint.accessibilityPreferences;
    
    const usedFeatures = Object.keys(preferences).filter(
      feature => preferences[feature].enabled
    );
    
    const mostUsedFeature = Object.keys(preferences)
      .sort((a, b) => preferences[b].usageCount - preferences[a].usageCount)[0];
    
    return {
      usedFeatures,
      mostUsedFeature,
      accessibilityScore: this.calculateAccessibilityScore(),
      recommendations: this.generateAccessibilityRecommendations()
    };
  }

  calculateAccessibilityScore() {
    const preferences = this.breathPrint.accessibilityPreferences;
    const totalFeatures = Object.keys(preferences).length;
    const usedFeatures = Object.values(preferences).filter(pref => pref.enabled).length;
    
    return totalFeatures > 0 ? usedFeatures / totalFeatures : 0;
  }

  generateAccessibilityRecommendations() {
    const preferences = this.breathPrint.accessibilityPreferences;
    const recommendations = [];
    
    if (!preferences.captions?.enabled) {
      recommendations.push('Consider enabling captions for better comprehension');
    }
    
    if (!preferences.audioDescription?.enabled) {
      recommendations.push('Audio descriptions can enhance the visual experience');
    }
    
    return recommendations;
  }

  generateStoryResonance() {
    const journeyMap = this.breathPrint.journeyMap;
    
    const completedChapters = journeyMap.filter(entry => entry.progress >= 100);
    const favoriteChapters = journeyMap
      .sort((a, b) => b.timeSpent - a.timeSpent)
      .slice(0, 3);
    
    return {
      completionRate: journeyMap.length > 0 ? completedChapters.length / journeyMap.length : 0,
      favoriteChapters: favoriteChapters.map(entry => entry.chapterId),
      emotionalResonance: this.calculateEmotionalResonance(),
      personalConnection: this.calculatePersonalConnection()
    };
  }

  calculateEmotionalResonance() {
    // Calculate how well user's emotions aligned with story emotions
    const storyEmotions = ['calm', 'anxiety', 'hope', 'grief', 'love'];
    const userEmotions = Object.keys(this.breathPrint.emotionalSignature);
    
    const overlap = storyEmotions.filter(emotion => userEmotions.includes(emotion));
    return overlap.length / storyEmotions.length;
  }

  calculatePersonalConnection() {
    // Calculate personal connection based on engagement and emotional investment
    const engagementDepth = this.calculateEngagementDepth();
    const empathyLevel = this.calculateEmpathyLevel();
    const emotionalResonance = this.calculateEmotionalResonance();
    
    return (engagementDepth + empathyLevel + emotionalResonance) / 3;
  }

  finalizeBreathPrint() {
    // Finalize the BreathPrint with summary data
    this.breathPrint.sessionSummary = {
      duration: Date.now() - this.breathPrint.timestamp,
      totalDataPoints: this.dataPoints.length,
      insights: this.generatePersonalizedInsights(),
      completedAt: Date.now()
    };
    
    // Generate unique BreathPrint signature
    this.breathPrint.signature = this.generateBreathPrintSignature();
  }

  generateBreathPrintSignature() {
    // Generate a unique signature based on user's journey
    const insights = this.breathPrint.sessionSummary.insights;
    
    const signature = {
      emotional: insights.emotionalProfile.dominantEmotions.join('-'),
      breathing: Math.round(insights.breathingJourney.overallSync),
      interaction: insights.interactionStyle.preferredInteractions[0] || 'observer',
      resonance: Math.round(insights.storyResonance.emotionalResonance * 100)
    };
    
    return `${signature.emotional}_${signature.breathing}_${signature.interaction}_${signature.resonance}`;
  }

  saveBreathPrint() {
    try {
      // Add current session to previous sessions
      const currentSession = { ...this.breathPrint };
      
      // Load existing data to preserve previous sessions
      const existingData = localStorage.getItem('breathprint-data');
      let previousSessions = [];
      
      if (existingData) {
        const parsed = JSON.parse(existingData);
        previousSessions = parsed.previousSessions || [];
      }
      
      // Add current session if it's complete
      if (this.breathPrint.sessionSummary) {
        previousSessions.push(currentSession);
        
        // Keep only last 10 sessions
        if (previousSessions.length > 10) {
          previousSessions = previousSessions.slice(-10);
        }
      }
      
      // Save updated data
      const dataToSave = {
        ...this.breathPrint,
        previousSessions
      };
      
      localStorage.setItem('breathprint-data', JSON.stringify(dataToSave));
      
      // Also save as downloadable file
      this.generateDownloadableBreathPrint(dataToSave);
      
      console.log('💾 BreathPrint saved');
    } catch (error) {
      console.error('❌ Failed to save BreathPrint:', error);
    }
  }

  generateDownloadableBreathPrint(data) {
    // Create a downloadable JSON file with the BreathPrint
    const breathPrintJson = JSON.stringify(data, null, 2);
    const blob = new Blob([breathPrintJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Store download URL for later use
    this.downloadUrl = url;
  }

  downloadBreathPrint() {
    if (this.downloadUrl) {
      const link = document.createElement('a');
      link.href = this.downloadUrl;
      link.download = `breathprint-${this.breathPrint.sessionId}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      console.log('📥 BreathPrint downloaded');
    }
  }

  // Public API
  getBreathPrint() {
    return { ...this.breathPrint };
  }

  getInsights() {
    return this.generatePersonalizedInsights();
  }

  getEmotionalJourney() {
    return [...this.emotionalJourney];
  }

  getInteractionSummary() {
    return {
      totalInteractions: this.dataPoints.filter(p => p.type === 'interaction').length,
      emotionalStates: this.dataPoints.filter(p => p.type === 'emotion').length,
      breathingSync: this.dataPoints.filter(p => p.type === 'breathing').length,
      sessionDuration: Date.now() - this.breathPrint.timestamp
    };
  }

  exportForResearch() {
    // Export anonymized data for research purposes
    const anonymizedData = {
      sessionId: 'anonymous',
      timestamp: null,
      emotionalSignature: this.breathPrint.emotionalSignature,
      interactionPatterns: this.breathPrint.interactionPatterns,
      breathingProfile: this.breathPrint.breathingProfile,
      journeyMap: this.breathPrint.journeyMap.map(entry => ({
        chapterId: entry.chapterId,
        progress: entry.progress,
        timeSpent: entry.timeSpent
      })),
      insights: this.generatePersonalizedInsights()
    };
    
    return anonymizedData;
  }
}