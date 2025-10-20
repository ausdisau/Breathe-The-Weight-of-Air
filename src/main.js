import { App } from './core/App.js';
import { SceneManager } from './core/SceneManager.js';
import { BreathingSystem } from './systems/BreathingSystem.js';
import { EmotionAI } from './ai/EmotionAI.js';
import { AccessibilityManager } from './accessibility/AccessibilityManager.js';
import { DataManager } from './data/DataManager.js';

class BreatheApp {
    constructor() {
        this.app = null;
        this.sceneManager = null;
        this.breathingSystem = null;
        this.emotionAI = null;
        this.accessibilityManager = null;
        this.dataManager = null;
        
        this.init();
    }
    
    async init() {
        try {
            // Initialize core systems
            this.dataManager = new DataManager();
            this.accessibilityManager = new AccessibilityManager();
            this.emotionAI = new EmotionAI();
            this.breathingSystem = new BreathingSystem();
            this.sceneManager = new SceneManager();
            this.app = new App();
            
            // Initialize the main application
            await this.app.init({
                sceneManager: this.sceneManager,
                breathingSystem: this.breathingSystem,
                emotionAI: this.emotionAI,
                accessibilityManager: this.accessibilityManager,
                dataManager: this.dataManager
            });
            
            // Hide loading screen
            this.hideLoadingScreen();
            
        } catch (error) {
            console.error('Failed to initialize Breathe app:', error);
            this.showError('Failed to load the experience. Please refresh and try again.');
        }
    }
    
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }
    
    showError(message) {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.innerHTML = `
                <div style="text-align: center;">
                    <h2>Error</h2>
                    <p>${message}</p>
                    <button onclick="location.reload()" style="margin-top: 20px; padding: 10px 20px; background: #333; color: white; border: none; border-radius: 5px; cursor: pointer;">Retry</button>
                </div>
            `;
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BreatheApp();
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.breatheApp && window.breatheApp.app) {
        window.breatheApp.app.handleResize();
    }
});

// Export for global access
window.BreatheApp = BreatheApp;