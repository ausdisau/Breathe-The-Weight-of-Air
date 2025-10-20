/**
 * Accessibility Manager - Handles AUSLAN, captions, audio descriptions, and inclusive features
 */

export class AccessibilityManager {
  constructor() {
    this.features = {
      auslan: false,
      captions: false,
      audioDescription: false,
      highContrast: false,
      largeText: false,
      reducedMotion: false,
      keyboardNavigation: false,
      voiceControl: false
    };
    
    this.currentLanguage = 'en-AU';
    this.captionQueue = [];
    this.audioDescriptionQueue = [];
    this.focusHistory = [];
    this.keyboardUser = false;
  }

  async init() {
    this.detectAccessibilityPreferences();
    this.setupToggleButtons();
    this.setupKeyboardNavigation();
    this.setupScreenReaderSupport();
    this.setupFocusManagement();
    this.loadAccessibilityAssets();
    
    console.log('♿ Accessibility Manager initialized');
  }

  detectAccessibilityPreferences() {
    // Detect system preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.features.reducedMotion = true;
      document.body.classList.add('reduced-motion');
    }
    
    if (window.matchMedia('(prefers-contrast: high)').matches) {
      this.features.highContrast = true;
      document.body.classList.add('high-contrast');
    }
    
    // Detect keyboard usage
    document.addEventListener('keydown', () => {
      if (!this.keyboardUser) {
        this.keyboardUser = true;
        document.body.classList.add('keyboard-user');
      }
    });
    
    document.addEventListener('mousedown', () => {
      this.keyboardUser = false;
      document.body.classList.remove('keyboard-user');
    });
    
    // Check for screen reader
    this.detectScreenReader();
    
    console.log('✓ Accessibility preferences detected');
  }

  detectScreenReader() {
    // Various methods to detect screen readers
    const hasScreenReader = 
      navigator.userAgent.includes('NVDA') ||
      navigator.userAgent.includes('JAWS') ||
      navigator.userAgent.includes('VoiceOver') ||
      window.speechSynthesis ||
      document.body.getAttribute('aria-hidden') !== null;
    
    if (hasScreenReader) {
      document.body.classList.add('screen-reader-active');
      this.setupScreenReaderOptimizations();
    }
  }

  setupToggleButtons() {
    // AUSLAN Toggle
    const auslanToggle = document.getElementById('auslan-toggle');
    if (auslanToggle) {
      auslanToggle.addEventListener('click', () => {
        this.toggleAUSLAN();
      });
      
      auslanToggle.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.toggleAUSLAN();
        }
      });
    }
    
    // Captions Toggle
    const captionsToggle = document.getElementById('captions-toggle');
    if (captionsToggle) {
      captionsToggle.addEventListener('click', () => {
        this.toggleCaptions();
      });
      
      captionsToggle.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.toggleCaptions();
        }
      });
    }
    
    // Audio Description Toggle
    const audioDescToggle = document.getElementById('audio-description-toggle');
    if (audioDescToggle) {
      audioDescToggle.addEventListener('click', () => {
        this.toggleAudioDescription();
      });
      
      audioDescToggle.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.toggleAudioDescription();
        }
      });
    }
  }

  setupKeyboardNavigation() {
    // Global keyboard shortcuts
    document.addEventListener('keydown', (event) => {
      // Alt + A for AUSLAN
      if (event.altKey && event.key === 'a') {
        event.preventDefault();
        this.toggleAUSLAN();
      }
      
      // Alt + C for Captions
      if (event.altKey && event.key === 'c') {
        event.preventDefault();
        this.toggleCaptions();
      }
      
      // Alt + D for Audio Description
      if (event.altKey && event.key === 'd') {
        event.preventDefault();
        this.toggleAudioDescription();
      }
      
      // Alt + H for High Contrast
      if (event.altKey && event.key === 'h') {
        event.preventDefault();
        this.toggleHighContrast();
      }
      
      // Alt + L for Large Text
      if (event.altKey && event.key === 'l') {
        event.preventDefault();
        this.toggleLargeText();
      }
      
      // F1 for Help
      if (event.key === 'F1') {
        event.preventDefault();
        this.showAccessibilityHelp();
      }
    });
    
    // Tab navigation enhancement
    this.setupTabNavigation();
  }

  setupTabNavigation() {
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') {
        const focusable = Array.from(document.querySelectorAll(focusableElements))
          .filter(el => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'));
        
        const currentIndex = focusable.indexOf(document.activeElement);
        
        if (event.shiftKey) {
          // Shift + Tab (backwards)
          const prevIndex = currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1;
          focusable[prevIndex]?.focus();
          event.preventDefault();
        } else {
          // Tab (forwards)
          const nextIndex = currentIndex >= focusable.length - 1 ? 0 : currentIndex + 1;
          focusable[nextIndex]?.focus();
          event.preventDefault();
        }
      }
    });
  }

  setupScreenReaderSupport() {
    // Live regions for announcements
    this.createLiveRegions();
    
    // Enhanced ARIA labels
    this.enhanceARIALabels();
    
    // Skip links
    this.addSkipLinks();
  }

  createLiveRegions() {
    // Polite announcements
    const politeRegion = document.createElement('div');
    politeRegion.id = 'sr-polite';
    politeRegion.className = 'visually-hidden';
    politeRegion.setAttribute('aria-live', 'polite');
    politeRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(politeRegion);
    
    // Assertive announcements
    const assertiveRegion = document.createElement('div');
    assertiveRegion.id = 'sr-assertive';
    assertiveRegion.className = 'visually-hidden';
    assertiveRegion.setAttribute('aria-live', 'assertive');
    assertiveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(assertiveRegion);
  }

  enhanceARIALabels() {
    // Add comprehensive ARIA labels to interactive elements
    const interactiveElements = document.querySelectorAll('button, [role="button"], input, select');
    
    interactiveElements.forEach(element => {
      if (!element.getAttribute('aria-label') && !element.getAttribute('aria-labelledby')) {
        const label = this.generateAccessibleLabel(element);
        if (label) {
          element.setAttribute('aria-label', label);
        }
      }
    });
  }

  generateAccessibleLabel(element) {
    // Generate meaningful labels based on context
    const className = element.className;
    const textContent = element.textContent?.trim();
    
    if (className.includes('chapter-link')) {
      const chapterNum = element.getAttribute('data-chapter');
      return `Navigate to Chapter ${chapterNum}: ${textContent}`;
    }
    
    if (className.includes('toggle-btn')) {
      const feature = element.id.replace('-toggle', '');
      const state = element.getAttribute('aria-pressed') === 'true' ? 'enabled' : 'disabled';
      return `Toggle ${feature} - currently ${state}`;
    }
    
    return textContent;
  }

  addSkipLinks() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-interface';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    
    document.body.insertBefore(skipLink, document.body.firstChild);
  }

  setupFocusManagement() {
    // Track focus for restoration
    document.addEventListener('focusin', (event) => {
      this.focusHistory.push(event.target);
      if (this.focusHistory.length > 10) {
        this.focusHistory.shift();
      }
    });
    
    // Focus indicators
    document.addEventListener('focusin', (event) => {
      this.showFocusIndicator(event.target);
    });
    
    document.addEventListener('focusout', () => {
      this.hideFocusIndicator();
    });
  }

  showFocusIndicator(element) {
    // Create or update focus indicator
    let indicator = document.getElementById('focus-indicator');
    if (!indicator) {
      indicator = document.createElement('div');
      indicator.id = 'focus-indicator';
      indicator.className = 'focus-indicator';
      document.body.appendChild(indicator);
    }
    
    const rect = element.getBoundingClientRect();
    indicator.style.left = `${rect.left - 2}px`;
    indicator.style.top = `${rect.top - 2}px`;
    indicator.style.width = `${rect.width + 4}px`;
    indicator.style.height = `${rect.height + 4}px`;
    indicator.style.display = 'block';
  }

  hideFocusIndicator() {
    const indicator = document.getElementById('focus-indicator');
    if (indicator) {
      indicator.style.display = 'none';
    }
  }

  async loadAccessibilityAssets() {
    // Load AUSLAN video assets
    this.auslanAssets = new Map();
    
    // Load caption files
    this.captionAssets = new Map();
    
    // Load audio description tracks
    this.audioDescAssets = new Map();
    
    console.log('✓ Accessibility assets loaded');
  }

  // Feature Toggle Methods
  toggleAUSLAN() {
    this.features.auslan = !this.features.auslan;
    
    const toggle = document.getElementById('auslan-toggle');
    const auslanWindow = document.getElementById('auslan-window');
    
    if (toggle) {
      toggle.setAttribute('aria-pressed', this.features.auslan.toString());
    }
    
    if (auslanWindow) {
      auslanWindow.classList.toggle('hidden', !this.features.auslan);
    }
    
    if (this.features.auslan) {
      this.startAUSLANInterpretation();
      this.announceToScreenReader('AUSLAN interpretation enabled');
    } else {
      this.stopAUSLANInterpretation();
      this.announceToScreenReader('AUSLAN interpretation disabled');
    }
    
    this.dispatchAccessibilityEvent('auslan', this.features.auslan);
  }

  toggleCaptions() {
    this.features.captions = !this.features.captions;
    
    const toggle = document.getElementById('captions-toggle');
    const captionsDisplay = document.getElementById('captions-display');
    
    if (toggle) {
      toggle.setAttribute('aria-pressed', this.features.captions.toString());
    }
    
    if (captionsDisplay) {
      captionsDisplay.classList.toggle('hidden', !this.features.captions);
    }
    
    if (this.features.captions) {
      this.startCaptioning();
      this.announceToScreenReader('Captions enabled');
    } else {
      this.stopCaptioning();
      this.announceToScreenReader('Captions disabled');
    }
    
    this.dispatchAccessibilityEvent('captions', this.features.captions);
  }

  toggleAudioDescription() {
    this.features.audioDescription = !this.features.audioDescription;
    
    const toggle = document.getElementById('audio-description-toggle');
    const audioDesc = document.getElementById('audio-description');
    
    if (toggle) {
      toggle.setAttribute('aria-pressed', this.features.audioDescription.toString());
    }
    
    if (this.features.audioDescription) {
      this.startAudioDescription();
      this.announceToScreenReader('Audio description enabled');
    } else {
      this.stopAudioDescription();
      this.announceToScreenReader('Audio description disabled');
    }
    
    this.dispatchAccessibilityEvent('audioDescription', this.features.audioDescription);
  }

  toggleHighContrast() {
    this.features.highContrast = !this.features.highContrast;
    document.body.classList.toggle('high-contrast', this.features.highContrast);
    
    this.announceToScreenReader(`High contrast ${this.features.highContrast ? 'enabled' : 'disabled'}`);
  }

  toggleLargeText() {
    this.features.largeText = !this.features.largeText;
    document.body.classList.toggle('large-text', this.features.largeText);
    
    this.announceToScreenReader(`Large text ${this.features.largeText ? 'enabled' : 'disabled'}`);
  }

  // AUSLAN Implementation
  startAUSLANInterpretation() {
    // Load and play AUSLAN video for current content
    const auslanVideo = document.getElementById('auslan-video');
    if (auslanVideo) {
      // This would load the appropriate AUSLAN video based on current chapter
      // auslanVideo.src = this.getAUSLANVideoForChapter(currentChapter);
      auslanVideo.play().catch(console.error);
    }
  }

  stopAUSLANInterpretation() {
    const auslanVideo = document.getElementById('auslan-video');
    if (auslanVideo) {
      auslanVideo.pause();
    }
  }

  // Captions Implementation
  startCaptioning() {
    // Begin showing captions for current audio content
    document.addEventListener('audio:playing', this.handleAudioForCaptions.bind(this));
  }

  stopCaptioning() {
    document.removeEventListener('audio:playing', this.handleAudioForCaptions.bind(this));
    this.clearCaptions();
  }

  handleAudioForCaptions(event) {
    const { text, timestamp, duration } = event.detail;
    this.showCaption(text, duration);
  }

  showCaption(text, duration = 3000) {
    const captionDisplay = document.getElementById('captions-display');
    const captionText = document.getElementById('caption-text');
    
    if (captionDisplay && captionText) {
      captionText.textContent = text;
      captionDisplay.classList.remove('hidden');
      
      // Auto-hide after duration
      setTimeout(() => {
        this.clearCaptions();
      }, duration);
    }
  }

  clearCaptions() {
    const captionDisplay = document.getElementById('captions-display');
    if (captionDisplay) {
      captionDisplay.classList.add('hidden');
    }
  }

  // Audio Description Implementation
  startAudioDescription() {
    document.addEventListener('scene:changed', this.handleSceneForAudioDescription.bind(this));
  }

  stopAudioDescription() {
    document.removeEventListener('scene:changed', this.handleSceneForAudioDescription.bind(this));
    this.stopCurrentAudioDescription();
  }

  handleSceneForAudioDescription(event) {
    const { chapter } = event.detail;
    this.playAudioDescription(chapter.accessibility.audioDescription);
  }

  playAudioDescription(description) {
    // Use speech synthesis for audio description
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(description);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      speechSynthesis.speak(utterance);
    }
  }

  stopCurrentAudioDescription() {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  }

  // Screen Reader Support
  announceToScreenReader(message, priority = 'polite') {
    const regionId = priority === 'assertive' ? 'sr-assertive' : 'sr-polite';
    const region = document.getElementById(regionId);
    
    if (region) {
      region.textContent = message;
      
      // Clear after announcement
      setTimeout(() => {
        region.textContent = '';
      }, 1000);
    }
  }

  setupScreenReaderOptimizations() {
    // Optimize for screen readers
    document.body.classList.add('screen-reader-optimized');
    
    // Add more descriptive content
    this.addScreenReaderDescriptions();
    
    // Optimize focus order
    this.optimizeFocusOrder();
  }

  addScreenReaderDescriptions() {
    // Add detailed descriptions for complex UI elements
    const viewport = document.getElementById('viewport');
    if (viewport) {
      viewport.setAttribute('aria-label', 'Interactive story viewport - visual and audio content area');
    }
    
    const timeline = document.getElementById('emotional-timeline');
    if (timeline) {
      timeline.setAttribute('aria-label', 'Story progress and emotional journey timeline');
    }
  }

  optimizeFocusOrder() {
    // Ensure logical tab order
    const elements = document.querySelectorAll('[tabindex]');
    elements.forEach((element, index) => {
      if (element.getAttribute('tabindex') !== '-1') {
        element.setAttribute('tabindex', (index + 1).toString());
      }
    });
  }

  // Voice Control (Future Enhancement)
  async setupVoiceControl() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.speechRecognition = new SpeechRecognition();
      
      this.speechRecognition.continuous = true;
      this.speechRecognition.interimResults = false;
      this.speechRecognition.lang = this.currentLanguage;
      
      this.speechRecognition.onresult = (event) => {
        const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
        this.processVoiceCommand(command);
      };
      
      this.features.voiceControl = true;
      document.body.classList.add('voice-control-active');
    }
  }

  processVoiceCommand(command) {
    // Process voice commands
    if (command.includes('next chapter')) {
      document.dispatchEvent(new CustomEvent('navigation:next'));
    } else if (command.includes('previous chapter')) {
      document.dispatchEvent(new CustomEvent('navigation:previous'));
    } else if (command.includes('toggle captions')) {
      this.toggleCaptions();
    } else if (command.includes('toggle auslan')) {
      this.toggleAUSLAN();
    } else if (command.includes('help')) {
      this.showAccessibilityHelp();
    }
  }

  // Help and Documentation
  showAccessibilityHelp() {
    const helpContent = `
      Accessibility Features:
      
      Keyboard Shortcuts:
      - Alt + A: Toggle AUSLAN interpretation
      - Alt + C: Toggle captions
      - Alt + D: Toggle audio description
      - Alt + H: Toggle high contrast
      - Alt + L: Toggle large text
      - F1: Show this help
      - Tab: Navigate between elements
      - Enter/Space: Activate buttons
      - Escape: Close modals
      
      Voice Commands (if enabled):
      - "Next chapter" - Navigate forward
      - "Previous chapter" - Navigate backward
      - "Toggle captions" - Enable/disable captions
      - "Toggle AUSLAN" - Enable/disable sign language
      - "Help" - Show voice commands
    `;
    
    this.announceToScreenReader(helpContent, 'assertive');
    console.log('♿ Accessibility Help:', helpContent);
  }

  // Utility Methods
  dispatchAccessibilityEvent(feature, enabled) {
    document.dispatchEvent(new CustomEvent('accessibility:toggled', {
      detail: { feature, enabled }
    }));
  }

  applyPreferences(preferences) {
    Object.keys(preferences).forEach(feature => {
      if (this.features.hasOwnProperty(feature)) {
        this.features[feature] = preferences[feature];
        
        // Apply the preference
        switch (feature) {
          case 'auslan':
            if (preferences[feature]) this.toggleAUSLAN();
            break;
          case 'captions':
            if (preferences[feature]) this.toggleCaptions();
            break;
          case 'audioDescription':
            if (preferences[feature]) this.toggleAudioDescription();
            break;
          case 'highContrast':
            if (preferences[feature]) this.toggleHighContrast();
            break;
          case 'largeText':
            if (preferences[feature]) this.toggleLargeText();
            break;
        }
      }
    });
  }

  getPreferences() {
    return { ...this.features };
  }

  // Responsive Accessibility
  handleResize() {
    // Adjust accessibility features for different screen sizes
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
      // Optimize for mobile accessibility
      this.optimizeForMobile();
    } else {
      // Desktop optimizations
      this.optimizeForDesktop();
    }
  }

  optimizeForMobile() {
    // Larger touch targets
    document.body.classList.add('mobile-accessibility');
    
    // Adjust AUSLAN window size
    const auslanWindow = document.getElementById('auslan-window');
    if (auslanWindow) {
      auslanWindow.style.width = '120px';
      auslanWindow.style.height = '90px';
    }
  }

  optimizeForDesktop() {
    document.body.classList.remove('mobile-accessibility');
    
    // Reset AUSLAN window size
    const auslanWindow = document.getElementById('auslan-window');
    if (auslanWindow) {
      auslanWindow.style.width = '200px';
      auslanWindow.style.height = '150px';
    }
  }
}