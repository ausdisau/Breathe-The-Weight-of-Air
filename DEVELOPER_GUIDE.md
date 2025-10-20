# Developer Guide: Breathe – Interactive Prototype

## 🛠️ Technical Implementation Guide

### Architecture Overview

```
┌─────────────────────────────────────────────────┐
│           User Interface Layer (HTML/CSS)        │
├─────────────────────────────────────────────────┤
│                                                  │
│  ┌──────────────┐  ┌──────────────────────────┐ │
│  │ Calibration  │  │    Main Interface         │ │
│  │   Overlay    │  │  ┌────────────────────┐  │ │
│  │              │  │  │   Side Navigation   │  │ │
│  │  Breathing   │  │  │  - Chapter List     │  │ │
│  │  Animation   │  │  │  - Timeline Graph   │  │ │
│  │              │  │  └────────────────────┘  │ │
│  │  Mode Select │  │                          │ │
│  └──────────────┘  │  ┌────────────────────┐  │ │
│                    │  │  Central Viewport   │  │ │
│                    │  │  - Scene Content    │  │ │
│                    │  │  - Branch Options   │  │ │
│                    │  │  - POV Icons        │  │ │
│                    │  └────────────────────┘  │ │
│                    │                          │ │
│                    │  ┌────────────────────┐  │ │
│                    │  │    Bottom HUD       │  │ │
│                    │  │  - Accessibility    │  │ │
│                    │  │  - Emotion Tracker  │  │ │
│                    │  └────────────────────┘  │ │
│                    └──────────────────────────┘ │
├─────────────────────────────────────────────────┤
│          Application Logic Layer (main.js)       │
│                                                  │
│  ┌──────────────────────────────────────────┐   │
│  │      BreathePrototype Class              │   │
│  │                                          │   │
│  │  • State Management                      │   │
│  │  • Chapter Navigation                    │   │
│  │  • Branch Logic                          │   │
│  │  • Emotion Tracking                      │   │
│  │  • BreathPrint Management                │   │
│  │  • Accessibility Controls                │   │
│  │  • Event Handling                        │   │
│  └──────────────────────────────────────────┘   │
├─────────────────────────────────────────────────┤
│              Data Layer                          │
│                                                  │
│  ┌───────────────┐  ┌────────────────────────┐  │
│  │ scenes.json.js│  │     config.js          │  │
│  │               │  │                        │  │
│  │ • 20 Chapters │  │ • App Configuration    │  │
│  │ • Metadata    │  │ • Mode Settings        │  │
│  │ • Branches    │  │ • Accessibility Opts   │  │
│  │ • Emotions    │  │ • Default BreathPrint  │  │
│  └───────────────┘  └────────────────────────┘  │
│                                                  │
│  ┌──────────────────────────────────────────┐   │
│  │    localStorage (BreathPrint.json)       │   │
│  │  • User Progress                         │   │
│  │  • Emotional Signature                   │   │
│  │  • Interaction Patterns                  │   │
│  └──────────────────────────────────────────┘   │
└─────────────────────────────────────────────────┘
```

---

## 📦 Core Components

### 1. BreathePrototype Class

**Location:** `main.js`

**Responsibilities:**
- Application initialization
- State management
- Scene rendering
- User interaction handling
- Data persistence

**Key Methods:**

```javascript
// Initialization
init()                          // Bootstrap application
startCalibration()              // Begin breathing sequence
showModeSelection()             // Display mode choices

// Navigation
loadChapter(chapterId)          // Load and render a chapter
renderChapterList()             // Update sidebar navigation
isChapterUnlocked(chapterId)    // Check unlock status

// Interaction
selectBranch(branch)            // Handle branch selection
switchPerspective(pov)          // Change POV
completeChapter(chapterId)      // Mark chapter as done

// Emotion & Tracking
updateEmotionScore(amount)      // Increment emotion value
startInteractionTracking()      // Monitor user behavior
updateEmotionDisplay()          // Update UI meter

// Visual
applyEmotionalTheme(emotion)    // Change color scheme
renderBranches(branches)        // Display decision points
renderPerspectives(chapter)     // Show POV icons

// Data Management
loadBreathPrint()               // Load from localStorage
saveBreathPrint()               // Persist to localStorage
exportBreathPrint()             // Download JSON file
```

---

### 2. Scene Metadata System

**Location:** `scenes.json.js`

**Structure:**

```javascript
{
    chapters: [
        {
            id: Number,              // Unique identifier (1-20)
            title: String,           // Chapter name
            act: String,             // Act number ("I"-"V")
            emotion: String,         // Emotion tag for theming
            pov: String,             // Point of view character
            description: String,     // Scene description
            content: String,         // Main narrative text
            branches: Array,         // Available choices
            interactionType: String, // Interaction mode
            emotionalWeight: Float,  // 0.0-1.0 intensity
            unlocked: Boolean        // Initial unlock state
        }
    ],
    emotionColors: Object,      // Emotion -> color mapping
    acts: Array                 // Act structure metadata
}
```

**Branch Object:**

```javascript
{
    id: String,          // Unique branch identifier
    label: String,       // Button text
    target: Number,      // Target chapter ID
    pov: String,         // Optional POV change
    requiresSync: Bool,  // Requires breath sync
    requiresMic: Bool    // Requires microphone
}
```

---

### 3. Configuration System

**Location:** `config.js`

**Sections:**

1. **App Metadata** – Version, title, author
2. **Modes** – Empathy, Observer, Creator settings
3. **Timing** – Animation durations, auto-progress delays
4. **Accessibility** – Feature toggles and preferences
5. **Emotion Tracking** – Scoring algorithm weights
6. **BreathPrint** – Data tracking configuration
7. **Visual Effects** – Lighting, particles, post-processing
8. **Audio** – Volume levels, adaptive mixing
9. **Branching** – Unlock logic, progress saving
10. **Developer** – Debug options, skip flags
11. **UI** – Theme, animations, display options

---

## 🔧 Extending the Prototype

### Adding a New Chapter

**Step 1:** Add to `scenes.json.js`

```javascript
{
    id: 21,
    title: "New Chapter",
    act: "V",
    emotion: "custom_emotion",
    pov: "Jax",
    description: "Chapter description",
    content: "Narrative text here...",
    branches: [
        { id: "21a", label: "Choice A", target: 22 },
        { id: "21b", label: "Choice B", target: 22 }
    ],
    interactionType: "narrative",
    emotionalWeight: 0.6,
    unlocked: false
}
```

**Step 2:** Add emotion color (if new)

```javascript
emotionColors: {
    // ... existing colors
    custom_emotion: "#abc123"
}
```

**Step 3:** Update timeline scrubber

```html
<!-- In index.html -->
<input type="range" id="timeline-scrubber" min="0" max="21" value="0" step="1">
```

---

### Creating Custom Interaction Types

**Example: "PuzzleInteraction"**

**Step 1:** Define in scene metadata

```javascript
{
    id: 15,
    // ... other properties
    interactionType: "puzzle",
    puzzleConfig: {
        type: "sliding",
        difficulty: "medium",
        completionTarget: 16
    }
}
```

**Step 2:** Implement handler in `main.js`

```javascript
loadChapter(chapterId) {
    // ... existing code
    
    if (chapter.interactionType === 'puzzle') {
        this.renderPuzzle(chapter.puzzleConfig);
    }
}

renderPuzzle(config) {
    const puzzleContainer = document.createElement('div');
    puzzleContainer.className = 'puzzle-container';
    // Implement puzzle logic
    this.elements.sceneMedia.appendChild(puzzleContainer);
}
```

**Step 3:** Style in `styles.css`

```css
.puzzle-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin: 20px auto;
    max-width: 400px;
}
```

---

### Adding Biofeedback Integration

**Example: Heart Rate Monitor**

**Step 1:** Request device permission

```javascript
async connectHeartRateMonitor() {
    try {
        const device = await navigator.bluetooth.requestDevice({
            filters: [{ services: ['heart_rate'] }]
        });
        
        const server = await device.gatt.connect();
        const service = await server.getPrimaryService('heart_rate');
        const characteristic = await service.getCharacteristic('heart_rate_measurement');
        
        characteristic.addEventListener('characteristicvaluechanged', (event) => {
            const heartRate = event.target.value.getUint8(1);
            this.processHeartRate(heartRate);
        });
        
        await characteristic.startNotifications();
    } catch (error) {
        console.error('Heart rate monitor connection failed:', error);
    }
}
```

**Step 2:** Process biometric data

```javascript
processHeartRate(bpm) {
    // Adjust emotion score based on heart rate
    const baselineBPM = 70;
    const deviation = Math.abs(bpm - baselineBPM);
    
    if (deviation > 20) {
        // Elevated emotional response
        this.updateEmotionScore(5);
    }
    
    // Store in BreathPrint
    this.breathPrint.biometricData = this.breathPrint.biometricData || [];
    this.breathPrint.biometricData.push({
        timestamp: Date.now(),
        chapterId: this.currentChapter,
        heartRate: bpm
    });
}
```

---

### Implementing Audio System

**Example: Adaptive Ambient Soundscape**

**Step 1:** Create audio manager

```javascript
class AudioManager {
    constructor() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.tracks = {};
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
    }
    
    loadTrack(name, url) {
        return fetch(url)
            .then(response => response.arrayBuffer())
            .then(arrayBuffer => this.audioContext.decodeAudioData(arrayBuffer))
            .then(audioBuffer => {
                this.tracks[name] = audioBuffer;
            });
    }
    
    play(name, options = {}) {
        const source = this.audioContext.createBufferSource();
        source.buffer = this.tracks[name];
        
        const gainNode = this.audioContext.createGain();
        gainNode.gain.value = options.volume || 1.0;
        
        source.connect(gainNode);
        gainNode.connect(this.masterGain);
        
        source.loop = options.loop || false;
        source.start(0);
        
        return source;
    }
    
    fadeTrack(trackName, targetVolume, duration) {
        // Implement cross-fade logic
    }
}
```

**Step 2:** Integrate with chapters

```javascript
initAudio() {
    this.audioManager = new AudioManager();
    
    // Load ambient tracks
    this.audioManager.loadTrack('calm', 'assets/audio/calm_ambient.mp3');
    this.audioManager.loadTrack('tension', 'assets/audio/tension_ambient.mp3');
}

applyEmotionalTheme(emotion) {
    // ... existing visual theme code
    
    // Audio theme
    if (emotion === 'peace' || emotion === 'joy') {
        this.audioManager.fadeTrack('calm', 0.5, 2000);
    } else if (emotion === 'trauma' || emotion === 'conflict') {
        this.audioManager.fadeTrack('tension', 0.5, 2000);
    }
}
```

---

## 🧪 Testing Scenarios

### Manual Testing Checklist

**Calibration Flow:**
- [ ] Breathing animation syncs with text
- [ ] 3 cycles complete before mode selection
- [ ] Mode buttons are clickable
- [ ] Smooth transition to main interface

**Navigation:**
- [ ] Chapter 1 loads automatically
- [ ] Sidebar displays all 20 chapters
- [ ] Locked chapters are grayed out
- [ ] Click unlocked chapter navigates correctly
- [ ] Timeline scrubber updates chapter
- [ ] Keyboard arrows navigate chapters

**Branching:**
- [ ] Branch buttons appear when available
- [ ] Clicking branch navigates to target
- [ ] Branch choice recorded in BreathPrint
- [ ] Emotion score updates on branch selection

**Emotion Tracking:**
- [ ] Cursor movement increases emotion score
- [ ] Clicking increases emotion score
- [ ] Emotion meter updates visually
- [ ] Score decays over time
- [ ] Score persists in BreathPrint

**Accessibility:**
- [ ] Caption toggle works
- [ ] AUSLAN toggle works
- [ ] Audio description toggle works
- [ ] Fullscreen toggle works
- [ ] Settings persist across sessions

**BreathPrint:**
- [ ] Data saves to localStorage
- [ ] Completed chapters tracked
- [ ] Emotional signature recorded
- [ ] Ctrl+E exports JSON
- [ ] Export includes all tracked data

**Responsive Design:**
- [ ] Desktop layout (1920x1080)
- [ ] Tablet layout (768x1024)
- [ ] Mobile layout (375x667)
- [ ] Sidebar collapses on mobile
- [ ] Touch interactions work

---

## 🐛 Common Issues & Solutions

### Issue: Chapters not unlocking

**Cause:** Progressive unlock logic requires previous chapter completion

**Solution:**
```javascript
// In config.js, set:
developer: {
    unlockAllChapters: true
}
```

### Issue: BreathPrint not saving

**Cause:** localStorage quota exceeded or disabled

**Solution:**
```javascript
// Check localStorage availability
if (typeof Storage !== "undefined") {
    // Use localStorage
} else {
    // Fallback to session storage or in-memory
    this.breathPrint = { ...DEFAULT_BREATHPRINT };
}
```

### Issue: Emotion timeline not rendering

**Cause:** Canvas not properly initialized

**Solution:**
```javascript
// Ensure canvas exists and has context
const canvas = this.elements.emotionTimeline;
if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    // ... rendering code
}
```

---

## 🚀 Performance Optimization

### Recommendations

1. **Lazy Load Assets**
   ```javascript
   async loadChapterAssets(chapterId) {
       const chapter = SCENES_DATA.chapters.find(c => c.id === chapterId);
       if (chapter.mediaUrl) {
           await this.preloadImage(chapter.mediaUrl);
       }
   }
   ```

2. **Throttle Interaction Tracking**
   ```javascript
   let lastUpdate = 0;
   document.addEventListener('mousemove', (e) => {
       const now = Date.now();
       if (now - lastUpdate > 100) {
           this.trackCursorMovement(e);
           lastUpdate = now;
       }
   });
   ```

3. **Use RequestAnimationFrame for Animations**
   ```javascript
   animateBreathingCircle() {
       requestAnimationFrame(() => {
           // Update animation
           this.animateBreathingCircle();
       });
   }
   ```

4. **Debounce BreathPrint Saves**
   ```javascript
   debouncedSave = debounce(() => {
       this.saveBreathPrint();
   }, 2000);
   ```

---

## 📚 API Reference

### BreathePrototype Class API

#### Constructor
```javascript
new BreathePrototype()
```
Creates new instance and initializes application.

#### Methods

**Navigation**
```javascript
loadChapter(chapterId: Number): void
selectBranch(branch: Object): void
completeChapter(chapterId: Number): void
```

**Emotion Tracking**
```javascript
updateEmotionScore(amount: Number): void
startInteractionTracking(): void
updateEmotionDisplay(): void
```

**BreathPrint Management**
```javascript
loadBreathPrint(): Object
saveBreathPrint(): void
exportBreathPrint(): void
```

**Accessibility**
```javascript
toggleAccessibilityFeature(feature: String): void
```

#### Properties
```javascript
currentChapter: Number
currentMode: String
breathPrint: Object
emotionScore: Number
interactionData: Object
```

---

## 🎓 Educational Resources

### Related Technologies
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Web Bluetooth API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API)
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

### Accessibility Standards
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)

### Narrative Design
- Branching Narrative Patterns
- Interactive Storytelling Best Practices
- Emotional Arc Design

---

## 💡 Best Practices

1. **Always prioritize accessibility** – Design with, not for, disabled users
2. **Test with real users** – Especially from disability community
3. **Optimize for performance** – Smooth 60fps interactions
4. **Privacy first** – Local storage, user control over data
5. **Fail gracefully** – Provide fallbacks for unsupported features
6. **Document everything** – Clear comments, API docs, user guides

---

## 🔗 Useful Links

- [Main README](README.md) – User-facing documentation
- [Configuration Reference](config.js) – All configurable options
- [Scene Metadata Schema](scenes.json.js) – Data structure guide

---

*This developer guide is a living document. Contributions and improvements welcome.*
