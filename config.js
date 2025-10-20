// Configuration and Constants
const CONFIG = {
    // Application metadata
    app: {
        title: "Breathe: The Weight of Air",
        version: "1.0.0-prototype",
        author: "Interactive Narrative System"
    },

    // Interaction modes
    modes: {
        empathy: {
            id: "empathy",
            name: "Empathy Mode",
            description: "Guided experience with emotional feedback narration",
            features: {
                emotionalFeedback: true,
                guidedNavigation: true,
                adaptivePacing: true,
                contextualHelp: true
            }
        },
        observer: {
            id: "observer",
            name: "Observer Mode",
            description: "Cinematic flow; story progresses automatically",
            features: {
                autoProgress: true,
                minimalInteraction: true,
                cinematicTransitions: true,
                backgroundMusic: true
            }
        },
        creator: {
            id: "creator",
            name: "Creator Mode",
            description: "Non-linear assembly with editable sound and text overlays",
            features: {
                nonLinearNavigation: true,
                editableContent: true,
                customOverlays: true,
                exportFunction: true
            }
        }
    },

    // Timing configuration
    timing: {
        breathingCycles: 3, // Number of breathing cycles before mode selection
        breathingCycleDuration: 4000, // Duration of one breath cycle in ms
        sceneTransitionDuration: 600, // Fade transition duration in ms
        autoProgressDelay: 5000, // Auto-advance delay in observer mode
        typingSpeed: 30, // Typing animation speed in ms per character
        emotionUpdateInterval: 100 // How often to update emotion tracking
    },

    // Accessibility features
    accessibility: {
        captions: {
            enabled: false,
            fontSize: "1.2rem",
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            position: "bottom"
        },
        auslan: {
            enabled: false,
            position: "bottom-right",
            size: "small"
        },
        audioDescription: {
            enabled: false,
            verbosityLevel: "standard"
        },
        highContrast: false,
        reduceMotion: false,
        keyboardNavigation: true
    },

    // Emotion tracking configuration
    emotionTracking: {
        enabled: true,
        factors: {
            dwellTime: 0.3, // Weight of time spent on scene
            cursorSpeed: 0.2, // Weight of cursor movement analysis
            interactionRate: 0.3, // Weight of interaction frequency
            branchChoices: 0.2 // Weight of narrative choices
        },
        updateRate: 1000, // Update emotion score every second
        decayRate: 0.98 // Slow decay of emotion score over time
    },

    // BreathPrint system
    breathPrint: {
        enabled: true,
        filename: "BreathPrint.json",
        storage: "localStorage",
        trackingData: {
            emotionalSignature: true,
            interactionPatterns: true,
            branchingChoices: true,
            completedChapters: true,
            timeSpent: true,
            accessibilityPreferences: true
        },
        privacy: {
            anonymized: true,
            localOnly: true,
            exportable: true
        }
    },

    // Visual effects
    visualEffects: {
        adaptiveLighting: {
            enabled: true,
            emotionBasedColors: true,
            timeOfDayProgression: true
        },
        particleEffects: false,
        postProcessing: {
            bloom: true,
            vignette: true,
            colorGrading: true
        }
    },

    // Audio configuration
    audio: {
        enabled: true,
        ambientVolume: 0.3,
        musicVolume: 0.5,
        voiceVolume: 0.8,
        adaptiveMixing: true,
        environmentalAudio: true, // Use device microphone for ambient layering
        spatialAudio: false
    },

    // Branching logic
    branching: {
        unlockProgressive: true, // Chapters unlock as previous completed
        allowSkipping: false, // Prevent skipping in empathy mode
        saveProgress: true,
        multiplePlaythroughs: true,
        branchMemory: true // Remember previous choices in new playthrough
    },

    // Developer options
    developer: {
        debugMode: false,
        showMetadata: false,
        skipCalibration: false,
        unlockAllChapters: false,
        logEmotionTracking: false,
        exportBreathPrint: true
    },

    // UI preferences
    ui: {
        theme: "dark",
        animationsEnabled: true,
        compactMode: false,
        showChapterNumbers: true,
        showEmotionalTimeline: true,
        sideNavCollapsible: true
    }
};

// Default BreathPrint structure
const DEFAULT_BREATHPRINT = {
    version: "1.0.0",
    timestamp: null,
    userId: null, // Anonymous by default
    profile: {
        selectedMode: null,
        completedChapters: [],
        currentChapter: 1,
        totalTimeSpent: 0,
        sessionsCount: 0
    },
    emotionalSignature: {
        overallEmpathy: 0,
        chapterEmotions: {},
        peakMoments: [],
        emotionalArc: []
    },
    interactionPatterns: {
        avgDwellTime: 0,
        interactionRate: 0,
        preferredPacing: "medium",
        explorationStyle: "linear"
    },
    branchingChoices: {
        decisions: [],
        perspectiveSwitches: []
    },
    accessibilityPreferences: {
        captions: false,
        auslan: false,
        audioDescription: false,
        customSettings: {}
    },
    metadata: {
        createdAt: null,
        lastUpdated: null,
        platform: "web",
        deviceType: null
    }
};
