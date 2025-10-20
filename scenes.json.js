// Scene Metadata: 20-Chapter Structure
const SCENES_DATA = {
    chapters: [
        // ACT I: Formation and Collapse (Chapters 1-5)
        {
            id: 1,
            title: "The Dancer",
            act: "I",
            emotion: "joy",
            pov: "Jax",
            description: "Jax's kinetic past—freedom, movement, identity through dance.",
            content: "Before the fall, there was flight. Jax moves through space with practiced grace, every muscle a note in a symphony of motion.",
            branches: [],
            interactionType: "freeRoam",
            accessibilityNotes: "Dynamic movement sequences, high visual energy",
            emotionalWeight: 0.3,
            unlocked: true
        },
        {
            id: 2,
            title: "The Fracture",
            act: "I",
            emotion: "trauma",
            pov: "Jax",
            description: "The assault—fragmented, non-linear reconstruction of violence.",
            content: "Memory fragments scatter like broken glass. Pain. Confusion. The moment everything changed.",
            branches: [
                { id: "2a", label: "Remember the details", target: 3 },
                { id: "2b", label: "Block it out", target: 3 }
            ],
            interactionType: "fragmentedBranching",
            accessibilityNotes: "Potentially triggering content, offer pause/skip option",
            emotionalWeight: 0.9,
            unlocked: false
        },
        {
            id: 3,
            title: "Collapse",
            act: "I",
            emotion: "descent",
            pov: "Jax",
            description: "The collapse—breath synchronization with viewer.",
            content: "The world narrows to a single point. Breathe. Just breathe.",
            branches: [
                { id: "3a", label: "Enter coma perspective", target: 4, requiresSync: true },
                { id: "3b", label: "Shift to Mia's view", target: 4, pov: "Mia" }
            ],
            interactionType: "breathSync",
            accessibilityNotes: "Breathing exercise, offer alternative input methods",
            emotionalWeight: 0.85,
            unlocked: false
        },
        {
            id: 4,
            title: "Void Drift",
            act: "I",
            emotion: "numbness",
            pov: "Jax",
            description: "Coma state—minimal sensory input, abstract consciousness.",
            content: "Floating in darkness. Voices echo from a distant shore. Are they real?",
            branches: [],
            interactionType: "ambient",
            accessibilityNotes: "Minimal audio, abstract visuals",
            emotionalWeight: 0.4,
            unlocked: false
        },
        {
            id: 5,
            title: "First Light",
            act: "I",
            emotion: "hope",
            pov: "Mia",
            description: "Mia's first visit—sister's perspective, guilt and love.",
            content: "I hold your hand, willing you to feel me here. Your fingers don't move, but I know you're fighting.",
            branches: [],
            interactionType: "narrative",
            accessibilityNotes: "Emotional dialogue, gentle pacing",
            emotionalWeight: 0.6,
            unlocked: false
        },

        // ACT II: Descent and Reflection (Chapters 6-10)
        {
            id: 6,
            title: "ICU Symphony",
            act: "II",
            emotion: "anxiety",
            pov: "Multi",
            description: "360° ICU environment—family members orbit the bed.",
            content: "The machines breathe for you. We watch. We wait. We pray.",
            branches: [
                { id: "6a", label: "Explore Leila's notes", target: 7, pov: "Leila" },
                { id: "6b", label: "Hear Renee's prayers", target: 7, pov: "Renee" },
                { id: "6c", label: "Enter Jax's mind", target: 7, pov: "Jax" }
            ],
            interactionType: "360Hub",
            accessibilityNotes: "Multiple POV options, spatial audio",
            emotionalWeight: 0.7,
            unlocked: false
        },
        {
            id: 7,
            title: "Memory Fragments",
            act: "II",
            emotion: "nostalgia",
            pov: "Family",
            description: "Family memories surface—childhood, celebrations, before.",
            content: "Remember when we danced in the kitchen? Your laugh filled every corner of the house.",
            branches: [],
            interactionType: "flashbackOverlay",
            accessibilityNotes: "Layered memories, may include photo/video elements",
            emotionalWeight: 0.5,
            unlocked: false
        },
        {
            id: 8,
            title: "The Diagnosis",
            act: "II",
            emotion: "grief",
            pov: "Leila",
            description: "Medical reality sets in—spinal cord injury, paralysis.",
            content: "The doctor's words hang in the air like a sentence. Permanent. Incomplete. T4-T6.",
            branches: [],
            interactionType: "narrative",
            accessibilityNotes: "Medical terminology explained, emotionally heavy",
            emotionalWeight: 0.95,
            unlocked: false
        },
        {
            id: 9,
            title: "Drowning Dreams",
            act: "II",
            emotion: "fear",
            pov: "Jax",
            description: "Jax's subconscious—nightmares of immobility and loss.",
            content: "In the dream, I try to run. My legs won't move. I'm screaming, but no sound comes out.",
            branches: [],
            interactionType: "abstract",
            accessibilityNotes: "Surreal imagery, anxiety themes",
            emotionalWeight: 0.8,
            unlocked: false
        },
        {
            id: 10,
            title: "Awakening",
            act: "II",
            emotion: "confusion",
            pov: "Jax",
            description: "First conscious moments—disorientation, questions.",
            content: "Eyes open. The world is too bright. Too loud. Why can't I feel my legs?",
            branches: [],
            interactionType: "narrative",
            accessibilityNotes: "Sensory overload simulation",
            emotionalWeight: 0.75,
            unlocked: false
        },

        // ACT III: Reconstruction and Conflict (Chapters 11-15)
        {
            id: 11,
            title: "New Reality",
            act: "III",
            emotion: "anger",
            pov: "Jax",
            description: "Rehabilitation begins—frustration, dependency, loss of agency.",
            content: "They say I'll adapt. They say it gets easier. They don't live in this body.",
            branches: [],
            interactionType: "narrative",
            accessibilityNotes: "Disability lived experience, authentic representation",
            emotionalWeight: 0.85,
            unlocked: false
        },
        {
            id: 12,
            title: "Digital Breath",
            act: "III",
            emotion: "discovery",
            pov: "Jax",
            description: "Jax discovers online community and voice-to-text expression.",
            content: "My hands may not dance anymore, but my voice can still move. Online, I find others like me.",
            branches: [
                { id: "12a", label: "Explore online community", target: 13 },
                { id: "12b", label: "Focus on recovery", target: 13 }
            ],
            interactionType: "dualTimeline",
            accessibilityNotes: "Text-based interface elements, community themes",
            emotionalWeight: 0.4,
            unlocked: false
        },
        {
            id: 13,
            title: "Family Strain",
            act: "III",
            emotion: "tension",
            pov: "Multi",
            description: "Family dynamics under pressure—differing coping mechanisms.",
            content: "We love each other, but we're breaking in different ways. The space between us grows.",
            branches: [
                { id: "13a", label: "Mia's guilt", target: 14, pov: "Mia" },
                { id: "13b", label: "Leila's exhaustion", target: 14, pov: "Leila" },
                { id: "13c", label: "Renee's faith", target: 14, pov: "Renee" }
            ],
            interactionType: "perspectiveSwitch",
            accessibilityNotes: "Multiple POV with perspective icons",
            emotionalWeight: 0.7,
            unlocked: false
        },
        {
            id: 14,
            title: "The Fight",
            act: "III",
            emotion: "conflict",
            pov: "Jax",
            description: "Confrontation—Jax asserts independence, family resists.",
            content: "Stop treating me like I'm broken! I'm not your tragedy to fix.",
            branches: [],
            interactionType: "conditionalDialogue",
            accessibilityNotes: "Intense emotional dialogue, conflict resolution themes",
            emotionalWeight: 0.9,
            unlocked: false
        },
        {
            id: 15,
            title: "Bridge",
            act: "III",
            emotion: "understanding",
            pov: "Multi",
            description: "Reconciliation attempts—small steps toward mutual respect.",
            content: "We're learning a new language. It's slow. It's clumsy. But we're trying.",
            branches: [],
            interactionType: "narrative",
            accessibilityNotes: "Emotional resolution, hopeful tone",
            emotionalWeight: 0.5,
            unlocked: false
        },

        // ACT IV-V: Integration and Legacy (Chapters 16-20)
        {
            id: 16,
            title: "Finding Voice",
            act: "IV",
            emotion: "empowerment",
            pov: "Jax",
            description: "Jax creates disability advocacy content, finds purpose.",
            content: "My story isn't over. It's just being written in a different way now.",
            branches: [],
            interactionType: "narrative",
            accessibilityNotes: "Advocacy themes, empowerment narrative",
            emotionalWeight: 0.4,
            unlocked: false
        },
        {
            id: 17,
            title: "Community",
            act: "IV",
            emotion: "belonging",
            pov: "Jax",
            description: "Connection with disability community—shared experience, solidarity.",
            content: "In this space, I'm not different. I'm not brave. I'm just... me.",
            branches: [],
            interactionType: "narrative",
            accessibilityNotes: "Community representation, authentic voices",
            emotionalWeight: 0.3,
            unlocked: false
        },
        {
            id: 18,
            title: "New Movement",
            act: "IV",
            emotion: "joy",
            pov: "Jax",
            description: "Adapted dance/expression—finding movement in new forms.",
            content: "I can't dance the way I used to. But I can still create. I can still move.",
            branches: [],
            interactionType: "interactive",
            accessibilityNotes: "Celebration of adaptive expression",
            emotionalWeight: 0.4,
            unlocked: false
        },
        {
            id: 19,
            title: "Weight of Air",
            act: "V",
            emotion: "peace",
            pov: "Jax",
            description: "Reflection on breath, body, and existence—the title's meaning.",
            content: "Every breath is a choice. Every breath is resistance. Every breath is life.",
            branches: [
                { id: "19a", label: "Silent Resolution", target: 20, ending: "silent" },
                { id: "19b", label: "Shared Breath", target: 20, ending: "shared", requiresMic: true }
            ],
            interactionType: "breathSync",
            accessibilityNotes: "Breathing exercise, meditation-like",
            emotionalWeight: 0.6,
            unlocked: false
        },
        {
            id: 20,
            title: "Legacy",
            act: "V",
            emotion: "integration",
            pov: "Jax",
            description: "Final montage—past, present, future converge.",
            content: "This is my story. Not the one I expected. But it's mine. And I choose how it continues.",
            branches: [],
            interactionType: "montagBuilder",
            accessibilityNotes: "User-composed ending, personalized",
            emotionalWeight: 0.5,
            unlocked: false
        }
    ],

    // Emotional color mapping for adaptive theming
    emotionColors: {
        joy: "#81c784",
        trauma: "#f06292",
        descent: "#5c6bc0",
        numbness: "#78909c",
        hope: "#64b5f6",
        anxiety: "#ff8a65",
        nostalgia: "#9575cd",
        grief: "#8d6e63",
        fear: "#e57373",
        confusion: "#90a4ae",
        anger: "#ef5350",
        discovery: "#4fc3f7",
        tension: "#ffa726",
        conflict: "#ec407a",
        understanding: "#4db6ac",
        empowerment: "#7e57c2",
        belonging: "#26a69a",
        peace: "#81c784",
        integration: "#4fc3f7"
    },

    // Act structure for navigation
    acts: [
        { id: "I", title: "Formation and Collapse", chapters: [1, 2, 3, 4, 5] },
        { id: "II", title: "Descent and Reflection", chapters: [6, 7, 8, 9, 10] },
        { id: "III", title: "Reconstruction and Conflict", chapters: [11, 12, 13, 14, 15] },
        { id: "IV", title: "Integration", chapters: [16, 17, 18] },
        { id: "V", title: "Legacy", chapters: [19, 20] }
    ]
};
