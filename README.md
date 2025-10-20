# Breathe: The Weight of Air – Interactive Prototype

> *A participatory cinematic memoir blending storytelling, technology, and emotional resonance*

## 🫁 Overview

**Breathe: The Weight of Air** is an interactive narrative prototype that transforms disability storytelling into an immersive, accessible, and participatory experience. This prototype demonstrates a functional navigation and branching system across a 20-chapter structure, featuring emotional tracking, adaptive interfaces, and personalized audience engagement.

---

## 🌟 Key Features

### Core Experience
- **Breathing Calibration System** – Opening sequence that synchronizes viewer breath with narrative pacing
- **Three Journey Modes:**
  - **Empathy Mode:** Guided experience with emotional feedback narration
  - **Observer Mode:** Cinematic flow with automatic progression
  - **Creator Mode:** Non-linear assembly with editable overlays

### Interactive Elements
- **20-Chapter Narrative Structure** – Five acts spanning formation, collapse, descent, reconstruction, and legacy
- **Branching Dialogue System** – User choices influence narrative path and perspective
- **Multi-POV Navigation** – Switch between Jax, Mia, Leila, and Renee's perspectives
- **Emotional Timeline Visualization** – Visual representation of emotional arc across chapters
- **Adaptive Color Theming** – Interface responds to emotional content of each scene

### Accessibility Features
- **Toggle-based Controls:**
  - Closed Captions (CC)
  - AUSLAN Sign Language Support
  - Audio Description
  - Fullscreen Mode
- **Keyboard Navigation** – Arrow keys for chapter navigation, Ctrl+E to export BreathPrint
- **Progressive Enhancement** – Core experience works without JavaScript, enhanced with interactivity

### Data & Personalization
- **BreathPrint System** – Generates unique emotional signature for each viewer
- **Interaction Tracking:**
  - Dwell time per chapter
  - Cursor movement patterns
  - Branch choices and perspective switches
  - Overall empathy score
- **Local Storage** – All data stored locally with privacy-first approach
- **Export Function** – Download personal BreathPrint.json memoir

---

## 📁 File Structure

```
/workspace/
├── index.html          # Main application interface
├── styles.css          # Complete styling and theming
├── main.js             # Core application logic
├── scenes.json.js      # 20-chapter scene metadata
├── config.js           # Configuration and constants
├── README.md           # This file
└── LICENSE             # License information
```

---

## 🚀 Getting Started

### Quick Start

1. **Open the prototype:**
   ```bash
   # Simply open index.html in a modern web browser
   open index.html
   ```

2. **Follow the calibration:**
   - Complete 3 breathing cycles
   - Select your journey mode (Empathy/Observer/Creator)

3. **Navigate the story:**
   - Use chapter list in sidebar
   - Click branch options to make choices
   - Switch perspectives with floating icons
   - Track your emotional engagement in real-time

### Development Server (Optional)

For testing with local development server:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server -p 8000

# Then visit: http://localhost:8000
```

---

## 🎛️ Interface Guide

### Main Interface Components

1. **Side Navigation (Left)**
   - Chapter list with unlock progression
   - Emotional timeline graph
   - Timeline scrubber for quick navigation

2. **Central Viewport**
   - Scene title and narrative content
   - Branch decision points
   - Perspective switching icons
   - Adaptive background lighting

3. **Bottom HUD**
   - Breathing indicator (synchronized animation)
   - Accessibility toggle buttons
   - Empathy tracker with visual meter
   - Chapter progress and timer

### Keyboard Shortcuts

- `→` – Next chapter
- `←` – Previous chapter
- `Esc` – Close sidebar/overlays
- `Ctrl+E` – Export BreathPrint

---

## 🧠 Technical Architecture

### Scene Metadata Structure

Each chapter includes:
```javascript
{
    id: 1,
    title: "Chapter Title",
    act: "I-V",
    emotion: "emotion_tag",
    pov: "Character",
    description: "Scene description",
    content: "Narrative text",
    branches: [
        { id: "branch_id", label: "Choice text", target: 2 }
    ],
    interactionType: "narrative|branching|breathSync|etc",
    emotionalWeight: 0.0-1.0,
    unlocked: true/false
}
```

### BreathPrint Data Model

The personalized emotional signature includes:
- **Profile:** Mode selection, completed chapters, time spent
- **Emotional Signature:** Overall empathy, chapter emotions, emotional arc
- **Interaction Patterns:** Dwell time, interaction rate, pacing preference
- **Branching Choices:** Decision history, perspective switches
- **Accessibility Preferences:** Toggle states, custom settings

### Emotion Tracking Algorithm

```javascript
emotionScore = 
    (dwellTime × 0.3) + 
    (cursorSpeed × 0.2) + 
    (interactionRate × 0.3) + 
    (branchChoices × 0.2)
```

---

## 🎨 Customization

### Developer Options

Edit `config.js` to customize:

```javascript
developer: {
    debugMode: false,           // Enable console logging
    skipCalibration: false,     // Skip breathing calibration
    unlockAllChapters: false,   // Unlock all chapters from start
    exportBreathPrint: true     // Enable BreathPrint export
}
```

### Visual Themes

Emotional color palette (customizable in `scenes.json.js`):
```javascript
emotionColors: {
    joy: "#81c784",
    trauma: "#f06292",
    peace: "#81c784",
    grief: "#8d6e63",
    // ... more emotions
}
```

---

## 📊 Chapter Structure

### Act I: Formation and Collapse (Chapters 1-5)
- The Dancer – Jax's kinetic past
- The Fracture – Assault reconstruction
- Collapse – Breath synchronization
- Void Drift – Coma state
- First Light – Mia's perspective

### Act II: Descent and Reflection (Chapters 6-10)
- ICU Symphony – 360° family perspectives
- Memory Fragments – Childhood flashbacks
- The Diagnosis – Medical reality
- Drowning Dreams – Subconscious fears
- Awakening – First consciousness

### Act III: Reconstruction and Conflict (Chapters 11-15)
- New Reality – Rehabilitation begins
- Digital Breath – Online community discovery
- Family Strain – Relationship tensions
- The Fight – Asserting independence
- Bridge – Reconciliation attempts

### Act IV-V: Integration and Legacy (Chapters 16-20)
- Finding Voice – Advocacy content creation
- Community – Disability solidarity
- New Movement – Adaptive expression
- Weight of Air – Reflection on existence
- Legacy – Personalized montage ending

---

## ♿ Accessibility Considerations

This prototype prioritizes accessibility through:

1. **Universal Design:** Interface usable by keyboard, mouse, or touch
2. **Semantic HTML:** Proper heading hierarchy and ARIA labels
3. **Configurable Preferences:** Save and restore accessibility settings
4. **Multiple Input Methods:** Breath sync alternatives for different abilities
5. **Content Warnings:** Emotional weight indicators and pause options
6. **Responsive Design:** Works on desktop, tablet, and mobile devices

---

## 🔮 Future Enhancements

### Planned Features
- [ ] Integration with wearable biofeedback devices (pulse oximeter, smart bands)
- [ ] Neural audio blending for adaptive soundscapes
- [ ] VR/AR compatibility for immersive 360° scenes
- [ ] Multi-language support with dynamic AUSLAN video
- [ ] Community sharing of BreathPrint emotional signatures
- [ ] Real-time multiplayer viewing with synchronized breathing
- [ ] AI-driven narrative adaptation based on emotional response

### Technical Roadmap
- [ ] Unreal Engine / Unity integration for 3D environments
- [ ] WebRTC for live AUSLAN interpreter connection
- [ ] Machine learning emotion recognition via webcam
- [ ] Backend API for optional cloud sync (opt-in)
- [ ] Progressive Web App (PWA) for offline capability

---

## 📝 Developer Notes

### Extending the Prototype

**Adding New Chapters:**
1. Add chapter object to `SCENES_DATA.chapters` array in `scenes.json.js`
2. Define branches, POV, and interaction type
3. Add emotion color if new emotion type
4. Update timeline scrubber max value

**Creating Custom Interaction Types:**
1. Add new `interactionType` in scene metadata
2. Implement handler in `main.js` `loadChapter()` method
3. Create corresponding UI components
4. Update accessibility notes

**Integrating External APIs:**
- Audio: Web Audio API for dynamic mixing
- Video: MediaRecorder for AUSLAN capture
- Biofeedback: Web Bluetooth API for wearables

---

## 🤝 Contributing

This is a prototype demonstration. For a full production implementation, consider:

1. **Performance Optimization**
   - Lazy loading for scene assets
   - Web Workers for background processing
   - Optimized canvas rendering

2. **Content Creation Pipeline**
   - CMS integration for non-technical editing
   - Asset management system
   - Localization workflow

3. **Testing & Validation**
   - Accessibility audits (WCAG 2.1 AA/AAA)
   - User testing with disabled community
   - Cross-browser compatibility checks

---

## 📄 License

See `LICENSE` file for details.

---

## 🌅 Vision Statement

*Breathe: The Weight of Air* transforms disability narratives from objects of observation into spaces of co-creation. Every breath, every interaction, every choice becomes part of a living story—one that adapts, responds, and evolves with each viewer's presence.

No two breaths are ever the same. Neither are two stories.

**Your BreathPrint is waiting to be written.**

---

## 📧 Contact & Support

For questions, feedback, or collaboration opportunities, this prototype serves as a foundation for further development. The modular architecture allows for expansion into VR, theatrical installations, educational platforms, and more.

*This project honors the lived experiences of disabled individuals and centers accessibility as design principle, not afterthought.*
