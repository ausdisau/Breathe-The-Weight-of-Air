export class UI {
    constructor() {
        this.app = null;
        this.container = null;
        this.currentMode = 'empathy';
        this.currentChapter = null;
        this.isVisible = true;
        this.components = {};
    }
    
    async init(app) {
        this.app = app;
        this.container = document.getElementById('app');
        
        // Create UI components
        this.createMainInterface();
        this.createSideNavigation();
        this.createBottomHUD();
        this.createAccessibilityPanel();
        
        // Set up event listeners
        this.setupEventListeners();
        
        console.log('UI initialized');
    }
    
    createMainInterface() {
        // Main viewport container
        const viewport = document.createElement('div');
        viewport.id = 'viewport';
        viewport.className = 'viewport';
        
        // Central scene display
        const sceneDisplay = document.createElement('div');
        sceneDisplay.id = 'scene-display';
        sceneDisplay.className = 'scene-display';
        
        // Breathing indicator overlay
        const breathingIndicator = document.createElement('div');
        breathingIndicator.id = 'breathing-indicator';
        breathingIndicator.className = 'breathing-indicator';
        breathingIndicator.innerHTML = `
            <div class="breathing-circle"></div>
            <div class="breathing-text">Breathe with us...</div>
        `;
        
        viewport.appendChild(sceneDisplay);
        viewport.appendChild(breathingIndicator);
        this.container.appendChild(viewport);
        
        this.components.viewport = viewport;
        this.components.sceneDisplay = sceneDisplay;
        this.components.breathingIndicator = breathingIndicator;
    }
    
    createSideNavigation() {
        // Side navigation panel
        const sideNav = document.createElement('div');
        sideNav.id = 'side-navigation';
        sideNav.className = 'side-navigation';
        
        // Chapter selector
        const chapterSelector = document.createElement('div');
        chapterSelector.id = 'chapter-selector';
        chapterSelector.className = 'chapter-selector';
        chapterSelector.innerHTML = `
            <h3>Chapters</h3>
            <div class="chapter-list"></div>
        `;
        
        // Emotional timeline scrub bar
        const timelineScrubber = document.createElement('div');
        timelineScrubber.id = 'timeline-scrubber';
        timelineScrubber.className = 'timeline-scrubber';
        timelineScrubber.innerHTML = `
            <h3>Emotional Timeline</h3>
            <div class="timeline-track">
                <div class="timeline-progress"></div>
                <div class="timeline-handle"></div>
            </div>
            <div class="timeline-labels">
                <span>Formation</span>
                <span>Descent</span>
                <span>Reconstruction</span>
                <span>Integration</span>
            </div>
        `;
        
        sideNav.appendChild(chapterSelector);
        sideNav.appendChild(timelineScrubber);
        this.container.appendChild(sideNav);
        
        this.components.sideNav = sideNav;
        this.components.chapterSelector = chapterSelector;
        this.components.timelineScrubber = timelineScrubber;
        
        // Populate chapter list
        this.populateChapterList();
    }
    
    createBottomHUD() {
        // Bottom HUD
        const bottomHUD = document.createElement('div');
        bottomHUD.id = 'bottom-hud';
        bottomHUD.className = 'bottom-hud';
        
        // Mode indicator
        const modeIndicator = document.createElement('div');
        modeIndicator.id = 'mode-indicator';
        modeIndicator.className = 'mode-indicator';
        modeIndicator.innerHTML = `
            <span class="mode-text">Empathy Mode</span>
            <div class="mode-icon"></div>
        `;
        
        // Accessibility toggles
        const accessibilityToggles = document.createElement('div');
        accessibilityToggles.id = 'accessibility-toggles';
        accessibilityToggles.className = 'accessibility-toggles';
        accessibilityToggles.innerHTML = `
            <button class="toggle-btn" data-feature="auslan">AUSLAN</button>
            <button class="toggle-btn" data-feature="captions">Captions</button>
            <button class="toggle-btn" data-feature="audio-description">Audio Desc</button>
            <button class="toggle-btn" data-feature="high-contrast">High Contrast</button>
        `;
        
        // Progress indicator
        const progressIndicator = document.createElement('div');
        progressIndicator.id = 'progress-indicator';
        progressIndicator.className = 'progress-indicator';
        progressIndicator.innerHTML = `
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
            <span class="progress-text">Chapter 1 of 20</span>
        `;
        
        bottomHUD.appendChild(modeIndicator);
        bottomHUD.appendChild(accessibilityToggles);
        bottomHUD.appendChild(progressIndicator);
        this.container.appendChild(bottomHUD);
        
        this.components.bottomHUD = bottomHUD;
        this.components.modeIndicator = modeIndicator;
        this.components.accessibilityToggles = accessibilityToggles;
        this.components.progressIndicator = progressIndicator;
    }
    
    createAccessibilityPanel() {
        // Accessibility settings panel
        const accessibilityPanel = document.createElement('div');
        accessibilityPanel.id = 'accessibility-panel';
        accessibilityPanel.className = 'accessibility-panel hidden';
        
        accessibilityPanel.innerHTML = `
            <div class="panel-header">
                <h3>Accessibility Settings</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="panel-content">
                <div class="setting-group">
                    <h4>Visual</h4>
                    <label>
                        <input type="checkbox" data-setting="high-contrast">
                        High Contrast Mode
                    </label>
                    <label>
                        <input type="checkbox" data-setting="large-text">
                        Large Text
                    </label>
                    <label>
                        <input type="checkbox" data-setting="reduced-motion">
                        Reduced Motion
                    </label>
                </div>
                <div class="setting-group">
                    <h4>Audio</h4>
                    <label>
                        <input type="checkbox" data-setting="captions">
                        Closed Captions
                    </label>
                    <label>
                        <input type="checkbox" data-setting="audio-description">
                        Audio Description
                    </label>
                    <label>
                        <input type="checkbox" data-setting="auslan">
                        AUSLAN Sign Language
                    </label>
                </div>
                <div class="setting-group">
                    <h4>Interaction</h4>
                    <label>
                        <input type="checkbox" data-setting="keyboard-navigation">
                        Keyboard Navigation
                    </label>
                    <label>
                        <input type="checkbox" data-setting="voice-control">
                        Voice Control
                    </label>
                </div>
            </div>
        `;
        
        this.container.appendChild(accessibilityPanel);
        this.components.accessibilityPanel = accessibilityPanel;
    }
    
    populateChapterList() {
        const chapterList = this.components.chapterSelector.querySelector('.chapter-list');
        
        // Group chapters by cluster
        const clusters = [
            { id: 1, name: 'Formation & Collapse', chapters: [1, 2, 3, 4, 5] },
            { id: 2, name: 'Descent & Reflection', chapters: [6, 7, 8, 9, 10] },
            { id: 3, name: 'Reconstruction & Conflict', chapters: [11, 12, 13, 14, 15] },
            { id: 4, name: 'Integration & Legacy', chapters: [16, 17, 18, 19, 20] }
        ];
        
        clusters.forEach(cluster => {
            const clusterElement = document.createElement('div');
            clusterElement.className = 'chapter-cluster';
            clusterElement.innerHTML = `
                <h4>${cluster.name}</h4>
                <div class="cluster-chapters"></div>
            `;
            
            const clusterChapters = clusterElement.querySelector('.cluster-chapters');
            
            cluster.chapters.forEach(chapterId => {
                const chapterElement = document.createElement('div');
                chapterElement.className = 'chapter-item';
                chapterElement.dataset.chapterId = chapterId;
                chapterElement.innerHTML = `
                    <span class="chapter-number">${chapterId}</span>
                    <span class="chapter-title">Chapter ${chapterId}</span>
                `;
                
                chapterElement.addEventListener('click', () => {
                    this.selectChapter(chapterId);
                });
                
                clusterChapters.appendChild(chapterElement);
            });
            
            chapterList.appendChild(clusterElement);
        });
    }
    
    setupEventListeners() {
        // Mode switching
        this.components.modeIndicator.addEventListener('click', () => {
            this.toggleMode();
        });
        
        // Accessibility toggles
        this.components.accessibilityToggles.addEventListener('click', (e) => {
            if (e.target.classList.contains('toggle-btn')) {
                const feature = e.target.dataset.feature;
                this.toggleAccessibility(feature);
            }
        });
        
        // Accessibility panel
        const closeBtn = this.components.accessibilityPanel.querySelector('.close-btn');
        closeBtn.addEventListener('click', () => {
            this.hideAccessibilityPanel();
        });
        
        // Settings checkboxes
        this.components.accessibilityPanel.addEventListener('change', (e) => {
            if (e.target.type === 'checkbox') {
                const setting = e.target.dataset.setting;
                const enabled = e.target.checked;
                this.updateAccessibilitySetting(setting, enabled);
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardNavigation(e);
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    // Chapter navigation
    selectChapter(chapterId) {
        if (this.app) {
            this.app.goToChapter(chapterId);
        }
        
        // Update UI
        this.updateChapterSelection(chapterId);
        this.updateProgressIndicator(chapterId);
    }
    
    updateChapterSelection(chapterId) {
        // Remove previous selection
        document.querySelectorAll('.chapter-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        // Add selection to current chapter
        const selectedItem = document.querySelector(`[data-chapter-id="${chapterId}"]`);
        if (selectedItem) {
            selectedItem.classList.add('selected');
        }
        
        this.currentChapter = chapterId;
    }
    
    updateProgressIndicator(chapterId) {
        const progressText = this.components.progressIndicator.querySelector('.progress-text');
        const progressFill = this.components.progressIndicator.querySelector('.progress-fill');
        
        progressText.textContent = `Chapter ${chapterId} of 20`;
        progressFill.style.width = `${(chapterId / 20) * 100}%`;
    }
    
    // Mode management
    toggleMode() {
        const modes = ['empathy', 'observer', 'creator'];
        const currentIndex = modes.indexOf(this.currentMode);
        const nextMode = modes[(currentIndex + 1) % modes.length];
        
        this.setMode(nextMode);
    }
    
    setMode(mode) {
        this.currentMode = mode;
        
        if (this.app) {
            this.app.setMode(mode);
        }
        
        this.updateModeIndicator(mode);
    }
    
    updateModeIndicator(mode) {
        const modeText = this.components.modeIndicator.querySelector('.mode-text');
        const modeIcon = this.components.modeIndicator.querySelector('.mode-icon');
        
        const modeNames = {
            empathy: 'Empathy Mode',
            observer: 'Observer Mode',
            creator: 'Creator Mode'
        };
        
        modeText.textContent = modeNames[mode];
        modeIcon.className = `mode-icon ${mode}`;
    }
    
    // Accessibility management
    toggleAccessibility(feature) {
        if (this.app) {
            this.app.toggleAccessibility(feature);
        }
        
        // Update UI
        const toggleBtn = document.querySelector(`[data-feature="${feature}"]`);
        if (toggleBtn) {
            toggleBtn.classList.toggle('active');
        }
    }
    
    updateAccessibilitySettings(preferences) {
        // Update UI based on accessibility preferences
        Object.keys(preferences).forEach(feature => {
            const enabled = preferences[feature];
            const toggleBtn = document.querySelector(`[data-feature="${feature}"]`);
            const checkbox = document.querySelector(`[data-setting="${feature}"]`);
            
            if (toggleBtn) {
                toggleBtn.classList.toggle('active', enabled);
            }
            
            if (checkbox) {
                checkbox.checked = enabled;
            }
        });
    }
    
    updateAccessibilitySetting(setting, enabled) {
        if (this.app && this.app.systems.accessibilityManager) {
            this.app.systems.accessibilityManager.updateSetting(setting, enabled);
        }
    }
    
    showAccessibilityPanel() {
        this.components.accessibilityPanel.classList.remove('hidden');
    }
    
    hideAccessibilityPanel() {
        this.components.accessibilityPanel.classList.add('hidden');
    }
    
    // Breathing indicator
    updateBreathingIndicator(breathingData) {
        const breathingCircle = this.components.breathingIndicator.querySelector('.breathing-circle');
        const breathingText = this.components.breathingIndicator.querySelector('.breathing-text');
        
        if (breathingData) {
            const { rhythm, intensity, pattern } = breathingData;
            
            // Update circle animation
            breathingCircle.style.transform = `scale(${1 + intensity * 0.5})`;
            breathingCircle.style.opacity = 0.5 + rhythm * 0.5;
            
            // Update text
            const patternTexts = {
                normal: 'Breathe with us...',
                shallow: 'Breathe deeper...',
                deep: 'Feel the rhythm...',
                holding: 'Let it go...',
                hyperventilating: 'Slow down...'
            };
            
            breathingText.textContent = patternTexts[pattern] || 'Breathe with us...';
        }
    }
    
    // Keyboard navigation
    handleKeyboardNavigation(e) {
        switch (e.key) {
            case 'Escape':
                this.hideAccessibilityPanel();
                break;
            case 'Tab':
                // Handle tab navigation
                e.preventDefault();
                this.focusNextElement();
                break;
            case 'Enter':
            case ' ':
                if (document.activeElement.classList.contains('chapter-item')) {
                    const chapterId = parseInt(document.activeElement.dataset.chapterId);
                    this.selectChapter(chapterId);
                }
                break;
            case 'ArrowUp':
            case 'ArrowDown':
                this.navigateChapters(e.key === 'ArrowDown' ? 1 : -1);
                break;
        }
    }
    
    focusNextElement() {
        const focusableElements = this.container.querySelectorAll(
            'button, [tabindex]:not([tabindex="-1"]), input, select, textarea'
        );
        
        const currentIndex = Array.from(focusableElements).indexOf(document.activeElement);
        const nextIndex = (currentIndex + 1) % focusableElements.length;
        
        focusableElements[nextIndex].focus();
    }
    
    navigateChapters(direction) {
        const chapterItems = Array.from(document.querySelectorAll('.chapter-item'));
        const currentIndex = chapterItems.findIndex(item => item.classList.contains('selected'));
        
        if (currentIndex !== -1) {
            const nextIndex = (currentIndex + direction + chapterItems.length) % chapterItems.length;
            const nextChapterId = parseInt(chapterItems[nextIndex].dataset.chapterId);
            this.selectChapter(nextChapterId);
        }
    }
    
    // Window resize
    handleResize() {
        // Update UI layout for new window size
        const viewport = this.components.viewport;
        const sideNav = this.components.sideNav;
        
        if (window.innerWidth < 768) {
            // Mobile layout
            sideNav.classList.add('mobile-hidden');
        } else {
            // Desktop layout
            sideNav.classList.remove('mobile-hidden');
        }
    }
    
    // Update methods
    update(deltaTime) {
        // Update UI animations and states
        this.updateBreathingIndicator(this.getCurrentBreathingData());
    }
    
    getCurrentBreathingData() {
        if (this.app && this.app.systems.breathingSystem) {
            return this.app.systems.breathingSystem.getBreathingData();
        }
        return null;
    }
    
    // Public API
    show() {
        this.isVisible = true;
        this.container.style.opacity = '1';
    }
    
    hide() {
        this.isVisible = false;
        this.container.style.opacity = '0.5';
    }
    
    updateChapterInfo(chapterId) {
        this.updateChapterSelection(chapterId);
        this.updateProgressIndicator(chapterId);
    }
    
    updateMode(mode) {
        this.setMode(mode);
    }
    
    destroy() {
        // Cleanup event listeners and DOM elements
        this.container.innerHTML = '';
    }
}