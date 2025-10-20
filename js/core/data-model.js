/**
 * Data Model for Breathe: The Weight of Air Interactive Prototype
 * Manages story structure, emotional states, and user interactions
 */

export const STORY_STRUCTURE = {
  acts: [
    {
      id: 'act-1',
      title: 'Formation and Collapse',
      chapters: [1, 2, 3, 4, 5],
      emotionalArc: 'descent',
      primaryEmotion: 'anxiety'
    },
    {
      id: 'act-2',
      title: 'Descent and Reflection',
      chapters: [6, 7, 8, 9, 10],
      emotionalArc: 'depth',
      primaryEmotion: 'grief'
    },
    {
      id: 'act-3',
      title: 'Reconstruction and Conflict',
      chapters: [11, 12, 13, 14, 15],
      emotionalArc: 'struggle',
      primaryEmotion: 'anxiety'
    },
    {
      id: 'act-4',
      title: 'Integration',
      chapters: [16, 17, 18],
      emotionalArc: 'growth',
      primaryEmotion: 'hope'
    },
    {
      id: 'act-5',
      title: 'Legacy',
      chapters: [19, 20],
      emotionalArc: 'resolution',
      primaryEmotion: 'calm'
    }
  ]
};

export const CHAPTERS = [
  // Act I: Formation and Collapse (Chapters 1-5)
  {
    id: 1,
    title: "Before the Fall",
    act: 1,
    emotion: "calm",
    pov: "jax",
    description: "Jax's life in motion - basketball, dreams, family warmth",
    sceneType: "freeRoam",
    interactionType: "exploration",
    branches: ["family-memory", "basketball-court", "future-dreams"],
    accessibility: {
      auslan: true,
      audioDescription: "Jax dribbling basketball in family backyard, golden hour lighting",
      captions: "Sound of basketball bouncing rhythmically"
    },
    breathingPattern: "steady",
    duration: 180
  },
  {
    id: 2,
    title: "The Weight Drops",
    act: 1,
    emotion: "anxiety",
    pov: "jax",
    description: "The assault - fragmented, non-linear reconstruction",
    sceneType: "fragmented",
    interactionType: "reconstruction",
    branches: ["witness-perspective", "jax-experience", "aftermath"],
    accessibility: {
      auslan: true,
      audioDescription: "Fragmented visuals, heavy breathing, disorientation",
      captions: "Breathing becomes labored and irregular"
    },
    breathingPattern: "irregular",
    duration: 240,
    triggerWarning: true
  },
  {
    id: 3,
    title: "Falling",
    act: 1,
    emotion: "grief",
    pov: "jax",
    description: "The moment of collapse, time slowing",
    sceneType: "linear",
    interactionType: "breathSync",
    branches: ["slow-motion", "family-rush"],
    accessibility: {
      auslan: true,
      audioDescription: "Slow motion fall, family voices becoming distant",
      captions: "Time seems to stretch, sounds become muffled"
    },
    breathingPattern: "slowing",
    duration: 120
  },
  {
    id: 4,
    title: "The Call",
    act: 1,
    emotion: "anxiety",
    pov: "mia",
    description: "Mia receives the phone call that changes everything",
    sceneType: "linear",
    interactionType: "perspective",
    branches: ["mia-shock", "hospital-rush"],
    accessibility: {
      auslan: true,
      audioDescription: "Phone ringing, Mia's face changing from joy to horror",
      captions: "Phone rings insistently, voice trembling with news"
    },
    breathingPattern: "rapid",
    duration: 150
  },
  {
    id: 5,
    title: "Gathering Storm",
    act: 1,
    emotion: "grief",
    pov: "family",
    description: "Family converges at the hospital, reality setting in",
    sceneType: "multiPerspective",
    interactionType: "familyDynamics",
    branches: ["leila-arrival", "renee-prayer", "mia-breakdown"],
    accessibility: {
      auslan: true,
      audioDescription: "Hospital corridor, family members arriving in distress",
      captions: "Footsteps echoing in hospital hallways, whispered prayers"
    },
    breathingPattern: "collective",
    duration: 200
  },

  // Act II: Descent and Reflection (Chapters 6-10)
  {
    id: 6,
    title: "The Quiet Room",
    act: 2,
    emotion: "grief",
    pov: "jax",
    description: "First glimpse into Jax's coma consciousness",
    sceneType: "immersive360",
    interactionType: "gazeControl",
    branches: ["inner-monologue", "memory-fragments", "family-voices"],
    accessibility: {
      auslan: true,
      audioDescription: "ICU room, machines beeping, family voices as whispers",
      captions: "Steady beeping of life support, muffled conversations"
    },
    breathingPattern: "mechanical",
    duration: 300
  },
  {
    id: 7,
    title: "Leila's Vigil",
    act: 2,
    emotion: "love",
    pov: "leila",
    description: "Leila's bedside presence, her notes and observations",
    sceneType: "intimate",
    interactionType: "noteReading",
    branches: ["medical-notes", "personal-thoughts", "family-updates"],
    accessibility: {
      auslan: true,
      audioDescription: "Leila writing in notebook, watching Jax's vital signs",
      captions: "Pen scratching on paper, quiet observations"
    },
    breathingPattern: "gentle",
    duration: 220
  },
  {
    id: 8,
    title: "Renee's Faith",
    act: 2,
    emotion: "hope",
    pov: "renee",
    description: "Renee's prayers and spiritual journey through crisis",
    sceneType: "spiritual",
    interactionType: "prayerParticipation",
    branches: ["traditional-prayers", "personal-pleas", "community-support"],
    accessibility: {
      auslan: true,
      audioDescription: "Renee in quiet prayer, hands clasped, eyes closed",
      captions: "Whispered prayers, occasional sobs, spiritual music"
    },
    breathingPattern: "meditative",
    duration: 180
  },
  {
    id: 9,
    title: "Mia's Guilt",
    act: 2,
    emotion: "grief",
    pov: "mia",
    description: "Mia grapples with survivor's guilt and protective instincts",
    sceneType: "internal",
    interactionType: "emotionalNavigation",
    branches: ["guilt-spiral", "protective-anger", "sibling-memories"],
    accessibility: {
      auslan: true,
      audioDescription: "Mia pacing hospital corridor, internal turmoil visible",
      captions: "Restless footsteps, internal dialogue of guilt and anger"
    },
    breathingPattern: "agitated",
    duration: 250
  },
  {
    id: 10,
    title: "Floating",
    act: 2,
    emotion: "calm",
    pov: "jax",
    description: "Jax's consciousness drifts between memories and present",
    sceneType: "dreamlike",
    interactionType: "memoryNavigation",
    branches: ["childhood-memories", "basketball-dreams", "family-love"],
    accessibility: {
      auslan: true,
      audioDescription: "Dreamlike sequences, memories blending with present",
      captions: "Ethereal sounds, memories overlapping like waves"
    },
    breathingPattern: "floating",
    duration: 280
  },

  // Act III: Reconstruction and Conflict (Chapters 11-15)
  {
    id: 11,
    title: "First Light",
    act: 3,
    emotion: "hope",
    pov: "jax",
    description: "Jax's first signs of consciousness returning",
    sceneType: "emergence",
    interactionType: "awarenessBuilding",
    branches: ["sensory-return", "family-recognition", "medical-response"],
    accessibility: {
      auslan: true,
      audioDescription: "Gradual awareness, sounds becoming clearer, light sensitivity",
      captions: "Sounds gradually becoming more distinct, family voices recognizable"
    },
    breathingPattern: "awakening",
    duration: 200
  },
  {
    id: 12,
    title: "The New Reality",
    act: 3,
    emotion: "anxiety",
    pov: "jax",
    description: "Jax confronts his changed body and capabilities",
    sceneType: "medical",
    interactionType: "adaptationLearning",
    branches: ["physical-assessment", "emotional-processing", "family-reactions"],
    accessibility: {
      auslan: true,
      audioDescription: "Medical assessments, Jax discovering physical limitations",
      captions: "Medical equipment sounds, assessment conversations"
    },
    breathingPattern: "struggling",
    duration: 240
  },
  {
    id: 13,
    title: "Digital Emergence",
    act: 3,
    emotion: "hope",
    pov: "jax",
    description: "Jax discovers online communities and digital advocacy",
    sceneType: "digital",
    interactionType: "communityBuilding",
    branches: ["online-discovery", "advocacy-awakening", "digital-voice"],
    accessibility: {
      auslan: true,
      audioDescription: "Computer screen interactions, online community engagement",
      captions: "Keyboard typing, notification sounds, digital conversations"
    },
    breathingPattern: "energized",
    duration: 220
  },
  {
    id: 14,
    title: "Family Strain",
    act: 3,
    emotion: "anxiety",
    pov: "family",
    description: "Family dynamics shift under pressure of new reality",
    sceneType: "multiPerspective",
    interactionType: "conflictNavigation",
    branches: ["mia-overprotection", "leila-adaptation", "renee-acceptance"],
    accessibility: {
      auslan: true,
      audioDescription: "Tense family conversations, conflicting viewpoints",
      captions: "Heated discussions, emotional voices, family tension"
    },
    breathingPattern: "tense",
    duration: 260
  },
  {
    id: 15,
    title: "Finding Voice",
    act: 3,
    emotion: "hope",
    pov: "jax",
    description: "Jax begins to articulate his experience and needs",
    sceneType: "advocacy",
    interactionType: "voiceBuilding",
    branches: ["family-conversation", "online-sharing", "self-advocacy"],
    accessibility: {
      auslan: true,
      audioDescription: "Jax speaking with growing confidence about his experience",
      captions: "Clear, determined speech about disability and identity"
    },
    breathingPattern: "confident",
    duration: 200
  },

  // Act IV: Integration (Chapters 16-18)
  {
    id: 16,
    title: "New Rhythms",
    act: 4,
    emotion: "calm",
    pov: "family",
    description: "Family learns new ways of being together",
    sceneType: "domestic",
    interactionType: "adaptationCelebration",
    branches: ["accessible-home", "new-traditions", "shared-growth"],
    accessibility: {
      auslan: true,
      audioDescription: "Family adapting home and routines for accessibility",
      captions: "Sounds of daily life adapting, laughter returning"
    },
    breathingPattern: "harmonious",
    duration: 240
  },
  {
    id: 17,
    title: "Beyond Survival",
    act: 4,
    emotion: "hope",
    pov: "jax",
    description: "Jax moves from surviving to thriving",
    sceneType: "growth",
    interactionType: "achievementBuilding",
    branches: ["advocacy-work", "relationship-building", "future-planning"],
    accessibility: {
      auslan: true,
      audioDescription: "Jax engaged in meaningful work and relationships",
      captions: "Sounds of productivity, collaboration, and purpose"
    },
    breathingPattern: "purposeful",
    duration: 220
  },
  {
    id: 18,
    title: "Ripple Effects",
    act: 4,
    emotion: "love",
    pov: "community",
    description: "The impact spreads beyond the immediate family",
    sceneType: "community",
    interactionType: "impactVisualization",
    branches: ["community-change", "advocacy-impact", "inspiration-spread"],
    accessibility: {
      auslan: true,
      audioDescription: "Community members embracing accessibility and inclusion",
      captions: "Diverse voices discussing change and understanding"
    },
    breathingPattern: "collective",
    duration: 200
  },

  // Act V: Legacy (Chapters 19-20)
  {
    id: 19,
    title: "The Weight of Air",
    act: 5,
    emotion: "calm",
    pov: "jax",
    description: "Jax reflects on the journey and the meaning of breath",
    sceneType: "reflective",
    interactionType: "contemplativeParticipation",
    branches: ["breath-meditation", "life-reflection", "gratitude-expression"],
    accessibility: {
      auslan: true,
      audioDescription: "Peaceful scene of Jax in contemplation, breathing consciously",
      captions: "Gentle breathing sounds, peaceful ambient environment"
    },
    breathingPattern: "mindful",
    duration: 300
  },
  {
    id: 20,
    title: "Breathing Forward",
    act: 5,
    emotion: "hope",
    pov: "collective",
    description: "The ongoing journey and legacy of resilience",
    sceneType: "montage",
    interactionType: "legacyBuilding",
    branches: ["future-vision", "continued-advocacy", "family-growth"],
    accessibility: {
      auslan: true,
      audioDescription: "Montage of ongoing life, growth, and positive impact",
      captions: "Sounds of life continuing, growing, and inspiring others"
    },
    breathingPattern: "eternal",
    duration: 240,
    isFinale: true
  }
];

export const EMOTION_STATES = {
  calm: {
    color: '#4a90e2',
    breathingRate: 4000, // 4 seconds per breath
    lightingIntensity: 0.6,
    audioProfile: 'peaceful'
  },
  anxiety: {
    color: '#e94560',
    breathingRate: 2000, // 2 seconds per breath
    lightingIntensity: 0.8,
    audioProfile: 'tense'
  },
  hope: {
    color: '#7ed321',
    breathingRate: 5000, // 5 seconds per breath
    lightingIntensity: 0.7,
    audioProfile: 'uplifting'
  },
  grief: {
    color: '#9013fe',
    breathingRate: 6000, // 6 seconds per breath
    lightingIntensity: 0.4,
    audioProfile: 'somber'
  },
  love: {
    color: '#ff6b6b',
    breathingRate: 4500, // 4.5 seconds per breath
    lightingIntensity: 0.8,
    audioProfile: 'warm'
  }
};

export const EXPERIENCE_MODES = {
  empathy: {
    name: 'Empathy Mode',
    description: 'Guided experience with emotional feedback narration',
    features: ['emotionalGuidance', 'adaptivePacing', 'empathyPrompts'],
    defaultSettings: {
      autoProgress: false,
      emotionalFeedback: true,
      guidedNarration: true
    }
  },
  observer: {
    name: 'Observer Mode',
    description: 'Cinematic flow; story progresses automatically',
    features: ['autoProgress', 'cinematicTransitions', 'minimalInteraction'],
    defaultSettings: {
      autoProgress: true,
      emotionalFeedback: false,
      guidedNarration: false
    }
  },
  creator: {
    name: 'Creator Mode',
    description: 'Non-linear assembly with editable sound and text overlays',
    features: ['nonLinearNavigation', 'editableElements', 'customization'],
    defaultSettings: {
      autoProgress: false,
      emotionalFeedback: false,
      guidedNarration: false,
      editMode: true
    }
  }
};

export const ACCESSIBILITY_OPTIONS = {
  auslan: {
    name: 'AUSLAN Interpretation',
    description: 'Australian Sign Language interpretation',
    videoSources: {
      // Video files would be loaded based on chapter
    }
  },
  captions: {
    name: 'Captions',
    description: 'Text captions for all audio content',
    languages: ['en-AU', 'en-US', 'en-GB']
  },
  audioDescription: {
    name: 'Audio Description',
    description: 'Descriptive narration of visual elements',
    tracks: {
      // Audio description tracks for each chapter
    }
  }
};

/**
 * User interaction data structure
 */
export class UserInteractionData {
  constructor() {
    this.sessionId = this.generateSessionId();
    this.startTime = Date.now();
    this.breathingCalibration = null;
    this.emotionalResponses = [];
    this.chapterProgress = {};
    this.accessibilityPreferences = {};
    this.experienceMode = 'empathy';
    this.breathPrint = {
      emotionalSignature: {},
      interactionPatterns: {},
      preferredPacing: null
    };
  }

  generateSessionId() {
    return 'breathe-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }

  recordEmotionalResponse(chapterId, emotion, intensity, timestamp = Date.now()) {
    this.emotionalResponses.push({
      chapterId,
      emotion,
      intensity,
      timestamp
    });
  }

  updateChapterProgress(chapterId, progress, completedBranches = []) {
    this.chapterProgress[chapterId] = {
      progress,
      completedBranches,
      lastAccessed: Date.now()
    };
  }

  setAccessibilityPreference(feature, enabled) {
    this.accessibilityPreferences[feature] = enabled;
  }

  generateBreathPrint() {
    // Analyze user's interaction patterns to create unique emotional signature
    const emotionalFrequency = {};
    this.emotionalResponses.forEach(response => {
      emotionalFrequency[response.emotion] = (emotionalFrequency[response.emotion] || 0) + 1;
    });

    this.breathPrint.emotionalSignature = emotionalFrequency;
    this.breathPrint.sessionDuration = Date.now() - this.startTime;
    this.breathPrint.totalInteractions = this.emotionalResponses.length;

    return this.breathPrint;
  }

  exportData() {
    return {
      sessionId: this.sessionId,
      breathPrint: this.generateBreathPrint(),
      preferences: this.accessibilityPreferences,
      progress: this.chapterProgress,
      mode: this.experienceMode
    };
  }
}

/**
 * Get chapter by ID
 */
export function getChapter(id) {
  return CHAPTERS.find(chapter => chapter.id === id);
}

/**
 * Get chapters by act
 */
export function getChaptersByAct(actNumber) {
  return CHAPTERS.filter(chapter => chapter.act === actNumber);
}

/**
 * Get next chapter in sequence
 */
export function getNextChapter(currentId) {
  const currentIndex = CHAPTERS.findIndex(chapter => chapter.id === currentId);
  return currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1] : null;
}

/**
 * Get previous chapter in sequence
 */
export function getPreviousChapter(currentId) {
  const currentIndex = CHAPTERS.findIndex(chapter => chapter.id === currentId);
  return currentIndex > 0 ? CHAPTERS[currentIndex - 1] : null;
}

/**
 * Calculate emotional progression through story
 */
export function calculateEmotionalProgression(completedChapters) {
  const emotions = completedChapters.map(id => getChapter(id)?.emotion).filter(Boolean);
  const emotionCounts = emotions.reduce((acc, emotion) => {
    acc[emotion] = (acc[emotion] || 0) + 1;
    return acc;
  }, {});
  
  return emotionCounts;
}