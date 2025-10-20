import * as THREE from 'three';

export class SceneManager {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.currentScene = null;
        this.sceneData = null;
        this.adaptiveLighting = null;
        this.emotionShaders = new Map();
    }

    async initialize() {
        // Create Three.js scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(
            75, 
            window.innerWidth / window.innerHeight, 
            0.1, 
            1000
        );
        
        // Create renderer
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        // Add renderer to DOM
        const container = document.getElementById('app');
        container.appendChild(this.renderer.domElement);
        
        // Initialize adaptive lighting
        this.initializeAdaptiveLighting();
        
        // Set up resize handler
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Start render loop
        this.animate();
    }

    initializeAdaptiveLighting() {
        // Ambient light that adapts to emotional content
        this.ambientLight = new THREE.AmbientLight(0x404040, 0.3);
        this.scene.add(this.ambientLight);
        
        // Directional light for main illumination
        this.directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        this.directionalLight.position.set(10, 10, 5);
        this.directionalLight.castShadow = true;
        this.scene.add(this.directionalLight);
        
        // Point light for emotional accent
        this.emotionalLight = new THREE.PointLight(0xffffff, 1, 100);
        this.emotionalLight.position.set(0, 0, 0);
        this.scene.add(this.emotionalLight);
    }

    async loadChapter(chapterData) {
        this.sceneData = chapterData;
        
        // Clear previous scene
        this.clearCurrentScene();
        
        // Load new scene based on chapter type
        switch (chapterData.type) {
            case 'free_roam':
                await this.loadFreeRoamScene(chapterData);
                break;
            case 'fragmented_branching':
                await this.loadFragmentedScene(chapterData);
                break;
            case 'linear_progression':
                await this.loadLinearScene(chapterData);
                break;
            case 'dual_timeline':
                await this.loadDualTimelineScene(chapterData);
                break;
            case 'icu_environment':
                await this.loadICUEnvironment(chapterData);
                break;
        }
        
        // Apply chapter-specific lighting
        this.applyChapterLighting(chapterData);
    }

    async loadFreeRoamScene(data) {
        // Create kinetic past environment
        const geometry = new THREE.BoxGeometry(50, 50, 50);
        const material = new THREE.MeshLambertMaterial({ 
            color: 0x2c3e50,
            transparent: true,
            opacity: 0.8
        });
        
        this.currentScene = new THREE.Mesh(geometry, material);
        this.scene.add(this.currentScene);
        
        // Add interactive elements
        this.addInteractiveElements(data.interactiveElements);
    }

    async loadFragmentedScene(data) {
        // Create fragmented assault reconstruction
        const fragments = data.fragments || [];
        
        fragments.forEach((fragment, index) => {
            const geometry = new THREE.BoxGeometry(
                fragment.size.x,
                fragment.size.y,
                fragment.size.z
            );
            const material = new THREE.MeshLambertMaterial({
                color: fragment.color,
                transparent: true,
                opacity: fragment.opacity
            });
            
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(
                fragment.position.x,
                fragment.position.y,
                fragment.position.z
            );
            mesh.userData = { fragmentData: fragment };
            
            this.scene.add(mesh);
        });
    }

    async loadICUEnvironment(data) {
        // Create 360° ICU sphere
        const geometry = new THREE.SphereGeometry(30, 32, 16);
        const material = new THREE.MeshLambertMaterial({
            color: 0x87ceeb,
            side: THREE.BackSide,
            transparent: true,
            opacity: 0.3
        });
        
        this.currentScene = new THREE.Mesh(geometry, material);
        this.scene.add(this.currentScene);
        
        // Add ICU elements
        this.addICUElements(data.elements);
    }

    addICUElements(elements) {
        elements.forEach(element => {
            const geometry = new THREE.BoxGeometry(1, 1, 1);
            const material = new THREE.MeshLambertMaterial({ color: element.color });
            const mesh = new THREE.Mesh(geometry, material);
            
            mesh.position.set(element.x, element.y, element.z);
            mesh.userData = { elementData: element };
            
            this.scene.add(mesh);
        });
    }

    addInteractiveElements(elements) {
        elements.forEach(element => {
            const geometry = new THREE.SphereGeometry(0.5, 16, 16);
            const material = new THREE.MeshLambertMaterial({ 
                color: element.color,
                transparent: true,
                opacity: 0.7
            });
            const mesh = new THREE.Mesh(geometry, material);
            
            mesh.position.set(element.x, element.y, element.z);
            mesh.userData = { interactiveData: element };
            
            // Add click handler
            mesh.userData.onClick = element.onClick;
            
            this.scene.add(mesh);
        });
    }

    applyChapterLighting(chapterData) {
        const { emotion, timeOfDay, intensity } = chapterData.lighting;
        
        // Update ambient light
        this.ambientLight.color.setHex(emotion.ambientColor);
        this.ambientLight.intensity = intensity * 0.3;
        
        // Update directional light
        this.directionalLight.color.setHex(emotion.directionalColor);
        this.directionalLight.intensity = intensity * 0.8;
        
        // Update emotional accent light
        this.emotionalLight.color.setHex(emotion.accentColor);
        this.emotionalLight.intensity = intensity;
    }

    synchronizeBreathing(breathingData) {
        // Synchronize scene elements with breathing rhythm
        const { rhythm, intensity } = breathingData;
        
        // Scale objects based on breathing
        if (this.currentScene) {
            const scale = 1 + (intensity * 0.1);
            this.currentScene.scale.setScalar(scale);
        }
        
        // Adjust lighting intensity
        this.emotionalLight.intensity = 1 + (intensity * 0.5);
    }

    adaptToEmotion(emotion) {
        // Adapt visual elements based on detected emotion
        const emotionConfig = this.getEmotionConfig(emotion);
        
        // Update lighting
        this.ambientLight.color.setHex(emotionConfig.ambientColor);
        this.directionalLight.color.setHex(emotionConfig.directionalColor);
        this.emotionalLight.color.setHex(emotionConfig.accentColor);
        
        // Update scene objects
        this.scene.traverse((child) => {
            if (child.material && child.material.color) {
                child.material.color.lerp(
                    new THREE.Color(emotionConfig.objectColor),
                    0.1
                );
            }
        });
    }

    getEmotionConfig(emotion) {
        const configs = {
            anger: {
                ambientColor: 0xff4444,
                directionalColor: 0xff6666,
                accentColor: 0xff0000,
                objectColor: 0xff4444
            },
            sadness: {
                ambientColor: 0x4444ff,
                directionalColor: 0x6666ff,
                accentColor: 0x0000ff,
                objectColor: 0x4444ff
            },
            peace: {
                ambientColor: 0x44ff44,
                directionalColor: 0x66ff66,
                accentColor: 0x00ff00,
                objectColor: 0x44ff44
            },
            guilt: {
                ambientColor: 0xffaa44,
                directionalColor: 0xffbb66,
                accentColor: 0xff8800,
                objectColor: 0xffaa44
            }
        };
        
        return configs[emotion.type] || configs.peace;
    }

    updateAccessibility(prefs) {
        // Update visual accessibility settings
        if (prefs.highContrast) {
            this.renderer.toneMappingExposure = 2.0;
        }
        
        if (prefs.reducedMotion) {
            // Disable animations
            this.disableAnimations();
        }
    }

    disableAnimations() {
        // Disable all scene animations for reduced motion
        this.scene.traverse((child) => {
            if (child.animation) {
                child.animation.enabled = false;
            }
        });
    }

    clearCurrentScene() {
        // Remove all objects from scene except lights
        const objectsToRemove = [];
        this.scene.traverse((child) => {
            if (child !== this.ambientLight && 
                child !== this.directionalLight && 
                child !== this.emotionalLight) {
                objectsToRemove.push(child);
            }
        });
        
        objectsToRemove.forEach(obj => {
            this.scene.remove(obj);
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) obj.material.dispose();
        });
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Update scene animations
        this.scene.traverse((child) => {
            if (child.userData.animate) {
                child.rotation.y += 0.01;
            }
        });
        
        this.renderer.render(this.scene, this.camera);
    }

    destroy() {
        // Cleanup Three.js resources
        this.clearCurrentScene();
        
        if (this.renderer) {
            this.renderer.dispose();
        }
        
        window.removeEventListener('resize', this.onWindowResize);
    }
}