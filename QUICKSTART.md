# Quick Start Guide: Breathe – Interactive Prototype

## ⚡ Get Started in 3 Minutes

### Option 1: Open Directly in Browser (Easiest)

1. **Locate the files** – Find the `index.html` file in your file explorer
2. **Double-click** – Opens directly in your default web browser
3. **Begin your journey** – Follow the breathing calibration and choose your mode

That's it! No installation required.

---

### Option 2: Using a Local Server (Recommended for Development)

#### If you have Python installed:

```bash
# Navigate to project folder
cd /path/to/breathe-prototype

# Start server
python -m http.server 8000

# Open browser to: http://localhost:8000
```

#### If you have Node.js installed:

```bash
# Navigate to project folder
cd /path/to/breathe-prototype

# Install dependencies (first time only)
npm install

# Start server
npm run dev

# Browser opens automatically
```

---

## 🎮 How to Use

### 1. Breathing Calibration (30 seconds)

- **What you'll see:** A glowing circle that expands and contracts
- **What to do:** Follow the circle's rhythm with your breath
  - Circle expands → Breathe IN
  - Circle contracts → Breathe OUT
- **Purpose:** Synchronizes you with the narrative's pacing

### 2. Choose Your Journey Mode

Three ways to experience the story:

| Mode | Experience | Best For |
|------|------------|----------|
| **💙 Empathy** | Guided with emotional feedback | First-time viewers, deep engagement |
| **👁️ Observer** | Cinematic auto-play | Relaxed viewing, artistic appreciation |
| **✨ Creator** | Non-linear exploration | Multiple playthroughs, creative experimentation |

**Recommendation:** Start with **Empathy Mode** for the full experience.

---

### 3. Navigate the Story

#### Main Controls:

- **Chapter List (Left Sidebar)**
  - Click any unlocked chapter to jump to it
  - Locked chapters appear grayed out
  - Complete previous chapters to unlock new ones

- **Branch Decisions**
  - When choices appear, click your preferred option
  - Choices affect your emotional signature
  - No wrong answers—every path is valid

- **Perspective Switching**
  - Floating icons in top-right show available viewpoints
  - Click to experience scene from different character's perspective
  - Available in multi-perspective chapters

#### Keyboard Shortcuts:

- `→` Arrow Right – Next chapter
- `←` Arrow Left – Previous chapter
- `Esc` – Close menus
- `Ctrl+E` – Export your BreathPrint

---

### 4. Accessibility Features

Located in the bottom toolbar:

| Button | Feature | Description |
|--------|---------|-------------|
| **CC** | Captions | Text display of spoken content |
| **🤟** | AUSLAN | Sign language interpretation (prototype) |
| **🔊** | Audio Description | Narrated visual information |
| **⛶** | Fullscreen | Immersive full-screen mode |

**Toggle any feature on/off** – Your preferences save automatically.

---

### 5. Understanding Your BreathPrint

#### What is a BreathPrint?

Your unique emotional signature generated through:
- Time spent on each chapter
- Choices you make
- How you interact with content
- Your engagement patterns

#### Where to Find It:

1. **Real-time display:** Bottom-right shows current empathy score
2. **Timeline graph:** Left sidebar visualizes your emotional journey
3. **Export function:** Press `Ctrl+E` to download as JSON file

#### What's Tracked (All stored locally on your device):

✅ Completed chapters  
✅ Branch decisions  
✅ Perspective switches  
✅ Time spent per scene  
✅ Interaction frequency  
✅ Accessibility preferences  

❌ NOT tracked: Personal information, camera, microphone (unless you grant permission for optional features)

---

## 🗺️ Story Structure Overview

### Acts & Chapters

**Act I: Formation and Collapse** (Chapters 1-5)
- Jax's life before the assault
- The traumatic event
- Entering a coma

**Act II: Descent and Reflection** (Chapters 6-10)
- Family perspectives in the ICU
- Medical diagnosis
- First awakening

**Act III: Reconstruction and Conflict** (Chapters 11-15)
- Rehabilitation challenges
- Finding online community
- Family tensions

**Act IV: Integration** (Chapters 16-18)
- Advocacy and empowerment
- Adaptive expression
- New forms of movement

**Act V: Legacy** (Chapters 19-20)
- Reflection on breath and existence
- Personalized ending montage

**Total Experience Time:** 30-60 minutes (varies by mode and choices)

---

## 💡 Tips for Best Experience

### For First-Time Viewers:

1. **Use headphones** – Audio cues enhance immersion (when implemented)
2. **Allow time** – Don't rush; let scenes breathe
3. **Follow your instincts** – Choose branches that resonate with you
4. **Enable accessibility** – Try different features to see what helps
5. **Breathe with the experience** – Notice the breathing indicator in the bottom-left

### For Multiple Playthroughs:

1. **Try different modes** – Each offers unique perspective
2. **Make opposite choices** – Explore alternative branches
3. **Switch perspectives** – See scenes through different characters' eyes
4. **Compare BreathPrints** – Export after each playthrough to see differences
5. **Use Creator Mode** – Build your own montage

---

## ❓ Troubleshooting

### The page won't load

**Fix:** Open in a modern browser (Chrome, Firefox, Safari, Edge)
- Minimum versions: Chrome 90+, Firefox 88+, Safari 14+

### Chapters won't unlock

**Fix:** Complete previous chapters first, or enable developer mode:
1. Open browser console (F12)
2. Type: `breatheApp.breathPrint.profile.completedChapters = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]`
3. Press Enter
4. Refresh page

### My BreathPrint disappeared

**Fix:** Check if browser cleared localStorage
- BreathPrints save locally
- Export regularly with `Ctrl+E` to back up
- Re-import not yet implemented in prototype

### Breathing animation is choppy

**Fix:** Close other browser tabs/applications
- Requires smooth 60fps animation
- Check CPU usage in task manager

### Audio/video not working

**Note:** This prototype focuses on interaction flow
- Full audio implementation planned for production
- Media elements are placeholders
- AUSLAN video requires integration with live interpreter service

---

## 🎯 What to Expect (Prototype Limitations)

### ✅ Fully Functional:
- Chapter navigation
- Branching decisions
- Emotional tracking
- BreathPrint generation
- Accessibility toggles (UI)
- Timeline visualization
- Mode selection
- Keyboard controls

### 🚧 Placeholder/Limited:
- Audio tracks (silence or placeholder)
- AUSLAN video (UI only)
- 360° scene rotation (static viewport)
- Biofeedback integration (no hardware)
- Multi-user sync (single-player only)

### 📋 Planned for Full Version:
- Professional audio mixing
- Live AUSLAN interpretation
- VR/AR compatibility
- Wearable device integration
- Cloud sync (opt-in)
- Community features
- Advanced analytics

---

## 📱 Mobile & Touch Devices

### Supported Gestures:
- **Tap** – Select chapters, branches, buttons
- **Swipe** – Navigate chapters (in development)
- **Pinch** – Zoom (accessibility feature)
- **Long press** – Show chapter details

### Best Practices:
- Use landscape orientation for best experience
- Ensure stable internet (if hosting remotely)
- Enable "Do Not Disturb" for immersion

---

## 🌐 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Firefox | ✅ Full | Recommended |
| Safari | ✅ Full | iOS 14+ |
| Edge | ✅ Full | Chromium-based |
| Opera | ✅ Full | Chromium-based |
| IE11 | ❌ None | Not supported |

---

## 📚 Additional Resources

- **Full Documentation:** See [README.md](README.md)
- **Technical Guide:** See [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)
- **License:** See [LICENSE](LICENSE)

---

## 🤝 Feedback & Support

### For Users:
- This is a functional prototype demonstrating the interactive flow
- Your feedback helps shape the full production version
- Export your BreathPrint to share your unique journey

### For Developers:
- Open source contributions welcome
- See DEVELOPER_GUIDE.md for extension instructions
- Modular architecture allows easy customization

---

## 🌟 Remember

> *No two breaths are ever the same. Neither are two stories.*

Your journey through **Breathe: The Weight of Air** is uniquely yours. Every interaction, every choice, every moment of engagement becomes part of your personal BreathPrint—a digital testament to your emotional presence within this narrative space.

**Your story begins with a single breath.**

**Ready? Click `index.html` to begin.**

---

*Last updated: 2025-10-20*
