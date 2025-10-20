/**
 * Emotion AI - Analyzes user interactions and adapts experience
 */

export class EmotionAI {
  constructor() {
    this.currentEmotion = 'calm';
    this.emotionHistory = [];
    this.interactionPatterns = {
      cursorSpeed: [],
      dwellTime: [],
      clickPatterns: [],
      breathingSync: []
    };
    
    this.emotionThresholds = {
      calm: { speed: 50, dwell: 2000, consistency: 0.8 },
      anxiety: { speed: 200, dwell: 500, consistency: 0.3 },
      hope: { speed: 100, dwell: 1500, consistency: 0.7 },
      grief: { speed: 30, dwell: 3000, consistency: 0.9 },
      love: { speed: 80, dwell: 1800, consistency: 0.8 }
    };
    
    this.isAnalyzing = false;
    this.analysisInterval = null;
  }

  async init() {
    this.setupInteractionTracking();
    this.startEmotionAnalysis();
    this.setupEventListeners();
    
    console.log('🧠 Emotion AI initialized');
  }

  setupInteractionTracking() {
    // Track cursor movement
    document.addEventListener('mousemove', (event) => {
      this.trackCursorMovement(event);
    });

    // Track click patterns
    document.addEventListener('click', (event) => {
      this.trackClickPattern(event);
    });

    // Track dwell time
    let dwellStartTime = null;
    document.addEventListener('mouseenter', (event) => {
      dwellStartTime = Date.now();
    });

    document.addEventListener('mouseleave', (event) => {
      if (dwellStartTime) {
        const dwellTime = Date.now() - dwellStartTime;
        this.trackDwellTime(event.target, dwellTime);
        dwellStartTime = null;
      }
    });

    // Track keyboard interactions
    document.addEventListener('keydown', (event) => {
      this.trackKeyboardPattern(event);
    });

    // Track breathing synchronization
    document.addEventListener('breathing:syncChanged', (event) => {
      this.trackBreathingSync(event.detail.synchronized);
    });

    // Track scroll behavior
    document.addEventListener('scroll', (event) => {
      this.trackScrollPattern(event);
    });
  }

  trackCursorMovement(event) {
    const now = Date.now();
    const speed = this.calculateCursorSpeed(event);
    
    this.interactionPatterns.cursorSpeed.push({
      speed,
      timestamp: now,
      x: event.clientX,
      y: event.clientY
    });

    // Keep only recent data (last 30 seconds)
    this.interactionPatterns.cursorSpeed = this.interactionPatterns.cursorSpeed
      .filter(data => now - data.timestamp < 30000);
  }

  calculateCursorSpeed(event) {
    const recent = this.interactionPatterns.cursorSpeed.slice(-1)[0];
    if (!recent) return 0;

    const deltaX = event.clientX - recent.x;
    const deltaY = event.clientY - recent.y;
    const deltaTime = Date.now() - recent.timestamp;
    
    if (deltaTime === 0) return 0;
    
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    return distance / deltaTime * 1000; // pixels per second
  }

  trackClickPattern(event) {
    const now = Date.now();
    const target = event.target;
    
    this.interactionPatterns.clickPatterns.push({
      timestamp: now,
      target: target.tagName,
      className: target.className,
      force: event.pressure || 1,
      x: event.clientX,
      y: event.clientY
    });

    // Keep only recent data
    this.interactionPatterns.clickPatterns = this.interactionPatterns.clickPatterns
      .filter(data => now - data.timestamp < 60000);
  }

  trackDwellTime(target, dwellTime) {
    this.interactionPatterns.dwellTime.push({
      timestamp: Date.now(),
      target: target.tagName,
      className: target.className,
      dwellTime
    });

    // Keep only recent data
    const now = Date.now();
    this.interactionPatterns.dwellTime = this.interactionPatterns.dwellTime
      .filter(data => now - data.timestamp < 60000);
  }

  trackKeyboardPattern(event) {
    // Track typing rhythm and patterns
    this.interactionPatterns.keyboardRhythm = this.interactionPatterns.keyboardRhythm || [];
    
    this.interactionPatterns.keyboardRhythm.push({
      timestamp: Date.now(),
      key: event.key,
      ctrlKey: event.ctrlKey,
      altKey: event.altKey,
      shiftKey: event.shiftKey
    });

    // Keep only recent data
    const now = Date.now();
    this.interactionPatterns.keyboardRhythm = this.interactionPatterns.keyboardRhythm
      .filter(data => now - data.timestamp < 30000);
  }

  trackBreathingSync(synchronized) {
    this.interactionPatterns.breathingSync.push({
      timestamp: Date.now(),
      synchronized
    });

    // Keep only recent data
    const now = Date.now();
    this.interactionPatterns.breathingSync = this.interactionPatterns.breathingSync
      .filter(data => now - data.timestamp < 120000); // 2 minutes
  }

  trackScrollPattern(event) {
    this.interactionPatterns.scrollPattern = this.interactionPatterns.scrollPattern || [];
    
    this.interactionPatterns.scrollPattern.push({
      timestamp: Date.now(),
      scrollY: window.scrollY,
      deltaY: event.deltaY || 0
    });

    // Keep only recent data
    const now = Date.now();
    this.interactionPatterns.scrollPattern = this.interactionPatterns.scrollPattern
      .filter(data => now - data.timestamp < 30000);
  }

  startEmotionAnalysis() {
    this.isAnalyzing = true;
    
    // Analyze emotions every 5 seconds
    this.analysisInterval = setInterval(() => {
      this.analyzeCurrentEmotion();
    }, 5000);
  }

  stopEmotionAnalysis() {
    this.isAnalyzing = false;
    
    if (this.analysisInterval) {
      clearInterval(this.analysisInterval);
    }
  }

  analyzeCurrentEmotion() {
    if (!this.isAnalyzing) return;

    const emotionScores = {
      calm: this.calculateCalmScore(),
      anxiety: this.calculateAnxietyScore(),
      hope: this.calculateHopeScore(),
      grief: this.calculateGriefScore(),
      love: this.calculateLoveScore()
    };

    // Find dominant emotion
    const dominantEmotion = Object.keys(emotionScores)
      .reduce((a, b) => emotionScores[a] > emotionScores[b] ? a : b);

    const confidence = emotionScores[dominantEmotion];
    
    // Only update if confidence is above threshold
    if (confidence > 0.6 && dominantEmotion !== this.currentEmotion) {
      this.updateEmotion(dominantEmotion, confidence);
    }

    // Record emotion history
    this.emotionHistory.push({
      timestamp: Date.now(),
      emotion: dominantEmotion,
      confidence,
      scores: { ...emotionScores }
    });

    // Keep only recent history (last 10 minutes)
    const now = Date.now();
    this.emotionHistory = this.emotionHistory
      .filter(data => now - data.timestamp < 600000);
  }

  calculateCalmScore() {
    let score = 0;
    
    // Slow, steady cursor movement
    const avgCursorSpeed = this.getAverageCursorSpeed();
    if (avgCursorSpeed < this.emotionThresholds.calm.speed) {
      score += 0.3;
    }
    
    // Longer dwell times
    const avgDwellTime = this.getAverageDwellTime();
    if (avgDwellTime > this.emotionThresholds.calm.dwell) {
      score += 0.3;
    }
    
    // Consistent breathing sync
    const breathingConsistency = this.getBreathingConsistency();
    if (breathingConsistency > this.emotionThresholds.calm.consistency) {
      score += 0.4;
    }
    
    return Math.min(score, 1);
  }

  calculateAnxietyScore() {
    let score = 0;
    
    // Fast, erratic cursor movement
    const avgCursorSpeed = this.getAverageCursorSpeed();
    const cursorVariance = this.getCursorSpeedVariance();
    
    if (avgCursorSpeed > this.emotionThresholds.anxiety.speed) {
      score += 0.3;
    }
    
    if (cursorVariance > 100) { // High variance indicates erratic movement
      score += 0.2;
    }
    
    // Short dwell times
    const avgDwellTime = this.getAverageDwellTime();
    if (avgDwellTime < this.emotionThresholds.anxiety.dwell) {
      score += 0.2;
    }
    
    // Inconsistent breathing
    const breathingConsistency = this.getBreathingConsistency();
    if (breathingConsistency < this.emotionThresholds.anxiety.consistency) {
      score += 0.3;
    }
    
    return Math.min(score, 1);
  }

  calculateHopeScore() {
    let score = 0;
    
    // Moderate, purposeful movement
    const avgCursorSpeed = this.getAverageCursorSpeed();
    if (avgCursorSpeed >= 70 && avgCursorSpeed <= 130) {
      score += 0.3;
    }
    
    // Engagement with positive elements
    const positiveInteractions = this.getPositiveInteractions();
    score += positiveInteractions * 0.4;
    
    // Improving breathing sync over time
    const breathingImprovement = this.getBreathingImprovement();
    if (breathingImprovement > 0) {
      score += 0.3;
    }
    
    return Math.min(score, 1);
  }

  calculateGriefScore() {
    let score = 0;
    
    // Very slow movement
    const avgCursorSpeed = this.getAverageCursorSpeed();
    if (avgCursorSpeed < 40) {
      score += 0.3;
    }
    
    // Very long dwell times
    const avgDwellTime = this.getAverageDwellTime();
    if (avgDwellTime > this.emotionThresholds.grief.dwell) {
      score += 0.3;
    }
    
    // Pauses and hesitation
    const hesitationPattern = this.detectHesitationPattern();
    if (hesitationPattern) {
      score += 0.4;
    }
    
    return Math.min(score, 1);
  }

  calculateLoveScore() {
    let score = 0;
    
    // Gentle, flowing movement
    const movementFlow = this.getMovementFlow();
    if (movementFlow > 0.7) {
      score += 0.4;
    }
    
    // Engagement with family/relationship content
    const emotionalEngagement = this.getEmotionalEngagement();
    score += emotionalEngagement * 0.3;
    
    // Synchronized breathing
    const breathingSync = this.getCurrentBreathingSync();
    if (breathingSync > 0.8) {
      score += 0.3;
    }
    
    return Math.min(score, 1);
  }

  // Helper methods for emotion calculation
  getAverageCursorSpeed() {
    if (this.interactionPatterns.cursorSpeed.length === 0) return 0;
    
    const speeds = this.interactionPatterns.cursorSpeed.map(data => data.speed);
    return speeds.reduce((sum, speed) => sum + speed, 0) / speeds.length;
  }

  getCursorSpeedVariance() {
    const speeds = this.interactionPatterns.cursorSpeed.map(data => data.speed);
    if (speeds.length === 0) return 0;
    
    const mean = this.getAverageCursorSpeed();
    const squaredDiffs = speeds.map(speed => Math.pow(speed - mean, 2));
    return squaredDiffs.reduce((sum, diff) => sum + diff, 0) / speeds.length;
  }

  getAverageDwellTime() {
    if (this.interactionPatterns.dwellTime.length === 0) return 0;
    
    const dwellTimes = this.interactionPatterns.dwellTime.map(data => data.dwellTime);
    return dwellTimes.reduce((sum, time) => sum + time, 0) / dwellTimes.length;
  }

  getBreathingConsistency() {
    if (this.interactionPatterns.breathingSync.length < 5) return 0.5;
    
    const syncStates = this.interactionPatterns.breathingSync.map(data => data.synchronized ? 1 : 0);
    const consistency = syncStates.reduce((sum, state) => sum + state, 0) / syncStates.length;
    
    return consistency;
  }

  getBreathingImprovement() {
    if (this.interactionPatterns.breathingSync.length < 10) return 0;
    
    const recent = this.interactionPatterns.breathingSync.slice(-5);
    const earlier = this.interactionPatterns.breathingSync.slice(-10, -5);
    
    const recentSync = recent.filter(data => data.synchronized).length / recent.length;
    const earlierSync = earlier.filter(data => data.synchronized).length / earlier.length;
    
    return recentSync - earlierSync;
  }

  getCurrentBreathingSync() {
    if (this.interactionPatterns.breathingSync.length === 0) return 0;
    
    const recent = this.interactionPatterns.breathingSync.slice(-5);
    return recent.filter(data => data.synchronized).length / recent.length;
  }

  getPositiveInteractions() {
    // Analyze clicks on positive elements (hope-related content)
    const positiveElements = ['chapter-link', 'hope', 'love', 'family'];
    const positiveClicks = this.interactionPatterns.clickPatterns
      .filter(click => positiveElements.some(element => 
        click.className.includes(element)
      )).length;
    
    const totalClicks = this.interactionPatterns.clickPatterns.length;
    return totalClicks > 0 ? positiveClicks / totalClicks : 0;
  }

  getEmotionalEngagement() {
    // Measure engagement with emotional content
    const emotionalElements = ['family', 'love', 'relationship', 'heart'];
    const emotionalDwells = this.interactionPatterns.dwellTime
      .filter(dwell => emotionalElements.some(element =>
        dwell.className.includes(element)
      ));
    
    if (emotionalDwells.length === 0) return 0;
    
    const avgEmotionalDwell = emotionalDwells
      .reduce((sum, dwell) => sum + dwell.dwellTime, 0) / emotionalDwells.length;
    
    const avgGeneralDwell = this.getAverageDwellTime();
    
    return avgGeneralDwell > 0 ? Math.min(avgEmotionalDwell / avgGeneralDwell, 1) : 0;
  }

  getMovementFlow() {
    // Calculate smoothness of cursor movement
    if (this.interactionPatterns.cursorSpeed.length < 10) return 0.5;
    
    const speeds = this.interactionPatterns.cursorSpeed.slice(-20).map(data => data.speed);
    const changes = [];
    
    for (let i = 1; i < speeds.length; i++) {
      changes.push(Math.abs(speeds[i] - speeds[i - 1]));
    }
    
    const avgChange = changes.reduce((sum, change) => sum + change, 0) / changes.length;
    const avgSpeed = speeds.reduce((sum, speed) => sum + speed, 0) / speeds.length;
    
    // Lower change relative to speed indicates smoother flow
    return avgSpeed > 0 ? Math.max(0, 1 - (avgChange / avgSpeed)) : 0.5;
  }

  detectHesitationPattern() {
    // Detect patterns of stopping and starting
    const cursorData = this.interactionPatterns.cursorSpeed.slice(-30);
    if (cursorData.length < 10) return false;
    
    let stops = 0;
    for (let i = 1; i < cursorData.length; i++) {
      if (cursorData[i].speed < 10 && cursorData[i - 1].speed > 50) {
        stops++;
      }
    }
    
    return stops > 3; // Multiple stops indicate hesitation
  }

  updateEmotion(emotion, confidence) {
    const previousEmotion = this.currentEmotion;
    this.currentEmotion = emotion;
    
    console.log(`🎭 Emotion detected: ${emotion} (confidence: ${confidence.toFixed(2)})`);
    
    // Dispatch emotion change event
    document.dispatchEvent(new CustomEvent('emotion:detected', {
      detail: {
        emotion,
        confidence,
        previousEmotion,
        timestamp: Date.now()
      }
    }));
  }

  setupEventListeners() {
    // Listen for chapter changes to reset analysis
    document.addEventListener('app:chapterChanged', () => {
      this.resetAnalysisForNewChapter();
    });
    
    // Listen for user mode changes
    document.addEventListener('navigation:modeChanged', (event) => {
      this.adaptToMode(event.detail.mode);
    });
  }

  resetAnalysisForNewChapter() {
    // Clear short-term interaction data but keep emotion history
    this.interactionPatterns.cursorSpeed = [];
    this.interactionPatterns.clickPatterns = [];
    this.interactionPatterns.dwellTime = [];
    
    console.log('🔄 Emotion analysis reset for new chapter');
  }

  adaptToMode(mode) {
    switch (mode) {
      case 'empathy':
        // More sensitive emotion detection
        this.emotionThresholds = {
          ...this.emotionThresholds,
          confidence: 0.5
        };
        break;
      case 'observer':
        // Less intrusive analysis
        this.emotionThresholds = {
          ...this.emotionThresholds,
          confidence: 0.8
        };
        break;
      case 'creator':
        // Focus on engagement patterns
        this.emotionThresholds = {
          ...this.emotionThresholds,
          confidence: 0.7
        };
        break;
    }
  }

  // Public API
  getCurrentEmotion() {
    return this.currentEmotion;
  }

  getEmotionHistory() {
    return [...this.emotionHistory];
  }

  getInteractionSummary() {
    return {
      averageCursorSpeed: this.getAverageCursorSpeed(),
      averageDwellTime: this.getAverageDwellTime(),
      breathingConsistency: this.getBreathingConsistency(),
      emotionalEngagement: this.getEmotionalEngagement(),
      totalInteractions: Object.values(this.interactionPatterns)
        .reduce((sum, pattern) => sum + (pattern.length || 0), 0)
    };
  }

  generateEmotionalProfile() {
    const emotionCounts = this.emotionHistory.reduce((counts, entry) => {
      counts[entry.emotion] = (counts[entry.emotion] || 0) + 1;
      return counts;
    }, {});

    const dominantEmotions = Object.keys(emotionCounts)
      .sort((a, b) => emotionCounts[b] - emotionCounts[a])
      .slice(0, 3);

    return {
      dominantEmotions,
      emotionDistribution: emotionCounts,
      interactionSummary: this.getInteractionSummary(),
      sessionDuration: this.emotionHistory.length > 0 ? 
        Date.now() - this.emotionHistory[0].timestamp : 0
    };
  }
}