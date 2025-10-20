/**
 * Main Application Controller for Breathe: The Weight of Air
 * Orchestrates all components and manages application state
 */

import { 
  CHAPTERS, 
  EMOTION_STATES, 
  EXPERIENCE_MODES, 
  UserInteractionData,
  getChapter,
  getNextChapter,
  getPreviousChapter 
} from './data-model.js';

import { NavigationManager } from '../interface/navigation.js';
import { BreathingManager } from '../interface/breathing.js';
import { AccessibilityManager } from '../accessibility/accessibility-manager.js';
import { EmotionAI } from '../emotion/emotion-ai.js';
import { AdaptiveAudio } from '../audio/adaptive-audio.js';
import { ChapterManager } from '../chapters/chapter-manager.js';
import { BreathPrintManager } from '../utils/breathprint.js';

class BreatheApp {
  constructor() {
    this.state = {
      currentChapter: null,
      experienceMode: 'empathy',
      isCalibrated: false,
      isLoading: true,
      accessibilityEnabled: {
        auslan: false,
        captions: false,
        audioDescription: false
      },
      emotionalState: 'calm',
      breathingSync: false
    };

    this.userInteractionData = new UserInteractionData();
    this.components = {};
    
    this.init();
  }

  async init() {
    try {
      console.log('🫁 Initializing Breathe: The Weight of Air...');
      
      // Initialize core components
      await this.initializeComponents();
      
      // Set up event listeners
      this.setupEventListeners();
      
      // Load user preferences
      await this.loadUserPreferences();
      
      // Start calibration sequence
      await this.startCalibrationSequence();
      
      console.log('✨ Application initialized successfully');
      
    } catch (error) {
      console.error('❌ Failed to initialize application:', error);
      this.handleInitializationError(error);
    }
  }

  async initializeComponents() {
    // Initialize managers in dependency order
    this.components.accessibility = new AccessibilityManager();
    this.components.audio = new AdaptiveAudio();
    this.components.breathing = new BreathingManager();
    this.components.emotionAI = new EmotionAI();
    this.components.navigation = new NavigationManager();
    this.components.chapters = new ChapterManager();
    this.components.breathPrint = new BreathPrintManager();

    // Initialize each component
    for (const [name, component] of Object.entries(this.components)) {
      try {
        if (component.init) {
          await component.init();
          console.log(`✓ ${name} component initialized`);
        }
      } catch (error) {
        console.error(`❌ Failed to initialize ${name}:`, error);
      }
    }
  }

  setupEventListeners() {
    // Application-level events
    document.addEventListener('keydown', this.handleKeyboardNavigation.bind(this));
    document.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));
    
    // Breathing synchronization events
    document.addEventListener('breathing:calibrated', this.handleBreathingCalibrated.bind(this));
    document.addEventListener('breathing:syncChanged', this.handleBreathingSyncChanged.bind(this));
    
    // Navigation events
    document.addEventListener('navigation:chapterChanged', this.handleChapterChanged.bind(this));
    document.addEventListener('navigation:modeChanged', this.handleModeChanged.bind(this));
    
    // Accessibility events
    document.addEventListener('accessibility:toggled', this.handleAccessibilityToggled.bind(this));
    
    // Emotion detection events
    document.addEventListener('emotion:detected', this.handleEmotionDetected.bind(this));
    
    // Chapter completion events
    document.addEventListener('chapter:completed', this.handleChapterCompleted.bind(this));
    
    // Window events
    window.addEventListener('beforeunload', this.handleBeforeUnload.bind(this));
    window.addEventListener('resize', this.handleWindowResize.bind(this));
  }

  async loadUserPreferences() {
    try {
      const savedData = localStorage.getItem('breathe-user-data');
      if (savedData) {
        const userData = JSON.parse(savedData);
        
        // Restore accessibility preferences
        if (userData.accessibilityPreferences) {
          Object.assign(this.state.accessibilityEnabled, userData.accessibilityPreferences);
          this.components.accessibility.applyPreferences(userData.accessibilityPreferences);
        }
        
        // Restore experience mode
        if (userData.experienceMode) {
          this.state.experienceMode = userData.experienceMode;
          this.setExperienceMode(userData.experienceMode);
        }
        
        // Restore breathing calibration
        if (userData.breathingCalibration) {
          this.components.breathing.loadCalibration(userData.breathingCalibration);
          this.state.isCalibrated = true;
        }
        
        console.log('✓ User preferences loaded');
      }
    } catch (error) {
      console.error('❌ Failed to load user preferences:', error);
    }
  }

  async startCalibrationSequence() {
    if (this.state.isCalibrated) {
      this.completeInitialization();
      return;
    }

    // Show calibration modal
    const calibrationModal = document.getElementById('calibration-modal');
    calibrationModal.classList.remove('hidden');
    
    // Start breathing calibration
    await this.components.breathing.startCalibration();
  }

  completeInitialization() {
    // Hide loading screen
    const loadingScreen = document.getElementById('loading-screen');
    const mainInterface = document.getElementById('main-interface');
    
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      mainInterface.classList.remove('hidden');
      document.body.classList.remove('loading');
    }, 600);

    // Initialize with first chapter or saved progress
    const startChapter = this.getStartingChapter();
    this.navigateToChapter(startChapter.id);
    
    this.state.isLoading = false;
    
    // Dispatch ready event
    document.dispatchEvent(new CustomEvent('app:ready'));
  }

  getStartingChapter() {
    // Check for saved progress
    const savedProgress = localStorage.getItem('breathe-chapter-progress');
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      const lastChapter = Object.keys(progress).pop();
      if (lastChapter) {
        return getChapter(parseInt(lastChapter));
      }
    }
    
    // Default to first chapter
    return CHAPTERS[0];
  }

  async navigateToChapter(chapterId) {
    const chapter = getChapter(chapterId);
    if (!chapter) {
      console.error('Chapter not found:', chapterId);
      return;
    }

    console.log(`📖 Navigating to Chapter ${chapter.id}: ${chapter.title}`);
    
    // Update state
    this.state.currentChapter = chapter;
    this.state.emotionalState = chapter.emotion;
    
    // Update components
    this.components.chapters.loadChapter(chapter);
    this.components.navigation.updateChapterSelection(chapterId);
    this.components.breathing.setBreathingPattern(chapter.breathingPattern);
    this.components.audio.setEmotionalContext(chapter.emotion);
    
    // Apply adaptive lighting
    this.updateAdaptiveLighting(chapter.emotion);
    
    // Record interaction
    this.userInteractionData.updateChapterProgress(chapterId, 0);
    
    // Update document attributes for styling
    document.body.setAttribute('data-chapter', chapterId);
    document.body.setAttribute('data-emotion', chapter.emotion);
    
    // Dispatch event
    document.dispatchEvent(new CustomEvent('app:chapterChanged', {
      detail: { chapter, previousChapter: this.state.currentChapter }
    }));
  }

  updateAdaptiveLighting(emotion) {
    const lightingElement = document.getElementById('adaptive-lighting');
    
    // Remove existing emotion classes
    Object.keys(EMOTION_STATES).forEach(emotionKey => {
      lightingElement.classList.remove(emotionKey);
    });
    
    // Add current emotion class
    lightingElement.classList.add(emotion);
    
    // Update CSS custom properties for dynamic theming
    const emotionState = EMOTION_STATES[emotion];
    if (emotionState) {
      document.documentElement.style.setProperty('--current-emotion-color', emotionState.color);
      document.documentElement.style.setProperty('--breathing-rate', emotionState.breathingRate + 'ms');
    }
  }

  setExperienceMode(mode) {
    if (!EXPERIENCE_MODES[mode]) {
      console.error('Invalid experience mode:', mode);
      return;
    }

    this.state.experienceMode = mode;
    this.userInteractionData.experienceMode = mode;
    
    // Update UI
    const modeSelector = document.getElementById('experience-mode');
    modeSelector.value = mode;
    
    // Apply mode-specific settings
    const modeConfig = EXPERIENCE_MODES[mode];
    this.components.chapters.applyModeSettings(modeConfig.defaultSettings);
    
    // Update document class for styling
    document.body.setAttribute('data-mode', mode);
    
    console.log(`🎭 Experience mode changed to: ${modeConfig.name}`);
  }

  // Event Handlers
  handleBreathingCalibrated(event) {
    console.log('✓ Breathing calibrated');
    this.state.isCalibrated = true;
    this.userInteractionData.breathingCalibration = event.detail;
    
    // Hide calibration modal
    const calibrationModal = document.getElementById('calibration-modal');
    calibrationModal.classList.add('hidden');
    
    // Complete initialization
    this.completeInitialization();
  }

  handleBreathingSyncChanged(event) {
    this.state.breathingSync = event.detail.synchronized;
    
    // Update breathing indicator
    const breathIndicator = document.getElementById('breathing-indicator');
    breathIndicator.classList.toggle('synchronized', this.state.breathingSync);
    
    // Update sync status text
    const syncStatus = document.getElementById('breath-sync-status');
    syncStatus.textContent = this.state.breathingSync ? 'In sync' : 'Finding rhythm...';
  }

  handleChapterChanged(event) {
    this.navigateToChapter(event.detail.chapterId);
  }

  handleModeChanged(event) {
    this.setExperienceMode(event.detail.mode);
  }

  handleAccessibilityToggled(event) {
    const { feature, enabled } = event.detail;
    this.state.accessibilityEnabled[feature] = enabled;
    this.userInteractionData.setAccessibilityPreference(feature, enabled);
    
    console.log(`♿ Accessibility feature ${feature}: ${enabled ? 'enabled' : 'disabled'}`);
  }

  handleEmotionDetected(event) {
    const { emotion, intensity } = event.detail;
    
    // Record emotional response
    this.userInteractionData.recordEmotionalResponse(
      this.state.currentChapter?.id,
      emotion,
      intensity
    );
    
    // Adapt experience based on detected emotion
    this.components.audio.adaptToEmotion(emotion, intensity);
    this.components.breathing.adaptToEmotion(emotion, intensity);
  }

  handleChapterCompleted(event) {
    const { chapterId, branches } = event.detail;
    
    // Update progress
    this.userInteractionData.updateChapterProgress(chapterId, 100, branches);
    
    // Auto-advance in observer mode
    if (this.state.experienceMode === 'observer') {
      const nextChapter = getNextChapter(chapterId);
      if (nextChapter) {
        setTimeout(() => {
          this.navigateToChapter(nextChapter.id);
        }, 2000);
      }
    }
  }

  handleKeyboardNavigation(event) {
    // Handle keyboard shortcuts
    if (event.ctrlKey || event.metaKey) {
      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          this.navigateToPreviousChapter();
          break;
        case 'ArrowRight':
          event.preventDefault();
          this.navigateToNextChapter();
          break;
        case 'h':
          event.preventDefault();
          this.showKeyboardHelp();
          break;
      }
    }
    
    // Accessibility shortcuts
    switch (event.key) {
      case 'Escape':
        this.handleEscapeKey();
        break;
    }
  }

  handleVisibilityChange() {
    if (document.hidden) {
      // Pause breathing animations and audio when tab is hidden
      this.components.breathing.pause();
      this.components.audio.pause();
    } else {
      // Resume when tab becomes visible
      this.components.breathing.resume();
      this.components.audio.resume();
    }
  }

  handleBeforeUnload() {
    // Save user data before leaving
    this.saveUserData();
  }

  handleWindowResize() {
    // Adapt interface to new window size
    this.components.navigation.handleResize();
    this.components.chapters.handleResize();
  }

  // Navigation methods
  navigateToNextChapter() {
    if (this.state.currentChapter) {
      const nextChapter = getNextChapter(this.state.currentChapter.id);
      if (nextChapter) {
        this.navigateToChapter(nextChapter.id);
      }
    }
  }

  navigateToPreviousChapter() {
    if (this.state.currentChapter) {
      const previousChapter = getPreviousChapter(this.state.currentChapter.id);
      if (previousChapter) {
        this.navigateToChapter(previousChapter.id);
      }
    }
  }

  // Utility methods
  saveUserData() {
    try {
      const userData = this.userInteractionData.exportData();
      localStorage.setItem('breathe-user-data', JSON.stringify(userData));
      
      // Also save to BreathPrint system
      this.components.breathPrint.saveBreathPrint(userData.breathPrint);
      
      console.log('💾 User data saved');
    } catch (error) {
      console.error('❌ Failed to save user data:', error);
    }
  }

  showKeyboardHelp() {
    // Show keyboard shortcuts help
    console.log('⌨️ Keyboard shortcuts:', {
      'Ctrl/Cmd + ←': 'Previous chapter',
      'Ctrl/Cmd + →': 'Next chapter',
      'Ctrl/Cmd + H': 'Show this help',
      'Escape': 'Close modals/return to main view'
    });
  }

  handleEscapeKey() {
    // Close any open modals or return to main view
    const modals = document.querySelectorAll('.modal:not(.hidden)');
    modals.forEach(modal => modal.classList.add('hidden'));
  }

  handleInitializationError(error) {
    // Show error message to user
    const loadingText = document.querySelector('.loading-text');
    if (loadingText) {
      loadingText.textContent = 'Unable to load the experience. Please refresh the page.';
      loadingText.style.color = '#e94560';
    }
    
    console.error('Initialization failed:', error);
  }

  // Public API methods
  getCurrentState() {
    return { ...this.state };
  }

  getInteractionData() {
    return this.userInteractionData.exportData();
  }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.breatheApp = new BreatheApp();
});

// Export for module usage
export { BreatheApp };