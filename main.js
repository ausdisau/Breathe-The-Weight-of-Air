// Main Application Logic
class BreathePrototype {
    constructor() {
        this.currentChapter = 1;
        this.currentMode = null;
        this.breathPrint = this.loadBreathPrint();
        this.emotionScore = 0;
        this.interactionData = {
            startTime: Date.now(),
            interactions: 0,
            dwellTimes: {},
            cursorMovements: 0
        };
        this.sceneStartTime = null;
        
        this.init();
    }

    init() {
        // Initialize UI elements
        this.elements = {
            calibrationOverlay: document.getElementById('calibration-overlay'),
            mainInterface: document.getElementById('main-interface'),
            modeSelection: document.getElementById('mode-selection'),
            calibrationInstruction: document.getElementById('calibration-instruction'),
            breathingCircle: document.getElementById('breathing-circle'),
            chapterList: document.getElementById('chapter-list'),
            sceneContainer: document.getElementById('scene-container'),
            sceneTitle: document.getElementById('scene-title'),
            sceneText: document.getElementById('scene-text'),
            sceneMedia: document.getElementById('scene-media'),
            sceneBackground: document.getElementById('scene-background'),
            sceneContent: document.getElementById('scene-content'),
            branchOptions: document.getElementById('branch-options'),
            perspectiveIcons: document.getElementById('perspective-icons'),
            empathyFill: document.getElementById('empathy-fill'),
            empathyValue: document.getElementById('empathy-value'),
            currentChapterDisplay: document.getElementById('current-chapter'),
            sceneTimer: document.getElementById('scene-timer'),
            navToggle: document.getElementById('nav-toggle'),
            sideNav: document.getElementById('side-nav'),
            timelineScrubber: document.getElementById('timeline-scrubber'),
            emotionTimeline: document.getElementById('emotion-timeline')
        };

        // Start calibration sequence
        this.startCalibration();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize emotion timeline visualization
        this.initEmotionTimeline();
        
        // Start interaction tracking
        this.startInteractionTracking();
    }

    // ===== CALIBRATION =====
    startCalibration() {
        let cyclesCompleted = 0;
        const totalCycles = CONFIG.timing.breathingCycles;
        const cycleDuration = CONFIG.timing.breathingCycleDuration;
        
        const breathCycle = () => {
            const instruction = this.elements.calibrationInstruction;
            
            // Breathe in phase
            instruction.textContent = "Follow the circle. Breathe in...";
            
            setTimeout(() => {
                // Breathe out phase
                instruction.textContent = "Breathe out...";
            }, cycleDuration / 2);
            
            cyclesCompleted++;
            
            if (cyclesCompleted >= totalCycles) {
                setTimeout(() => {
                    this.showModeSelection();
                }, cycleDuration);
            } else {
                setTimeout(breathCycle, cycleDuration);
            }
        };
        
        breathCycle();
    }

    showModeSelection() {
        this.elements.breathingCircle.style.display = 'none';
        this.elements.calibrationInstruction.style.display = 'none';
        this.elements.modeSelection.style.display = 'block';
    }

    selectMode(mode) {
        this.currentMode = mode;
        this.breathPrint.profile.selectedMode = mode;
        this.saveBreathPrint();
        
        // Fade out calibration, fade in main interface
        this.elements.calibrationOverlay.classList.remove('active');
        setTimeout(() => {
            this.elements.mainInterface.classList.add('active');
            this.loadChapter(1);
            this.renderChapterList();
        }, CONFIG.timing.sceneTransitionDuration);
    }

    // ===== CHAPTER NAVIGATION =====
    renderChapterList() {
        const chapterList = this.elements.chapterList;
        chapterList.innerHTML = '';
        
        SCENES_DATA.chapters.forEach(chapter => {
            const item = document.createElement('div');
            item.className = 'chapter-item';
            
            // Check if chapter is unlocked
            const isUnlocked = this.isChapterUnlocked(chapter.id);
            const isCurrent = chapter.id === this.currentChapter;
            
            if (!isUnlocked) item.classList.add('locked');
            if (isCurrent) item.classList.add('active');
            
            item.innerHTML = `
                <div class="chapter-number">Chapter ${chapter.id}</div>
                <div class="chapter-title">${chapter.title}</div>
                <div class="chapter-emotion">${chapter.emotion}</div>
            `;
            
            if (isUnlocked) {
                item.addEventListener('click', () => this.loadChapter(chapter.id));
            }
            
            chapterList.appendChild(item);
        });
    }

    isChapterUnlocked(chapterId) {
        if (CONFIG.developer.unlockAllChapters) return true;
        if (chapterId === 1) return true;
        
        // Progressive unlock: previous chapter must be completed
        if (CONFIG.branching.unlockProgressive) {
            return this.breathPrint.profile.completedChapters.includes(chapterId - 1);
        }
        
        return true;
    }

    loadChapter(chapterId) {
        const chapter = SCENES_DATA.chapters.find(c => c.id === chapterId);
        if (!chapter || !this.isChapterUnlocked(chapterId)) return;
        
        this.currentChapter = chapterId;
        this.sceneStartTime = Date.now();
        this.breathPrint.profile.currentChapter = chapterId;
        
        // Update UI
        this.elements.currentChapterDisplay.textContent = `Chapter ${chapterId}: ${chapter.title}`;
        this.renderChapterList();
        
        // Apply emotional theme
        this.applyEmotionalTheme(chapter.emotion);
        
        // Fade out current content
        this.elements.sceneContent.classList.remove('active');
        
        setTimeout(() => {
            // Update scene content
            this.elements.sceneTitle.textContent = chapter.title;
            this.elements.sceneText.textContent = chapter.content;
            this.elements.sceneMedia.innerHTML = `<em>${chapter.description}</em>`;
            
            // Handle branches
            this.renderBranches(chapter.branches);
            
            // Handle perspective switching (for multi-POV scenes)
            this.renderPerspectives(chapter);
            
            // Fade in new content
            this.elements.sceneContent.classList.add('active');
            
            // Start scene timer
            this.startSceneTimer();
            
            // Auto-progress in observer mode
            if (this.currentMode === 'observer' && chapter.branches.length === 0) {
                setTimeout(() => {
                    if (chapterId < SCENES_DATA.chapters.length) {
                        this.completeChapter(chapterId);
                        this.loadChapter(chapterId + 1);
                    }
                }, CONFIG.timing.autoProgressDelay);
            }
        }, CONFIG.timing.sceneTransitionDuration);
    }

    applyEmotionalTheme(emotion) {
        const color = SCENES_DATA.emotionColors[emotion];
        if (color) {
            document.documentElement.style.setProperty('--accent-color', color);
            this.elements.sceneBackground.style.background = 
                `radial-gradient(circle at center, ${color}22 0%, var(--primary-bg) 100%)`;
        }
    }

    renderBranches(branches) {
        const branchContainer = this.elements.branchOptions;
        branchContainer.innerHTML = '';
        
        if (branches.length === 0) {
            branchContainer.classList.remove('active');
            return;
        }
        
        branches.forEach(branch => {
            const btn = document.createElement('button');
            btn.className = 'branch-btn';
            btn.textContent = branch.label;
            btn.addEventListener('click', () => this.selectBranch(branch));
            branchContainer.appendChild(btn);
        });
        
        branchContainer.classList.add('active');
    }

    selectBranch(branch) {
        // Record branch choice
        this.breathPrint.branchingChoices.decisions.push({
            chapterId: this.currentChapter,
            branchId: branch.id,
            timestamp: Date.now()
        });
        
        // Update emotion score based on choice
        this.updateEmotionScore(10);
        
        // Complete current chapter and load target
        this.completeChapter(this.currentChapter);
        this.loadChapter(branch.target);
    }

    renderPerspectives(chapter) {
        const perspectiveContainer = this.elements.perspectiveIcons;
        perspectiveContainer.innerHTML = '';
        
        // Only show for multi-POV scenes
        if (chapter.pov !== 'Multi' && !chapter.branches.some(b => b.pov)) {
            return;
        }
        
        // Create perspective icons for available POVs
        const povs = ['Jax', 'Mia', 'Leila', 'Renee'];
        povs.forEach(pov => {
            const icon = document.createElement('div');
            icon.className = 'perspective-icon';
            icon.title = `${pov}'s Perspective`;
            icon.textContent = pov[0]; // First letter
            icon.addEventListener('click', () => this.switchPerspective(pov));
            perspectiveContainer.appendChild(icon);
        });
    }

    switchPerspective(pov) {
        // Record perspective switch
        this.breathPrint.branchingChoices.perspectiveSwitches.push({
            chapterId: this.currentChapter,
            pov: pov,
            timestamp: Date.now()
        });
        
        // Update scene with new perspective (in full implementation, would load different content)
        console.log(`Switched to ${pov}'s perspective`);
        this.updateEmotionScore(5);
    }

    completeChapter(chapterId) {
        if (!this.breathPrint.profile.completedChapters.includes(chapterId)) {
            this.breathPrint.profile.completedChapters.push(chapterId);
        }
        
        // Record dwell time
        const dwellTime = Date.now() - this.sceneStartTime;
        this.interactionData.dwellTimes[chapterId] = dwellTime;
        
        // Update emotional signature
        const chapter = SCENES_DATA.chapters.find(c => c.id === chapterId);
        this.breathPrint.emotionalSignature.chapterEmotions[chapterId] = {
            emotion: chapter.emotion,
            weight: chapter.emotionalWeight,
            dwellTime: dwellTime,
            empathyScore: this.emotionScore
        };
        
        this.saveBreathPrint();
    }

    // ===== EMOTION TRACKING =====
    startInteractionTracking() {
        // Track cursor movement
        let lastCursorMove = Date.now();
        document.addEventListener('mousemove', () => {
            const now = Date.now();
            if (now - lastCursorMove > 100) { // Throttle
                this.interactionData.cursorMovements++;
                this.updateEmotionScore(0.1);
                lastCursorMove = now;
            }
        });
        
        // Track clicks/interactions
        document.addEventListener('click', () => {
            this.interactionData.interactions++;
            this.updateEmotionScore(2);
        });
        
        // Update emotion display periodically
        setInterval(() => {
            this.updateEmotionDisplay();
            // Decay emotion score slightly over time
            this.emotionScore *= CONFIG.emotionTracking.decayRate;
        }, CONFIG.emotionTracking.updateRate);
    }

    updateEmotionScore(amount) {
        this.emotionScore = Math.min(100, this.emotionScore + amount);
        this.breathPrint.emotionalSignature.overallEmpathy = this.emotionScore;
    }

    updateEmotionDisplay() {
        const percentage = Math.round(this.emotionScore);
        this.elements.empathyFill.style.width = `${percentage}%`;
        this.elements.empathyValue.textContent = `${percentage}%`;
    }

    // ===== TIMELINE =====
    initEmotionTimeline() {
        const canvas = this.elements.emotionTimeline;
        const ctx = canvas.getContext('2d');
        
        // Draw emotional arc across all chapters
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(79, 195, 247, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        SCENES_DATA.chapters.forEach((chapter, index) => {
            const x = (index / SCENES_DATA.chapters.length) * canvas.width;
            const y = canvas.height - (chapter.emotionalWeight * canvas.height);
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
            
            // Mark completed chapters
            if (this.breathPrint.profile.completedChapters.includes(chapter.id)) {
                ctx.fillStyle = SCENES_DATA.emotionColors[chapter.emotion];
                ctx.fillRect(x - 2, y - 2, 4, 4);
            }
        });
        
        ctx.stroke();
        
        // Update scrubber
        this.elements.timelineScrubber.addEventListener('input', (e) => {
            const chapterId = parseInt(e.target.value);
            if (chapterId > 0) {
                this.loadChapter(chapterId);
            }
        });
    }

    // ===== SCENE TIMER =====
    startSceneTimer() {
        let elapsed = 0;
        const timer = setInterval(() => {
            elapsed++;
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            this.elements.sceneTimer.textContent = 
                `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
        
        // Store timer reference to clear when scene changes
        if (this.sceneTimer) clearInterval(this.sceneTimer);
        this.sceneTimer = timer;
    }

    // ===== ACCESSIBILITY =====
    toggleAccessibilityFeature(feature) {
        CONFIG.accessibility[feature].enabled = !CONFIG.accessibility[feature].enabled;
        this.breathPrint.accessibilityPreferences[feature] = CONFIG.accessibility[feature].enabled;
        this.saveBreathPrint();
        
        // Update UI accordingly
        const overlay = document.getElementById('accessibility-overlay');
        const isAnyEnabled = CONFIG.accessibility.captions.enabled || 
                            CONFIG.accessibility.auslan.enabled || 
                            CONFIG.accessibility.audioDescription.enabled;
        
        overlay.style.display = isAnyEnabled ? 'block' : 'none';
        
        // Placeholder for actual implementation
        console.log(`${feature} toggled: ${CONFIG.accessibility[feature].enabled}`);
    }

    // ===== BREATHPRINT MANAGEMENT =====
    loadBreathPrint() {
        const stored = localStorage.getItem(CONFIG.breathPrint.filename);
        if (stored) {
            return JSON.parse(stored);
        }
        
        // Create new BreathPrint
        const breathPrint = { ...DEFAULT_BREATHPRINT };
        breathPrint.timestamp = Date.now();
        breathPrint.metadata.createdAt = new Date().toISOString();
        breathPrint.metadata.deviceType = this.detectDeviceType();
        return breathPrint;
    }

    saveBreathPrint() {
        this.breathPrint.metadata.lastUpdated = new Date().toISOString();
        this.breathPrint.profile.totalTimeSpent = Date.now() - this.interactionData.startTime;
        
        // Calculate interaction patterns
        const avgDwellTime = Object.values(this.interactionData.dwellTimes)
            .reduce((a, b) => a + b, 0) / Object.keys(this.interactionData.dwellTimes).length || 0;
        this.breathPrint.interactionPatterns.avgDwellTime = avgDwellTime;
        this.breathPrint.interactionPatterns.interactionRate = 
            this.interactionData.interactions / (this.breathPrint.profile.totalTimeSpent / 1000);
        
        localStorage.setItem(CONFIG.breathPrint.filename, JSON.stringify(this.breathPrint));
    }

    exportBreathPrint() {
        const dataStr = JSON.stringify(this.breathPrint, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `BreathPrint_${Date.now()}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    detectDeviceType() {
        const ua = navigator.userAgent;
        if (/mobile/i.test(ua)) return 'mobile';
        if (/tablet|ipad/i.test(ua)) return 'tablet';
        return 'desktop';
    }

    // ===== EVENT LISTENERS =====
    setupEventListeners() {
        // Mode selection buttons
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.mode;
                this.selectMode(mode);
            });
        });
        
        // Navigation toggle (mobile)
        this.elements.navToggle.addEventListener('click', () => {
            this.elements.sideNav.classList.toggle('open');
        });
        
        // Accessibility toggles
        document.getElementById('toggle-captions').addEventListener('click', () => {
            this.toggleAccessibilityFeature('captions');
            document.getElementById('toggle-captions').classList.toggle('active');
        });
        
        document.getElementById('toggle-auslan').addEventListener('click', () => {
            this.toggleAccessibilityFeature('auslan');
            document.getElementById('toggle-auslan').classList.toggle('active');
        });
        
        document.getElementById('toggle-audio-desc').addEventListener('click', () => {
            this.toggleAccessibilityFeature('audioDescription');
            document.getElementById('toggle-audio-desc').classList.toggle('active');
        });
        
        // Fullscreen toggle
        document.getElementById('toggle-fullscreen').addEventListener('click', () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!CONFIG.accessibility.keyboardNavigation) return;
            
            if (e.key === 'ArrowRight') {
                // Next chapter
                if (this.currentChapter < SCENES_DATA.chapters.length) {
                    this.loadChapter(this.currentChapter + 1);
                }
            } else if (e.key === 'ArrowLeft') {
                // Previous chapter
                if (this.currentChapter > 1) {
                    this.loadChapter(this.currentChapter - 1);
                }
            } else if (e.key === 'Escape') {
                // Close overlays
                this.elements.sideNav.classList.remove('open');
            } else if (e.key === 'e' && e.ctrlKey) {
                // Export BreathPrint (Ctrl+E)
                e.preventDefault();
                this.exportBreathPrint();
            }
        });
        
        // Save BreathPrint before unload
        window.addEventListener('beforeunload', () => {
            this.breathPrint.profile.sessionsCount++;
            this.saveBreathPrint();
        });
    }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.breatheApp = new BreathePrototype();
});
