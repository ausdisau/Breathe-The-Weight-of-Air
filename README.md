# Breathe: The Weight of Air - Interactive Prototype

> *An immersive, accessible digital memoir exploring disability, family, and resilience through participatory storytelling.*

## 🫁 Overview

This interactive prototype transforms "Breathe: The Weight of Air" into a participatory cinematic memoir that adapts to each viewer's emotional responses and breathing patterns. The experience blends storytelling, technology, and emotional resonance while ensuring comprehensive accessibility.

## ✨ Key Features

### 🎭 **Adaptive Experience Modes**
- **Empathy Mode**: Guided experience with emotional feedback narration
- **Observer Mode**: Cinematic flow with automatic progression  
- **Creator Mode**: Non-linear assembly with editable elements

### 🫁 **Breathing Synchronization**
- Real-time breathing calibration and pattern matching
- Adaptive breathing animations that respond to user rhythm
- Microphone-based breath detection (optional)
- Breathing patterns that reflect emotional states

### 🧠 **Emotion AI Recognition**
- Cursor movement and interaction pattern analysis
- Adaptive content based on detected emotional states
- Real-time emotional lighting and audio adjustments
- Personalized pacing based on user engagement

### ♿ **Comprehensive Accessibility**
- **AUSLAN Interpretation**: Australian Sign Language video overlay
- **Live Captions**: Real-time text captions for all audio content
- **Audio Descriptions**: Detailed narration of visual elements
- **Keyboard Navigation**: Full keyboard accessibility with shortcuts
- **High Contrast Mode**: Enhanced visibility options
- **Screen Reader Optimization**: ARIA labels and live regions
- **Motor Assistance**: Larger touch targets and simplified interactions

### 📖 **Interactive Story Structure**
- **20 Chapters** across 5 acts with branching narratives
- **Multiple Perspectives**: Switch between family members' viewpoints
- **Emotional Timeline**: Visual progress through emotional journey
- **Interactive Scenes**: Exploration, reconstruction, and perspective-shifting
- **Branching Choices**: User decisions influence narrative flow

### 🎵 **Adaptive Audio System**
- Dynamic ambient soundscapes based on emotional state
- Procedural audio generation for missing assets
- Environmental noise adaptation
- Breathing-synchronized audio layers
- Emotion-responsive musical tones

### 💾 **BreathPrint System**
- Personalized emotional signatures stored as `BreathPrint.json`
- Interaction pattern analysis and user insights
- Session replay and comparison capabilities
- Anonymized data export for research
- Downloadable personal journey records

## 🚀 Getting Started

### Prerequisites
- Modern web browser with Web Audio API support
- Optional: Microphone access for breath detection
- Optional: Webcam for advanced emotion detection

### Installation

1. **Clone or download** this repository
2. **Navigate** to the project directory
3. **Start a local server**:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have live-server installed)
   npx live-server
   
   # Using PHP
   php -S localhost:8000
   ```
4. **Open your browser** and navigate to `http://localhost:8000`

### First Run

1. **Calibration**: The app will guide you through breathing calibration
2. **Mode Selection**: Choose your preferred experience mode
3. **Accessibility Setup**: Enable any needed accessibility features
4. **Begin Journey**: Start with Chapter 1 or continue from saved progress

## 🎮 User Controls

### Keyboard Shortcuts
- `Ctrl/Cmd + ←/→`: Navigate between chapters
- `Alt + A`: Toggle AUSLAN interpretation
- `Alt + C`: Toggle captions
- `Alt + D`: Toggle audio description
- `Alt + H`: Toggle high contrast mode
- `Alt + L`: Toggle large text
- `F1`: Show help and accessibility guide
- `Escape`: Close modals/return to main view
- `Tab`: Navigate between interactive elements
- `Enter/Space`: Activate buttons and interactions

### Mouse/Touch Interactions
- **Click chapters** in sidebar to navigate
- **Click timeline markers** to jump to emotional peaks
- **Explore hotspots** in scenes for deeper content
- **Select story branches** to influence narrative direction
- **Click breathing indicator** for manual synchronization

## 🏗️ Architecture

### Core Components

```
js/
├── core/
│   ├── app.js              # Main application controller
│   └── data-model.js       # Story structure and user data
├── interface/
│   ├── navigation.js       # Chapter selection and timeline
│   └── breathing.js        # Breathing calibration and sync
├── accessibility/
│   └── accessibility-manager.js  # AUSLAN, captions, audio descriptions
├── emotion/
│   └── emotion-ai.js       # Emotion detection and adaptation
├── audio/
│   └── adaptive-audio.js   # Dynamic audio mixing
├── chapters/
│   └── chapter-manager.js  # Chapter content and interactions
└── utils/
    └── breathprint.js      # Personal data and insights
```

### Data Flow

1. **User Interaction** → Emotion AI Analysis
2. **Emotion Detection** → Audio/Visual Adaptation  
3. **Breathing Patterns** → Synchronization Feedback
4. **Chapter Progress** → BreathPrint Recording
5. **Accessibility Needs** → Interface Adaptation

## 📊 Chapter Structure

### Act I: Formation and Collapse (Chapters 1-5)
- Jax's life before the incident
- The assault and immediate aftermath
- Family crisis response

### Act II: Descent and Reflection (Chapters 6-10)
- Coma consciousness exploration
- Family vigil and individual processing
- Medical reality and spiritual journey

### Act III: Reconstruction and Conflict (Chapters 11-15)
- Awakening and new reality
- Digital advocacy emergence
- Family dynamics under strain

### Act IV: Integration (Chapters 16-18)
- Adaptive family rhythms
- Thriving beyond survival
- Community impact

### Act V: Legacy (Chapters 19-20)
- Reflection on the journey
- Ongoing resilience and growth

## 🎨 Customization

### Adding New Chapters
1. Update `CHAPTERS` array in `data-model.js`
2. Add chapter content in `chapter-manager.js`
3. Create corresponding visual and audio assets
4. Update accessibility resources

### Modifying Emotions
1. Add new emotion to `EMOTION_STATES` in `data-model.js`
2. Update emotion detection thresholds in `emotion-ai.js`
3. Add corresponding audio profiles in `adaptive-audio.js`
4. Create visual styling in CSS

### Accessibility Extensions
1. Add new features to `accessibility-manager.js`
2. Update UI controls in HTML
3. Add keyboard shortcuts and ARIA labels
4. Test with assistive technologies

## 🔧 Technical Specifications

### Browser Compatibility
- **Chrome/Edge**: Full support including Web Audio API
- **Firefox**: Full support with some audio limitations
- **Safari**: Supported with user interaction requirements
- **Mobile**: Responsive design with touch optimizations

### Performance
- **Lazy Loading**: Chapters load on-demand
- **Audio Streaming**: Adaptive bitrate for network conditions
- **Memory Management**: Automatic cleanup of unused resources
- **Battery Optimization**: Reduced processing when tab inactive

### Privacy & Data
- **Local Storage**: All personal data stored locally
- **No Tracking**: No external analytics or tracking
- **Export Control**: Users control their data export
- **Anonymization**: Research exports are fully anonymized

## 📱 Responsive Design

### Desktop (1024px+)
- Full sidebar navigation
- Large breathing visualizations
- Multi-column chapter layouts
- Advanced interaction modes

### Tablet (768px - 1023px)
- Collapsible navigation
- Adapted breathing interfaces
- Touch-optimized interactions
- Simplified multi-perspective views

### Mobile (320px - 767px)
- Drawer navigation
- Simplified breathing indicators
- Single-column layouts
- Large touch targets

## 🧪 Testing & Quality Assurance

### Accessibility Testing
- Screen reader compatibility (NVDA, JAWS, VoiceOver)
- Keyboard-only navigation
- High contrast mode verification
- Motor impairment accommodations

### Performance Testing
- Load time optimization
- Memory usage monitoring
- Battery impact assessment
- Network condition adaptation

### User Experience Testing
- Emotion detection accuracy
- Breathing synchronization effectiveness
- Narrative flow and engagement
- Accessibility feature usability

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create feature branches for new development
3. Follow existing code patterns and documentation
4. Test accessibility features thoroughly
5. Submit pull requests with detailed descriptions

### Accessibility Guidelines
- Follow WCAG 2.1 AA standards
- Test with multiple assistive technologies
- Provide alternative interaction methods
- Include comprehensive ARIA labeling

### Content Guidelines
- Maintain respectful disability representation
- Ensure cultural sensitivity in all content
- Provide content warnings where appropriate
- Support multiple language options

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Disability Community**: For guidance on authentic representation
- **Accessibility Experts**: For inclusive design consultation  
- **Audio Engineers**: For adaptive sound design techniques
- **User Experience Researchers**: For emotion detection methodologies
- **Family Stories**: For inspiring authentic narrative elements

## 📞 Support & Feedback

### Accessibility Issues
If you encounter accessibility barriers, please report them with:
- Browser and assistive technology details
- Specific interaction that failed
- Expected vs. actual behavior
- Screenshots or recordings if possible

### Technical Support
For technical issues:
- Check browser console for error messages
- Verify microphone/audio permissions
- Try different browsers or devices
- Clear browser cache and local storage

### Content Feedback
For narrative or content suggestions:
- Respectful disability representation
- Cultural sensitivity improvements
- Additional accessibility features
- User experience enhancements

---

## 🌟 Vision Statement

*"Breathe: The Weight of Air" reimagines digital storytelling as a collaborative, accessible art form. Every breath, every interaction, every moment of connection becomes part of a larger narrative about resilience, family, and the profound weight of simply being alive. Through technology that adapts to human emotion and need, we create not just a story to be consumed, but a journey to be lived—together.*

---

*Built with ❤️ for accessibility, inclusion, and the power of shared human experience.*