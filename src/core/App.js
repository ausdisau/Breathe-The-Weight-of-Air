import { UI } from '../ui/UI.js';
import { AudioManager } from '../audio/AudioManager.js';
import { Renderer } from '../rendering/Renderer.js';

export class App {
    constructor() {
        this.ui = null;
        this.audioManager = null;
        this.renderer = null;
        this.systems = {};
        this.isInitialized = false;
        this.currentMode = 'empathy'; // empathy, observer, creator
        this.isPlaying = false;
    }
    
    async init(systems) {
        this.systems = systems;
        
        // Initialize core components
        this.renderer = new Renderer();
        this.audioManager = new AudioManager();
        this.ui = new UI();
        
        // Initialize systems
        await this.renderer.init();
        await this.audioManager.init();
        await this.ui.init(this);
        
        // Connect systems
        this.connectSystems();
        
        // Start the main loop
        this.start();
        
        this.isInitialized = true;
        console.log('Breathe App initialized successfully');
    }
    
    connectSystems() {
        // Connect breathing system to audio and visual feedback
        this.systems.breathingSystem.onBreathDetected = (data) => {
            this.audioManager.updateBreathingAudio(data);
            this.renderer.updateBreathingVisuals(data);
            this.systems.emotionAI.analyzeBreathing(data);
        };
        
        // Connect emotion AI to content adaptation
        this.systems.emotionAI.onEmotionChange = (emotion) => {
            this.audioManager.adaptToEmotion(emotion);
            this.renderer.adaptToEmotion(emotion);
            this.systems.sceneManager.adaptToEmotion(emotion);
        };
        
        // Connect accessibility manager to UI
        this.systems.accessibilityManager.onPreferenceChange = (preferences) => {
            this.ui.updateAccessibilitySettings(preferences);
            this.audioManager.updateAccessibilitySettings(preferences);
        };
    }
    
    start() {
        this.isPlaying = true;
        this.gameLoop();
    }
    
    gameLoop() {
        if (!this.isPlaying) return;
        
        // Update systems
        this.update();
        
        // Render frame
        this.render();
        
        // Continue loop
        requestAnimationFrame(() => this.gameLoop());
    }
    
    update() {
        const deltaTime = this.getDeltaTime();
        
        // Update all systems
        Object.values(this.systems).forEach(system => {
            if (system.update) {
                system.update(deltaTime);
            }
        });
        
        if (this.renderer) this.renderer.update(deltaTime);
        if (this.audioManager) this.audioManager.update(deltaTime);
        if (this.ui) this.ui.update(deltaTime);
    }
    
    render() {
        if (this.renderer) {
            this.renderer.render();
        }
    }
    
    getDeltaTime() {
        if (!this.lastTime) {
            this.lastTime = performance.now();
            return 0;
        }
        
        const currentTime = performance.now();
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        return deltaTime;
    }
    
    // Mode switching
    setMode(mode) {
        if (['empathy', 'observer', 'creator'].includes(mode)) {
            this.currentMode = mode;
            this.systems.sceneManager.setMode(mode);
            this.ui.updateMode(mode);
            console.log(`Switched to ${mode} mode`);
        }
    }
    
    // Chapter navigation
    goToChapter(chapterId) {
        this.systems.sceneManager.loadChapter(chapterId);
        this.ui.updateChapterInfo(chapterId);
    }
    
    // Breathing interaction
    startBreathingCalibration() {
        this.systems.breathingSystem.startCalibration();
    }
    
    // Accessibility
    toggleAccessibility(feature) {
        this.systems.accessibilityManager.toggle(feature);
    }
    
    // Export functionality
    exportBreathPrint() {
        return this.systems.dataManager.exportBreathPrint();
    }
    
    // Handle window resize
    handleResize() {
        if (this.renderer) {
            this.renderer.handleResize();
        }
        if (this.ui) {
            this.ui.handleResize();
        }
    }
    
    // Cleanup
    destroy() {
        this.isPlaying = false;
        
        if (this.renderer) this.renderer.destroy();
        if (this.audioManager) this.audioManager.destroy();
        if (this.ui) this.ui.destroy();
        
        Object.values(this.systems).forEach(system => {
            if (system.destroy) system.destroy();
        });
    }
}