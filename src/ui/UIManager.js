export class UIManager {
    constructor() {
        this.container = null;
        this.currentInterface = null;
        this.listeners = new Map();
        this.accessibilitySettings = {
            highContrast: false,
            reducedMotion: false,
            captions: true,
            audioDescription: false,
            auslan: false
        };
    }

    initialize() {
        this.container = document.getElementById('app');
        this.createBaseUI();
        this.setupEventListeners();
    }

    createBaseUI() {
        // Create main UI container
        const uiContainer = document.createElement('div');
        uiContainer.id = 'ui-container';
        uiContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 100;
        `;
        
        // Create viewport (handled by Three.js)
        const viewport = document.createElement('div');
        viewport.id = 'viewport';
        viewport.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: auto;
        `;
        
        // Create side navigation
        const sideNav = this.createSideNavigation();
        
        // Create bottom HUD
        const bottomHUD = this.createBottomHUD();
        
        // Create accessibility panel
        const accessibilityPanel = this.createAccessibilityPanel();
        
        uiContainer.appendChild(viewport);
        uiContainer.appendChild(sideNav);
        uiContainer.appendChild(bottomHUD);
        uiContainer.appendChild(accessibilityPanel);
        
        this.container.appendChild(uiContainer);
    }

    createSideNavigation() {
        const sideNav = document.createElement('div');
        sideNav.id = 'side-navigation';
        sideNav.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            width: 300px;
            background: rgba(0, 0, 0, 0.8);
            border-radius: 8px;
            padding: 20px;
            pointer-events: auto;
            display: none;
        `;
        
        sideNav.innerHTML = `
            <h3 style="margin-bottom: 15px; color: #fff;">Chapter Navigation</h3>
            <div id="chapter-list" style="margin-bottom: 20px;"></div>
            <div id="emotional-timeline" style="margin-bottom: 20px;">
                <h4 style="color: #fff; margin-bottom: 10px;">Emotional Timeline</h4>
                <div id="timeline-scrubber" style="width: 100%; height: 4px; background: #333; border-radius: 2px; position: relative; cursor: pointer;">
                    <div id="timeline-progress" style="width: 0%; height: 100%; background: #4CAF50; border-radius: 2px; transition: width 0.3s ease;"></div>
                </div>
            </div>
            <div id="navigation-controls">
                <button id="prev-chapter" style="margin-right: 10px; padding: 8px 16px; background: #333; color: white; border: none; border-radius: 4px; cursor: pointer;">Previous</button>
                <button id="next-chapter" style="padding: 8px 16px; background: #333; color: white; border: none; border-radius: 4px; cursor: pointer;">Next</button>
            </div>
        `;
        
        return sideNav;
    }

    createBottomHUD() {
        const bottomHUD = document.createElement('div');
        bottomHUD.id = 'bottom-hud';
        bottomHUD.style.cssText = `
            position: absolute;
            bottom: 20px;
            left: 20px;
            right: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            pointer-events: auto;
        `;
        
        bottomHUD.innerHTML = `
            <div id="breathing-indicator" style="display: flex; align-items: center; background: rgba(0, 0, 0, 0.8); padding: 10px 15px; border-radius: 20px;">
                <div id="breath-circle" style="width: 20px; height: 20px; border: 2px solid #4CAF50; border-radius: 50%; margin-right: 10px; animation: breathe 4s ease-in-out infinite;"></div>
                <span id="breath-text" style="color: #fff; font-size: 14px;">Breathe with the story</span>
            </div>
            <div id="accessibility-toggles" style="display: flex; gap: 10px;">
                <button id="toggle-captions" class="accessibility-btn" data-feature="captions" style="padding: 8px 12px; background: rgba(0, 0, 0, 0.8); color: white; border: 1px solid #333; border-radius: 4px; cursor: pointer;">CC</button>
                <button id="toggle-audio-desc" class="accessibility-btn" data-feature="audioDescription" style="padding: 8px 12px; background: rgba(0, 0, 0, 0.8); color: white; border: 1px solid #333; border-radius: 4px; cursor: pointer;">AD</button>
                <button id="toggle-auslan" class="accessibility-btn" data-feature="auslan" style="padding: 8px 12px; background: rgba(0, 0, 0, 0.8); color: white; border: 1px solid #333; border-radius: 4px; cursor: pointer;">AUSLAN</button>
            </div>
        `;
        
        return bottomHUD;
    }

    createAccessibilityPanel() {
        const panel = document.createElement('div');
        panel.id = 'accessibility-panel';
        panel.style.cssText = `
            position: absolute;
            top: 20px;
            left: 20px;
            background: rgba(0, 0, 0, 0.9);
            border-radius: 8px;
            padding: 20px;
            pointer-events: auto;
            display: none;
            min-width: 300px;
        `;
        
        panel.innerHTML = `
            <h3 style="color: #fff; margin-bottom: 15px;">Accessibility Settings</h3>
            <div style="margin-bottom: 15px;">
                <label style="color: #fff; display: flex; align-items: center; cursor: pointer;">
                    <input type="checkbox" id="high-contrast" style="margin-right: 10px;">
                    High Contrast Mode
                </label>
            </div>
            <div style="margin-bottom: 15px;">
                <label style="color: #fff; display: flex; align-items: center; cursor: pointer;">
                    <input type="checkbox" id="reduced-motion" style="margin-right: 10px;">
                    Reduced Motion
                </label>
            </div>
            <div style="margin-bottom: 15px;">
                <label style="color: #fff; display: flex; align-items: center; cursor: pointer;">
                    <input type="checkbox" id="captions" checked style="margin-right: 10px;">
                    Captions
                </label>
            </div>
            <div style="margin-bottom: 15px;">
                <label style="color: #fff; display: flex; align-items: center; cursor: pointer;">
                    <input type="checkbox" id="audio-description" style="margin-right: 10px;">
                    Audio Description
                </label>
            </div>
            <div style="margin-bottom: 15px;">
                <label style="color: #fff; display: flex; align-items: center; cursor: pointer;">
                    <input type="checkbox" id="auslan" style="margin-right: 10px;">
                    AUSLAN Sign Language
                </label>
            </div>
            <button id="close-accessibility" style="padding: 8px 16px; background: #333; color: white; border: none; border-radius: 4px; cursor: pointer;">Close</button>
        `;
        
        return panel;
    }

    showModeSelection() {
        const modeSelection = document.createElement('div');
        modeSelection.id = 'mode-selection';
        modeSelection.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            padding: 40px;
            border-radius: 12px;
            text-align: center;
            z-index: 1000;
            pointer-events: auto;
        `;
        
        modeSelection.innerHTML = `
            <h2 style="color: #fff; margin-bottom: 30px; font-size: 2rem;">Choose Your Experience</h2>
            <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                <div class="mode-option" data-mode="empathy" style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 8px; cursor: pointer; transition: background 0.3s ease; min-width: 200px;">
                    <h3 style="color: #fff; margin-bottom: 10px;">Empathy Mode</h3>
                    <p style="color: #ccc; font-size: 14px;">Guided experience with emotional feedback narration</p>
                </div>
                <div class="mode-option" data-mode="observer" style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 8px; cursor: pointer; transition: background 0.3s ease; min-width: 200px;">
                    <h3 style="color: #fff; margin-bottom: 10px;">Observer Mode</h3>
                    <p style="color: #ccc; font-size: 14px;">Cinematic flow with automatic progression</p>
                </div>
                <div class="mode-option" data-mode="creator" style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 8px; cursor: pointer; transition: background 0.3s ease; min-width: 200px;">
                    <h3 style="color: #fff; margin-bottom: 10px;">Creator Mode</h3>
                    <p style="color: #ccc; font-size: 14px;">Non-linear assembly with editable overlays</p>
                </div>
            </div>
        `;
        
        this.container.appendChild(modeSelection);
        this.currentInterface = modeSelection;
        
        // Add hover effects
        modeSelection.querySelectorAll('.mode-option').forEach(option => {
            option.addEventListener('mouseenter', () => {
                option.style.background = 'rgba(255, 255, 255, 0.2)';
            });
            option.addEventListener('mouseleave', () => {
                option.style.background = 'rgba(255, 255, 255, 0.1)';
            });
            option.addEventListener('click', () => {
                const mode = option.dataset.mode;
                this.emit('modeSelected', mode);
                this.hideModeSelection();
            });
        });
    }

    hideModeSelection() {
        if (this.currentInterface) {
            this.currentInterface.remove();
            this.currentInterface = null;
        }
    }

    showEmpathyInterface() {
        this.showSideNavigation();
        this.updateInterfaceForMode('empathy');
    }

    showObserverInterface() {
        this.hideSideNavigation();
        this.updateInterfaceForMode('observer');
    }

    showCreatorInterface() {
        this.showSideNavigation();
        this.updateInterfaceForMode('creator');
    }

    updateInterfaceForMode(mode) {
        // Update UI elements based on selected mode
        const breathingIndicator = document.getElementById('breath-text');
        if (breathingIndicator) {
            switch (mode) {
                case 'empathy':
                    breathingIndicator.textContent = 'Breathe with empathy';
                    break;
                case 'observer':
                    breathingIndicator.textContent = 'Breathe and observe';
                    break;
                case 'creator':
                    breathingIndicator.textContent = 'Breathe and create';
                    break;
            }
        }
    }

    showSideNavigation() {
        const sideNav = document.getElementById('side-navigation');
        if (sideNav) {
            sideNav.style.display = 'block';
        }
    }

    hideSideNavigation() {
        const sideNav = document.getElementById('side-navigation');
        if (sideNav) {
            sideNav.style.display = 'none';
        }
    }

    updateChapterDisplay(chapterData) {
        const chapterList = document.getElementById('chapter-list');
        if (chapterList) {
            chapterList.innerHTML = `
                <div style="color: #fff; margin-bottom: 10px;">
                    <strong>${chapterData.title}</strong>
                </div>
                <div style="color: #ccc; font-size: 14px;">
                    ${chapterData.description || 'Chapter content'}
                </div>
            `;
        }
        
        // Update timeline progress
        const timelineProgress = document.getElementById('timeline-progress');
        if (timelineProgress) {
            const progress = (chapterData.id / 20) * 100;
            timelineProgress.style.width = `${progress}%`;
        }
    }

    updateBreathingIndicator(breathingData) {
        const breathCircle = document.getElementById('breath-circle');
        if (breathCircle) {
            const { rhythm, intensity, phase } = breathingData;
            
            // Update animation duration based on rhythm
            const duration = 60 / rhythm; // Convert BPM to seconds per cycle
            breathCircle.style.animationDuration = `${duration}s`;
            
            // Update opacity based on intensity
            breathCircle.style.opacity = 0.5 + (intensity * 0.5);
            
            // Update color based on phase
            if (phase === 'inhale') {
                breathCircle.style.borderColor = '#4CAF50';
            } else if (phase === 'exhale') {
                breathCircle.style.borderColor = '#FF9800';
            }
        }
    }

    showEndingVariants(memoir) {
        const endingVariants = document.createElement('div');
        endingVariants.id = 'ending-variants';
        endingVariants.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            padding: 40px;
            border-radius: 12px;
            text-align: center;
            z-index: 1000;
            pointer-events: auto;
        `;
        
        endingVariants.innerHTML = `
            <h2 style="color: #fff; margin-bottom: 30px;">Choose Your Ending</h2>
            <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                <div class="ending-option" data-ending="silent" style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 8px; cursor: pointer; transition: background 0.3s ease; min-width: 200px;">
                    <h3 style="color: #fff; margin-bottom: 10px;">Silent Resolution</h3>
                    <p style="color: #ccc; font-size: 14px;">Jax narrates one final line</p>
                </div>
                <div class="ending-option" data-ending="shared" style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 8px; cursor: pointer; transition: background 0.3s ease; min-width: 200px;">
                    <h3 style="color: #fff; margin-bottom: 10px;">Shared Breath</h3>
                    <p style="color: #ccc; font-size: 14px;">Your voice merges into the soundtrack</p>
                </div>
            </div>
            <div style="margin-top: 30px;">
                <button id="export-memoir" style="padding: 12px 24px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer; margin-right: 10px;">Export Memoir</button>
                <button id="restart-experience" style="padding: 12px 24px; background: #333; color: white; border: none; border-radius: 6px; cursor: pointer;">Restart</button>
            </div>
        `;
        
        this.container.appendChild(endingVariants);
        this.currentInterface = endingVariants;
        
        // Add event listeners
        endingVariants.querySelectorAll('.ending-option').forEach(option => {
            option.addEventListener('click', () => {
                const ending = option.dataset.ending;
                this.emit('endingSelected', ending);
            });
        });
        
        document.getElementById('export-memoir').addEventListener('click', () => {
            this.emit('exportMemoir', memoir);
        });
        
        document.getElementById('restart-experience').addEventListener('click', () => {
            this.emit('restartExperience');
        });
    }

    updateAccessibility(prefs) {
        this.accessibilitySettings = { ...this.accessibilitySettings, ...prefs };
        
        // Update UI based on accessibility settings
        if (prefs.highContrast) {
            document.body.style.filter = 'contrast(1.5)';
        } else {
            document.body.style.filter = 'none';
        }
        
        if (prefs.reducedMotion) {
            document.body.style.animation = 'none';
        }
        
        // Update accessibility button states
        Object.keys(prefs).forEach(feature => {
            const button = document.querySelector(`[data-feature="${feature}"]`);
            if (button) {
                button.style.background = prefs[feature] ? '#4CAF50' : 'rgba(0, 0, 0, 0.8)';
            }
        });
    }

    setupEventListeners() {
        // Navigation controls
        document.addEventListener('click', (event) => {
            if (event.target.id === 'prev-chapter') {
                this.emit('chapterSelected', 'previous');
            } else if (event.target.id === 'next-chapter') {
                this.emit('chapterSelected', 'next');
            }
        });
        
        // Accessibility toggles
        document.addEventListener('click', (event) => {
            if (event.target.classList.contains('accessibility-btn')) {
                const feature = event.target.dataset.feature;
                this.toggleAccessibilityFeature(feature);
            }
        });
        
        // Accessibility panel
        document.addEventListener('click', (event) => {
            if (event.target.id === 'close-accessibility') {
                this.hideAccessibilityPanel();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                this.hideAccessibilityPanel();
            } else if (event.key === 'a' || event.key === 'A') {
                this.toggleAccessibilityPanel();
            }
        });
    }

    toggleAccessibilityFeature(feature) {
        this.accessibilitySettings[feature] = !this.accessibilitySettings[feature];
        this.emit('preferenceChanged', { [feature]: this.accessibilitySettings[feature] });
    }

    toggleAccessibilityPanel() {
        const panel = document.getElementById('accessibility-panel');
        if (panel) {
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        }
    }

    hideAccessibilityPanel() {
        const panel = document.getElementById('accessibility-panel');
        if (panel) {
            panel.style.display = 'none';
        }
    }

    // Event system
    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    emit(event, data) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).forEach(callback => {
                callback(data);
            });
        }
    }

    destroy() {
        // Cleanup event listeners
        this.listeners.clear();
        
        // Remove UI elements
        if (this.currentInterface) {
            this.currentInterface.remove();
        }
    }
}