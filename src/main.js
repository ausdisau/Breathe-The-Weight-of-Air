import { BreatheApp } from './core/BreatheApp.js';
import { LoadingManager } from './core/LoadingManager.js';
import { AudioManager } from './audio/AudioManager.js';
import { EmotionAI } from './ai/EmotionAI.js';
import { AccessibilityManager } from './accessibility/AccessibilityManager.js';

class Main {
    constructor() {
        this.app = null;
        this.loadingManager = new LoadingManager();
        this.init();
    }

    async init() {
        try {
            // Initialize core systems
            await this.loadingManager.loadAssets();
            
            // Initialize managers
            const audioManager = new AudioManager();
            const emotionAI = new EmotionAI();
            const accessibilityManager = new AccessibilityManager();
            
            // Create main application
            this.app = new BreatheApp({
                audioManager,
                emotionAI,
                accessibilityManager
            });
            
            // Hide loading screen
            this.hideLoadingScreen();
            
            // Start the experience
            await this.app.start();
            
        } catch (error) {
            console.error('Failed to initialize Breathe app:', error);
            this.showError(error);
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }

    showError(error) {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.innerHTML = `
                <div style="text-align: center;">
                    <h2>Unable to start experience</h2>
                    <p>${error.message}</p>
                    <button onclick="location.reload()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #333; color: white; border: none; border-radius: 4px; cursor: pointer;">
                        Retry
                    </button>
                </div>
            `;
        }
    }
}

// Start the application
new Main();