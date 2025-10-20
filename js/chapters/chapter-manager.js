/**
 * Chapter Manager - Handles chapter content loading and branching logic
 */

import { getChapter, CHAPTERS } from '../core/data-model.js';

export class ChapterManager {
  constructor() {
    this.currentChapter = null;
    this.chapterContent = new Map();
    this.activeBranches = [];
    this.completedBranches = new Set();
    this.sceneElements = new Map();
    this.interactionHandlers = new Map();
  }

  async init() {
    this.setupSceneContainer();
    this.setupEventListeners();
    this.preloadChapterContent();
    
    console.log('📖 Chapter Manager initialized');
  }

  setupSceneContainer() {
    const sceneDisplay = document.getElementById('scene-display');
    if (sceneDisplay) {
      sceneDisplay.innerHTML = `
        <div class="scene-content" id="scene-content">
          <div class="scene-text" id="scene-text"></div>
          <div class="scene-visual" id="scene-visual"></div>
          <div class="scene-interactions" id="scene-interactions"></div>
        </div>
        <div class="scene-branches" id="scene-branches"></div>
      `;
    }
  }

  setupEventListeners() {
    // Listen for chapter navigation
    document.addEventListener('navigation:chapterChanged', (event) => {
      this.loadChapter(event.detail.chapter);
    });
    
    // Listen for branch selection
    document.addEventListener('branch:selected', (event) => {
      this.handleBranchSelection(event.detail);
    });
    
    // Listen for interaction completion
    document.addEventListener('interaction:completed', (event) => {
      this.handleInteractionCompletion(event.detail);
    });
  }

  async preloadChapterContent() {
    // Preload content for first few chapters
    const preloadChapters = CHAPTERS.slice(0, 5);
    
    for (const chapter of preloadChapters) {
      await this.loadChapterContent(chapter);
    }
    
    console.log('✓ Chapter content preloaded');
  }

  async loadChapterContent(chapter) {
    if (this.chapterContent.has(chapter.id)) {
      return this.chapterContent.get(chapter.id);
    }
    
    // Generate chapter content based on data model
    const content = {
      id: chapter.id,
      title: chapter.title,
      description: chapter.description,
      sceneType: chapter.sceneType,
      interactionType: chapter.interactionType,
      branches: chapter.branches,
      text: this.generateChapterText(chapter),
      visual: this.generateChapterVisual(chapter),
      interactions: this.generateChapterInteractions(chapter),
      accessibility: chapter.accessibility
    };
    
    this.chapterContent.set(chapter.id, content);
    return content;
  }

  generateChapterText(chapter) {
    // Generate narrative text based on chapter data
    const texts = {
      1: {
        main: "The basketball bounces with a steady rhythm against the concrete. Jax moves with fluid grace, each dribble a heartbeat, each shot a prayer sent skyward. The golden hour light filters through the backyard, painting everything in warm amber.",
        narration: "This is Jax before—whole, moving, dreaming of college scholarships and weekend games with friends."
      },
      2: {
        main: "The memory fragments like broken glass. Voices. Footsteps. The weight of fear pressing down. Time moves in stutters—normal, then not, then nothing.",
        narration: "Some moments resist telling. They exist in the spaces between words, in the breath that catches, in the silence that follows."
      },
      3: {
        main: "Falling. The word doesn't capture it—the way the world tilts, how sound becomes distant, how the ground rushes up to meet him.",
        narration: "In this moment, everything changes. The before becomes unreachable, and the after hasn't yet begun."
      },
      4: {
        main: "The phone rings at 3:47 PM. Mia's laugh dies in her throat as the voice on the other end speaks words that rearrange her universe.",
        narration: "Some calls divide time into before and after. This is one of them."
      },
      5: {
        main: "The hospital corridor stretches endlessly. Footsteps echo—Leila's measured pace, Renee's hurried steps, Mia's reluctant shuffle toward a room that holds their transformed world.",
        narration: "Families gather in crisis, each bringing their own way of holding pain."
      }
      // Additional chapters would be added here
    };
    
    return texts[chapter.id] || {
      main: chapter.description,
      narration: `Chapter ${chapter.id}: ${chapter.title}`
    };
  }

  generateChapterVisual(chapter) {
    // Generate visual descriptions and elements
    return {
      background: this.getChapterBackground(chapter),
      lighting: chapter.emotion,
      elements: this.getVisualElements(chapter),
      animations: this.getChapterAnimations(chapter)
    };
  }

  getChapterBackground(chapter) {
    const backgrounds = {
      1: 'linear-gradient(135deg, #f5d76e 0%, #f7ca18 50%, #f39c12 100%)', // Golden hour
      2: 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #95a5a6 100%)', // Dark, fragmented
      3: 'linear-gradient(180deg, #3498db 0%, #2c3e50 100%)', // Falling
      4: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 50%, #a93226 100%)', // Shock, red
      5: 'linear-gradient(135deg, #95a5a6 0%, #7f8c8d 50%, #34495e 100%)' // Hospital gray
    };
    
    return backgrounds[chapter.id] || 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)';
  }

  getVisualElements(chapter) {
    // Define visual elements for each chapter
    const elements = {
      1: ['basketball', 'backyard', 'golden-light'],
      2: ['fragments', 'shadows', 'distortion'],
      3: ['falling-figure', 'motion-blur', 'impact'],
      4: ['phone', 'shocked-face', 'time-freeze'],
      5: ['hospital-corridor', 'family-silhouettes', 'fluorescent-lights']
    };
    
    return elements[chapter.id] || ['abstract-shapes'];
  }

  getChapterAnimations(chapter) {
    // Define animations for each chapter
    const animations = {
      1: ['basketball-bounce', 'gentle-sway', 'light-dance'],
      2: ['fragment-scatter', 'memory-flash', 'distortion-wave'],
      3: ['slow-fall', 'time-stretch', 'impact-ripple'],
      4: ['phone-ring', 'face-change', 'world-tilt'],
      5: ['corridor-walk', 'family-gather', 'light-flicker']
    };
    
    return animations[chapter.id] || ['gentle-fade'];
  }

  generateChapterInteractions(chapter) {
    // Generate interactions based on chapter type
    switch (chapter.interactionType) {
      case 'exploration':
        return this.createExplorationInteractions(chapter);
      case 'reconstruction':
        return this.createReconstructionInteractions(chapter);
      case 'breathSync':
        return this.createBreathSyncInteractions(chapter);
      case 'perspective':
        return this.createPerspectiveInteractions(chapter);
      case 'familyDynamics':
        return this.createFamilyDynamicsInteractions(chapter);
      default:
        return this.createDefaultInteractions(chapter);
    }
  }

  createExplorationInteractions(chapter) {
    return {
      type: 'exploration',
      hotspots: [
        {
          id: 'basketball-court',
          position: { x: 60, y: 40 },
          label: 'The basketball court',
          action: 'explore-court',
          description: 'Where dreams took shape in the rhythm of the game'
        },
        {
          id: 'family-window',
          position: { x: 20, y: 30 },
          label: 'Kitchen window',
          action: 'explore-family',
          description: 'Warm light spills out, carrying the sound of family'
        },
        {
          id: 'future-path',
          position: { x: 80, y: 70 },
          label: 'The path ahead',
          action: 'explore-dreams',
          description: 'College applications, scholarship hopes, tomorrow\'s possibilities'
        }
      ]
    };
  }

  createReconstructionInteractions(chapter) {
    return {
      type: 'reconstruction',
      fragments: [
        {
          id: 'witness-view',
          label: 'Through their eyes',
          description: 'See the moment from the perspective of those who watched',
          emotional_weight: 'heavy'
        },
        {
          id: 'jax-experience',
          label: 'Jax\'s reality',
          description: 'The fractured experience of the victim',
          emotional_weight: 'intense'
        },
        {
          id: 'aftermath',
          label: 'What followed',
          description: 'The immediate consequences unfold',
          emotional_weight: 'somber'
        }
      ]
    };
  }

  createBreathSyncInteractions(chapter) {
    return {
      type: 'breathSync',
      instruction: 'Breathe with Jax as time slows',
      pattern: 'slowing',
      feedback: 'visual-audio',
      guidance: 'Follow the expanding circle. Let your breath match the rhythm of falling.'
    };
  }

  createPerspectiveInteractions(chapter) {
    return {
      type: 'perspective',
      viewpoints: [
        {
          id: 'mia-shock',
          character: 'Mia',
          description: 'The world stops as the news hits',
          emotion: 'shock'
        },
        {
          id: 'caller-duty',
          character: 'Hospital Staff',
          description: 'Another difficult call to make',
          emotion: 'professional-compassion'
        }
      ]
    };
  }

  createFamilyDynamicsInteractions(chapter) {
    return {
      type: 'familyDynamics',
      characters: [
        {
          id: 'leila',
          name: 'Leila',
          role: 'Medical knowledge, steady presence',
          interaction: 'click-to-follow'
        },
        {
          id: 'renee',
          name: 'Renee',
          role: 'Spiritual anchor, prayer warrior',
          interaction: 'click-to-follow'
        },
        {
          id: 'mia',
          name: 'Mia',
          role: 'Protective sister, guilt carrier',
          interaction: 'click-to-follow'
        }
      ]
    };
  }

  createDefaultInteractions(chapter) {
    return {
      type: 'linear',
      progression: 'auto',
      pacing: 'user-controlled'
    };
  }

  async loadChapter(chapter) {
    this.currentChapter = chapter;
    
    // Load chapter content
    const content = await this.loadChapterContent(chapter);
    
    // Clear previous content
    this.clearScene();
    
    // Render chapter content
    this.renderChapterText(content.text);
    this.renderChapterVisual(content.visual);
    this.renderChapterInteractions(content.interactions);
    this.renderChapterBranches(content.branches);
    
    // Apply accessibility features
    this.applyAccessibilityFeatures(content.accessibility);
    
    // Start chapter-specific behaviors
    this.startChapterBehaviors(chapter);
    
    console.log(`📖 Loaded Chapter ${chapter.id}: ${chapter.title}`);
  }

  clearScene() {
    const sceneContent = document.getElementById('scene-content');
    const sceneBranches = document.getElementById('scene-branches');
    
    if (sceneContent) {
      sceneContent.classList.add('fade-out');
    }
    
    setTimeout(() => {
      if (sceneContent) {
        sceneContent.classList.remove('fade-out');
      }
    }, 300);
    
    // Clear interaction handlers
    this.interactionHandlers.clear();
  }

  renderChapterText(textContent) {
    const sceneText = document.getElementById('scene-text');
    if (!sceneText) return;
    
    sceneText.innerHTML = `
      <div class="main-text">
        <p>${textContent.main}</p>
      </div>
      <div class="narration-text">
        <p><em>${textContent.narration}</em></p>
      </div>
    `;
    
    // Add typing animation for text reveal
    this.animateTextReveal(sceneText);
  }

  renderChapterVisual(visualContent) {
    const sceneVisual = document.getElementById('scene-visual');
    if (!sceneVisual) return;
    
    // Apply background
    sceneVisual.style.background = visualContent.background;
    
    // Add visual elements
    sceneVisual.innerHTML = '';
    visualContent.elements.forEach(element => {
      const elementDiv = document.createElement('div');
      elementDiv.className = `visual-element ${element}`;
      sceneVisual.appendChild(elementDiv);
    });
    
    // Apply animations
    visualContent.animations.forEach(animation => {
      sceneVisual.classList.add(animation);
    });
  }

  renderChapterInteractions(interactions) {
    const sceneInteractions = document.getElementById('scene-interactions');
    if (!sceneInteractions) return;
    
    sceneInteractions.innerHTML = '';
    
    switch (interactions.type) {
      case 'exploration':
        this.renderExplorationHotspots(interactions.hotspots, sceneInteractions);
        break;
      case 'reconstruction':
        this.renderReconstructionFragments(interactions.fragments, sceneInteractions);
        break;
      case 'breathSync':
        this.renderBreathSyncInterface(interactions, sceneInteractions);
        break;
      case 'perspective':
        this.renderPerspectiveSelector(interactions.viewpoints, sceneInteractions);
        break;
      case 'familyDynamics':
        this.renderFamilyCharacters(interactions.characters, sceneInteractions);
        break;
    }
  }

  renderExplorationHotspots(hotspots, container) {
    hotspots.forEach(hotspot => {
      const hotspotElement = document.createElement('div');
      hotspotElement.className = 'interaction-hotspot';
      hotspotElement.style.left = `${hotspot.position.x}%`;
      hotspotElement.style.top = `${hotspot.position.y}%`;
      hotspotElement.setAttribute('data-action', hotspot.action);
      hotspotElement.setAttribute('aria-label', hotspot.label);
      hotspotElement.setAttribute('title', hotspot.description);
      
      hotspotElement.innerHTML = `
        <div class="hotspot-indicator"></div>
        <div class="hotspot-label">${hotspot.label}</div>
      `;
      
      // Add interaction handler
      hotspotElement.addEventListener('click', () => {
        this.handleHotspotClick(hotspot);
      });
      
      container.appendChild(hotspotElement);
    });
  }

  renderReconstructionFragments(fragments, container) {
    const fragmentContainer = document.createElement('div');
    fragmentContainer.className = 'reconstruction-fragments';
    
    fragments.forEach(fragment => {
      const fragmentElement = document.createElement('button');
      fragmentElement.className = `fragment-piece ${fragment.emotional_weight}`;
      fragmentElement.setAttribute('data-fragment', fragment.id);
      fragmentElement.setAttribute('aria-label', fragment.description);
      
      fragmentElement.innerHTML = `
        <div class="fragment-label">${fragment.label}</div>
        <div class="fragment-description">${fragment.description}</div>
      `;
      
      fragmentElement.addEventListener('click', () => {
        this.handleFragmentClick(fragment);
      });
      
      fragmentContainer.appendChild(fragmentElement);
    });
    
    container.appendChild(fragmentContainer);
  }

  renderBreathSyncInterface(interactions, container) {
    const breathInterface = document.createElement('div');
    breathInterface.className = 'breath-sync-interface';
    
    breathInterface.innerHTML = `
      <div class="breath-instruction">${interactions.instruction}</div>
      <div class="breath-guide">
        <div class="breath-circle-large" id="chapter-breath-circle"></div>
        <div class="breath-guidance">${interactions.guidance}</div>
      </div>
    `;
    
    container.appendChild(breathInterface);
    
    // Start breathing animation
    this.startChapterBreathingAnimation(interactions.pattern);
  }

  renderPerspectiveSelector(viewpoints, container) {
    const perspectiveContainer = document.createElement('div');
    perspectiveContainer.className = 'perspective-selector';
    
    viewpoints.forEach(viewpoint => {
      const viewElement = document.createElement('button');
      viewElement.className = `perspective-option ${viewpoint.emotion}`;
      viewElement.setAttribute('data-viewpoint', viewpoint.id);
      
      viewElement.innerHTML = `
        <div class="character-name">${viewpoint.character}</div>
        <div class="perspective-description">${viewpoint.description}</div>
      `;
      
      viewElement.addEventListener('click', () => {
        this.handlePerspectiveChange(viewpoint);
      });
      
      perspectiveContainer.appendChild(viewElement);
    });
    
    container.appendChild(perspectiveContainer);
  }

  renderFamilyCharacters(characters, container) {
    const familyContainer = document.createElement('div');
    familyContainer.className = 'family-dynamics';
    
    characters.forEach(character => {
      const characterElement = document.createElement('button');
      characterElement.className = 'family-character';
      characterElement.setAttribute('data-character', character.id);
      
      characterElement.innerHTML = `
        <div class="character-avatar ${character.id}"></div>
        <div class="character-info">
          <div class="character-name">${character.name}</div>
          <div class="character-role">${character.role}</div>
        </div>
      `;
      
      characterElement.addEventListener('click', () => {
        this.handleCharacterFocus(character);
      });
      
      familyContainer.appendChild(characterElement);
    });
    
    container.appendChild(familyContainer);
  }

  renderChapterBranches(branches) {
    const sceneBranches = document.getElementById('scene-branches');
    if (!sceneBranches || !branches) return;
    
    sceneBranches.innerHTML = '';
    
    branches.forEach(branchId => {
      const branchElement = document.createElement('button');
      branchElement.className = 'story-branch';
      branchElement.setAttribute('data-branch', branchId);
      branchElement.textContent = this.getBranchLabel(branchId);
      
      branchElement.addEventListener('click', () => {
        this.handleBranchSelection({ branchId, chapterId: this.currentChapter.id });
      });
      
      sceneBranches.appendChild(branchElement);
    });
  }

  getBranchLabel(branchId) {
    const labels = {
      'family-memory': 'Remember family moments',
      'basketball-court': 'Focus on the game',
      'future-dreams': 'Think about tomorrow',
      'witness-perspective': 'Through their eyes',
      'jax-experience': 'Jax\'s reality',
      'aftermath': 'What came after',
      'slow-motion': 'Time stretches',
      'family-rush': 'Family arrives',
      'mia-shock': 'Mia\'s world stops',
      'hospital-rush': 'Racing to the hospital'
    };
    
    return labels[branchId] || branchId.replace('-', ' ');
  }

  // Interaction Handlers
  handleHotspotClick(hotspot) {
    console.log(`🔍 Exploring: ${hotspot.label}`);
    
    // Dispatch exploration event
    document.dispatchEvent(new CustomEvent('interaction:exploration', {
      detail: { hotspot, chapterId: this.currentChapter.id }
    }));
    
    // Provide feedback
    this.showExplorationFeedback(hotspot);
  }

  handleFragmentClick(fragment) {
    console.log(`🧩 Fragment selected: ${fragment.label}`);
    
    // Mark fragment as explored
    this.completedBranches.add(fragment.id);
    
    // Dispatch fragment event
    document.dispatchEvent(new CustomEvent('interaction:fragment', {
      detail: { fragment, chapterId: this.currentChapter.id }
    }));
    
    // Show fragment content
    this.showFragmentContent(fragment);
  }

  handlePerspectiveChange(viewpoint) {
    console.log(`👁️ Perspective changed to: ${viewpoint.character}`);
    
    // Dispatch perspective event
    document.dispatchEvent(new CustomEvent('interaction:perspective', {
      detail: { viewpoint, chapterId: this.currentChapter.id }
    }));
    
    // Update scene for new perspective
    this.updateScenePerspective(viewpoint);
  }

  handleCharacterFocus(character) {
    console.log(`👨‍👩‍👧‍👦 Focusing on: ${character.name}`);
    
    // Dispatch character focus event
    document.dispatchEvent(new CustomEvent('interaction:character', {
      detail: { character, chapterId: this.currentChapter.id }
    }));
    
    // Show character-specific content
    this.showCharacterContent(character);
  }

  handleBranchSelection(branchData) {
    console.log(`🌿 Branch selected: ${branchData.branchId}`);
    
    // Mark branch as completed
    this.completedBranches.add(branchData.branchId);
    
    // Dispatch branch event
    document.dispatchEvent(new CustomEvent('branch:selected', {
      detail: branchData
    }));
    
    // Check if chapter is complete
    this.checkChapterCompletion();
  }

  checkChapterCompletion() {
    const chapter = this.currentChapter;
    const requiredBranches = chapter.branches || [];
    const completedCount = requiredBranches.filter(branch => 
      this.completedBranches.has(branch)
    ).length;
    
    const completionPercentage = requiredBranches.length > 0 ? 
      (completedCount / requiredBranches.length) * 100 : 100;
    
    // Dispatch progress event
    document.dispatchEvent(new CustomEvent('chapter:progress', {
      detail: {
        chapterId: chapter.id,
        progress: completionPercentage,
        completedBranches: Array.from(this.completedBranches)
      }
    }));
    
    // Check for completion
    if (completionPercentage >= 100) {
      this.completeChapter();
    }
  }

  completeChapter() {
    console.log(`✅ Chapter ${this.currentChapter.id} completed`);
    
    // Dispatch completion event
    document.dispatchEvent(new CustomEvent('chapter:completed', {
      detail: {
        chapterId: this.currentChapter.id,
        branches: Array.from(this.completedBranches)
      }
    }));
    
    // Reset for next chapter
    this.completedBranches.clear();
  }

  // Animation and Effects
  animateTextReveal(textElement) {
    const textNodes = textElement.querySelectorAll('p');
    textNodes.forEach((node, index) => {
      node.style.opacity = '0';
      node.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        node.style.transition = 'all 0.8s ease-out';
        node.style.opacity = '1';
        node.style.transform = 'translateY(0)';
      }, index * 500);
    });
  }

  startChapterBreathingAnimation(pattern) {
    const breathCircle = document.getElementById('chapter-breath-circle');
    if (!breathCircle) return;
    
    // Apply breathing pattern animation
    breathCircle.classList.add(`breath-pattern-${pattern}`);
  }

  showExplorationFeedback(hotspot) {
    // Create temporary feedback element
    const feedback = document.createElement('div');
    feedback.className = 'exploration-feedback';
    feedback.textContent = hotspot.description;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
      feedback.remove();
    }, 3000);
  }

  showFragmentContent(fragment) {
    // Show detailed fragment content
    const modal = document.createElement('div');
    modal.className = 'fragment-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <h3>${fragment.label}</h3>
        <p>${fragment.description}</p>
        <button class="close-modal">Continue</button>
      </div>
    `;
    
    modal.querySelector('.close-modal').addEventListener('click', () => {
      modal.remove();
    });
    
    document.body.appendChild(modal);
  }

  updateScenePerspective(viewpoint) {
    // Update scene styling for new perspective
    const sceneDisplay = document.getElementById('scene-display');
    if (sceneDisplay) {
      sceneDisplay.className = `scene-display perspective-${viewpoint.id}`;
    }
  }

  showCharacterContent(character) {
    // Show character-specific narrative
    const sceneText = document.getElementById('scene-text');
    if (sceneText) {
      const characterText = document.createElement('div');
      characterText.className = 'character-focus';
      characterText.innerHTML = `
        <h4>${character.name}</h4>
        <p>${character.role}</p>
      `;
      
      sceneText.appendChild(characterText);
    }
  }

  startChapterBehaviors(chapter) {
    // Start chapter-specific behaviors based on scene type
    switch (chapter.sceneType) {
      case 'immersive360':
        this.enable360Navigation();
        break;
      case 'dreamlike':
        this.enableDreamEffects();
        break;
      case 'digital':
        this.enableDigitalInterface();
        break;
    }
  }

  enable360Navigation() {
    // Enable 360-degree scene navigation
    console.log('🌐 360° navigation enabled');
  }

  enableDreamEffects() {
    // Enable dream-like visual effects
    console.log('💭 Dream effects enabled');
  }

  enableDigitalInterface() {
    // Enable digital interface elements
    console.log('💻 Digital interface enabled');
  }

  // Mode-specific settings
  applyModeSettings(settings) {
    if (settings.autoProgress) {
      this.enableAutoProgress();
    }
    
    if (settings.editMode) {
      this.enableEditMode();
    }
    
    if (settings.guidedNarration) {
      this.enableGuidedNarration();
    }
  }

  enableAutoProgress() {
    // Auto-progress through chapters in observer mode
    console.log('⏭️ Auto-progress enabled');
  }

  enableEditMode() {
    // Enable editing capabilities in creator mode
    console.log('✏️ Edit mode enabled');
  }

  enableGuidedNarration() {
    // Enable guided narration in empathy mode
    console.log('🗣️ Guided narration enabled');
  }

  applyAccessibilityFeatures(accessibility) {
    // Apply chapter-specific accessibility features
    if (accessibility.auslan) {
      this.loadAUSLANForChapter();
    }
    
    if (accessibility.audioDescription) {
      this.loadAudioDescriptionForChapter(accessibility.audioDescription);
    }
    
    if (accessibility.captions) {
      this.loadCaptionsForChapter(accessibility.captions);
    }
  }

  loadAUSLANForChapter() {
    // Load AUSLAN video for current chapter
    console.log('🤟 Loading AUSLAN interpretation');
  }

  loadAudioDescriptionForChapter(description) {
    // Load audio description for current chapter
    console.log('🔊 Loading audio description:', description);
  }

  loadCaptionsForChapter(captions) {
    // Load captions for current chapter
    console.log('💬 Loading captions:', captions);
  }

  handleResize() {
    // Handle responsive adjustments
    const sceneDisplay = document.getElementById('scene-display');
    if (sceneDisplay && window.innerWidth <= 768) {
      sceneDisplay.classList.add('mobile-layout');
    } else if (sceneDisplay) {
      sceneDisplay.classList.remove('mobile-layout');
    }
  }

  // Public API
  getCurrentChapter() {
    return this.currentChapter;
  }

  getCompletedBranches() {
    return Array.from(this.completedBranches);
  }

  getChapterProgress() {
    if (!this.currentChapter) return 0;
    
    const totalBranches = this.currentChapter.branches?.length || 1;
    const completed = this.completedBranches.size;
    
    return (completed / totalBranches) * 100;
  }
}