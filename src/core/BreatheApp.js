import { SceneManager } from './SceneManager.js';
import { NavigationSystem } from './NavigationSystem.js';
import { BreathingSystem } from './BreathingSystem.js';
import { UIManager } from '../ui/UIManager.js';
import { DataManager } from './DataManager.js';

export class BreatheApp {
    constructor(managers) {
        this.managers = managers;
        this.sceneManager = new SceneManager();
        this.navigationSystem = new NavigationSystem();
        this.breathingSystem = new BreathingSystem();
        this.uiManager = new UIManager();
        this.dataManager = new DataManager();
        
        this.currentMode = null; // 'empathy', 'observer', 'creator'
        this.currentChapter = 0;
        this.userProfile = null;
        this.isInitialized = false;
    }

    async start() {
        try {
            // Initialize all systems
            await this.initializeSystems();
            
            // Start with intro hub
            await this.showIntroHub();
            
            this.isInitialized = true;
            console.log('Breathe app initialized successfully');
            
        } catch (error) {
            console.error('Failed to start Breathe app:', error);
            throw error;
        }
    }

    async initializeSystems() {
        // Initialize scene manager
        await this.sceneManager.initialize();
        
        // Initialize navigation system
        this.navigationSystem.initialize();
        
        // Initialize breathing system
        await this.breathingSystem.initialize();
        
        // Initialize UI
        this.uiManager.initialize();
        
        // Load user data
        await this.dataManager.loadUserData();
        
        // Set up event listeners
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Mode selection
        this.uiManager.on('modeSelected', (mode) => {
            this.selectMode(mode);
        });
        
        // Chapter navigation
        this.uiManager.on('chapterSelected', (chapter) => {
            this.navigateToChapter(chapter);
        });
        
        // Breathing events
        this.breathingSystem.on('breathDetected', (data) => {
            this.handleBreathingInput(data);
        });
        
        // Emotion AI events
        this.managers.emotionAI.on('emotionDetected', (emotion) => {
            this.handleEmotionInput(emotion);
        });
        
        // Accessibility events
        this.managers.accessibilityManager.on('preferenceChanged', (prefs) => {
            this.updateAccessibilitySettings(prefs);
        });
    }

    async showIntroHub() {
        // Show breathing calibration sequence
        await this.breathingSystem.startCalibration();
        
        // Show mode selection
        this.uiManager.showModeSelection();
    }

    async selectMode(mode) {
        this.currentMode = mode;
        
        // Update AI behavior based on mode
        this.managers.emotionAI.setMode(mode);
        
        // Start the experience based on mode
        switch (mode) {
            case 'empathy':
                await this.startEmpathyMode();
                break;
            case 'observer':
                await this.startObserverMode();
                break;
            case 'creator':
                await this.startCreatorMode();
                break;
        }
    }

    async startEmpathyMode() {
        // Guided experience with emotional feedback
        this.uiManager.showEmpathyInterface();
        await this.navigateToChapter(1);
    }

    async startObserverMode() {
        // Cinematic flow with automatic progression
        this.uiManager.showObserverInterface();
        await this.navigateToChapter(1);
        this.startAutoProgression();
    }

    async startCreatorMode() {
        // Non-linear assembly mode
        this.uiManager.showCreatorInterface();
        this.navigationSystem.enableFreeRoam();
    }

    async navigateToChapter(chapterIndex) {
        this.currentChapter = chapterIndex;
        
        // Load chapter data
        const chapterData = await this.dataManager.getChapterData(chapterIndex);
        
        // Update scene
        await this.sceneManager.loadChapter(chapterData);
        
        // Update navigation
        this.navigationSystem.setCurrentChapter(chapterIndex);
        
        // Update UI
        this.uiManager.updateChapterDisplay(chapterData);
        
        // Handle chapter-specific logic
        this.handleChapterLogic(chapterData);
    }

    handleChapterLogic(chapterData) {
        const { type, branches, triggers } = chapterData;
        
        switch (type) {
            case 'free_roam':
                this.enableFreeRoam();
                break;
            case 'fragmented_branching':
                this.setupBranchingTriggers(triggers);
                break;
            case 'linear_progression':
                this.setupLinearProgression();
                break;
            case 'dual_timeline':
                this.setupDualTimeline(branches);
                break;
        }
    }

    handleBreathingInput(data) {
        // Synchronize breathing with scene pacing
        this.sceneManager.synchronizeBreathing(data);
        
        // Update breathing indicator
        this.uiManager.updateBreathingIndicator(data);
        
        // Trigger breathing-based interactions
        this.breathingSystem.processBreathingInput(data);
    }

    handleEmotionInput(emotion) {
        // Adapt content based on detected emotion
        this.sceneManager.adaptToEmotion(emotion);
        
        // Update adaptive audio
        this.managers.audioManager.adaptToEmotion(emotion);
        
        // Store emotion data
        this.dataManager.recordEmotion(emotion);
    }

    updateAccessibilitySettings(prefs) {
        // Update all systems with new accessibility preferences
        this.uiManager.updateAccessibility(prefs);
        this.sceneManager.updateAccessibility(prefs);
        this.managers.audioManager.updateAccessibility(prefs);
    }

    startAutoProgression() {
        // For observer mode - automatic story progression
        this.autoProgressionInterval = setInterval(() => {
            this.progressToNextScene();
        }, 5000); // Adjust timing based on content
    }

    async progressToNextScene() {
        if (this.currentChapter < 20) {
            await this.navigateToChapter(this.currentChapter + 1);
        } else {
            this.endExperience();
        }
    }

    async endExperience() {
        // Generate personalized memoir
        const memoir = await this.dataManager.generateMemoir();
        
        // Show ending variants
        this.uiManager.showEndingVariants(memoir);
        
        // Export BreathPrint
        await this.dataManager.exportBreathPrint();
    }

    // Public API methods
    getCurrentState() {
        return {
            mode: this.currentMode,
            chapter: this.currentChapter,
            userProfile: this.userProfile,
            isInitialized: this.isInitialized
        };
    }

    destroy() {
        // Cleanup all systems
        this.sceneManager.destroy();
        this.navigationSystem.destroy();
        this.breathingSystem.destroy();
        this.uiManager.destroy();
        this.dataManager.destroy();
        
        if (this.autoProgressionInterval) {
            clearInterval(this.autoProgressionInterval);
        }
    }
}