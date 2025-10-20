export const ChapterData = {
    chapters: [
        // Act I: Formation and Collapse (Chapters 1-5)
        {
            id: 1,
            title: "Intro Hub",
            type: "intro_hub",
            cluster: 1,
            emotionalTone: "neutral",
            description: "Breathing calibration and mode selection",
            duration: 300, // 5 minutes
            interactiveElements: ["breathing_calibration", "mode_selection"],
            branches: ["empathy", "observer", "creator"],
            nextChapters: [2, 3, 4]
        },
        {
            id: 2,
            title: "Jax's Kinetic Past",
            type: "kinetic_past",
            cluster: 1,
            emotionalTone: "nostalgic",
            description: "Free-roam exploration of Jax's memories",
            duration: 600, // 10 minutes
            interactiveElements: ["free_roam", "memory_fragments", "kinetic_scenes"],
            branches: ["free_roam", "guided_tour"],
            nextChapters: [3, 4]
        },
        {
            id: 3,
            title: "Assault Reconstruction",
            type: "assault_reconstruction",
            cluster: 1,
            emotionalTone: "trauma",
            description: "Fragmented narrative of the assault",
            duration: 480, // 8 minutes
            interactiveElements: ["fragmented_view", "trauma_fragments", "perspective_switch"],
            branches: ["fragmented_view", "linear_narrative"],
            nextChapters: [4, 5],
            triggerWarnings: ["violence", "trauma"]
        },
        {
            id: 4,
            title: "Collapse Transition",
            type: "collapse_transition",
            cluster: 1,
            emotionalTone: "intense",
            description: "Breathing synchronization during collapse",
            duration: 180, // 3 minutes
            interactiveElements: ["breathing_sync", "single_tap", "perspective_choice"],
            branches: ["coma_perspective", "mia_narration"],
            nextChapters: [5, 6],
            breathingRequired: true
        },
        {
            id: 5,
            title: "The Fall",
            type: "fall",
            cluster: 1,
            emotionalTone: "devastating",
            description: "The moment of collapse and transition",
            duration: 240, // 4 minutes
            interactiveElements: ["breathing_rhythm", "visual_fade"],
            branches: ["coma_entry"],
            nextChapters: [6]
        },
        
        // Act II: Descent and Reflection (Chapters 6-10)
        {
            id: 6,
            title: "ICU Environment",
            type: "icu_environment",
            cluster: 2,
            emotionalTone: "clinical",
            description: "360° exploration of ICU environment",
            duration: 900, // 15 minutes
            interactiveElements: ["360_view", "gaze_control", "drag_motion", "exploration"],
            branches: ["leila_notes", "renee_prayers", "jax_monologue"],
            nextChapters: [7, 8, 9],
            environment: "360_sphere"
        },
        {
            id: 7,
            title: "Leila's Notes",
            type: "leila_notes",
            cluster: 2,
            emotionalTone: "caring",
            description: "Explore Leila's medical notes and thoughts",
            duration: 420, // 7 minutes
            interactiveElements: ["document_exploration", "note_reading", "medical_terminology"],
            branches: ["detailed_notes", "summary_view"],
            nextChapters: [8, 9]
        },
        {
            id: 8,
            title: "Renee's Prayers",
            type: "renee_prayers",
            cluster: 2,
            emotionalTone: "spiritual",
            description: "Experience Renee's prayers and spiritual journey",
            duration: 360, // 6 minutes
            interactiveElements: ["prayer_listening", "spiritual_reflection", "audio_focus"],
            branches: ["full_prayers", "condensed_version"],
            nextChapters: [9, 10]
        },
        {
            id: 9,
            title: "Jax's Inner Monologue",
            type: "jax_monologue",
            cluster: 2,
            emotionalTone: "introspective",
            description: "Dive into Jax's thoughts and memories",
            duration: 540, // 9 minutes
            interactiveElements: ["thought_exploration", "memory_diving", "inner_voice"],
            branches: ["deep_dive", "surface_level"],
            nextChapters: [10, 11]
        },
        {
            id: 10,
            title: "Family Dynamics",
            type: "family_dynamics",
            cluster: 2,
            emotionalTone: "complex",
            description: "Explore family relationships and tensions",
            duration: 480, // 8 minutes
            interactiveElements: ["family_exploration", "relationship_mapping", "tension_points"],
            branches: ["detailed_exploration", "overview"],
            nextChapters: [11]
        },
        
        // Act III: Reconstruction and Conflict (Chapters 11-15)
        {
            id: 11,
            title: "Dual Timeline",
            type: "dual_timeline",
            cluster: 3,
            emotionalTone: "conflicted",
            description: "Switch between Jax's recovery and family dynamics",
            duration: 720, // 12 minutes
            interactiveElements: ["perspective_switch", "timeline_toggle", "dual_view"],
            branches: ["a_plot_recovery", "b_plot_family"],
            nextChapters: [12, 13],
            perspective: "switchable"
        },
        {
            id: 12,
            title: "Recovery Timeline",
            type: "recovery_timeline",
            cluster: 3,
            emotionalTone: "hopeful",
            description: "Jax's physical and emotional recovery process",
            duration: 600, // 10 minutes
            interactiveElements: ["recovery_tracking", "milestone_celebration", "progress_visualization"],
            branches: ["detailed_recovery", "milestone_focus"],
            nextChapters: [13, 14]
        },
        {
            id: 13,
            title: "Online Emergence",
            type: "online_emergence",
            cluster: 3,
            emotionalTone: "anxious",
            description: "Jax's return to online spaces and social media",
            duration: 480, // 8 minutes
            interactiveElements: ["social_media_simulation", "online_interaction", "digital_anxiety"],
            branches: ["full_online_experience", "condensed_version"],
            nextChapters: [14, 15]
        },
        {
            id: 14,
            title: "Family Under Strain",
            type: "family_strain",
            cluster: 3,
            emotionalTone: "tense",
            description: "Family dynamics under pressure and conflict",
            duration: 540, // 9 minutes
            interactiveElements: ["conflict_exploration", "tension_visualization", "family_mapping"],
            branches: ["deep_conflict", "surface_tension"],
            nextChapters: [15, 16]
        },
        {
            id: 15,
            title: "Conditional Dialogues",
            type: "conditional_dialogues",
            cluster: 3,
            emotionalTone: "complex",
            description: "Unlock dialogues based on previous empathy decisions",
            duration: 420, // 7 minutes
            interactiveElements: ["dialogue_unlocking", "choice_consequences", "empathy_tracking"],
            branches: ["unlock_all", "selective_unlock"],
            nextChapters: [16]
        },
        
        // Act IV-V: Integration and Legacy (Chapters 16-20)
        {
            id: 16,
            title: "Linear Timeline Resumes",
            type: "linear_timeline",
            cluster: 4,
            emotionalTone: "building",
            description: "Return to linear narrative for emotional momentum",
            duration: 600, // 10 minutes
            interactiveElements: ["linear_progression", "momentum_building", "breathing_sync"],
            branches: ["montage_builder"],
            nextChapters: [17, 18, 19, 20],
            breathingSync: true
        },
        {
            id: 17,
            title: "Heartbeat Synchronization",
            type: "heartbeat_sync",
            cluster: 4,
            emotionalTone: "intimate",
            description: "Synchronize with audience heartbeat and breathing",
            duration: 300, // 5 minutes
            interactiveElements: ["heartbeat_detection", "breathing_sync", "rhythm_matching"],
            branches: ["full_sync", "partial_sync"],
            nextChapters: [18, 19]
        },
        {
            id: 18,
            title: "Montage Builder",
            type: "montage_builder",
            cluster: 4,
            emotionalTone: "creative",
            description: "Compose final sequence from collected clips",
            duration: 900, // 15 minutes
            interactiveElements: ["clip_selection", "montage_editing", "sequence_building"],
            branches: ["guided_montage", "free_form"],
            nextChapters: [19, 20]
        },
        {
            id: 19,
            title: "Ending Variants",
            type: "ending_variants",
            cluster: 4,
            emotionalTone: "resolved",
            description: "Choose between different ending experiences",
            duration: 240, // 4 minutes
            interactiveElements: ["ending_choice", "final_reflection", "legacy_building"],
            branches: ["silent_resolution", "shared_breath"],
            nextChapters: [20]
        },
        {
            id: 20,
            title: "BreathPrint Legacy",
            type: "breathprint_legacy",
            cluster: 4,
            emotionalTone: "transcendent",
            description: "Export personalized memoir and reflect on journey",
            duration: 180, // 3 minutes
            interactiveElements: ["breathprint_export", "legacy_creation", "final_breath"],
            branches: ["export_and_share", "private_reflection"],
            nextChapters: []
        }
    ],
    
    clusters: [
        {
            id: 1,
            name: "Formation and Collapse",
            chapters: [1, 2, 3, 4, 5],
            emotionalArc: "nostalgic → trauma → intense → devastating",
            description: "The foundation of Jax's story and the moment of collapse"
        },
        {
            id: 2,
            name: "Descent and Reflection",
            chapters: [6, 7, 8, 9, 10],
            emotionalArc: "clinical → caring → spiritual → introspective → complex",
            description: "The ICU experience and family dynamics during crisis"
        },
        {
            id: 3,
            name: "Reconstruction and Conflict",
            chapters: [11, 12, 13, 14, 15],
            emotionalArc: "conflicted → hopeful → anxious → tense → complex",
            description: "Recovery process and the challenges of rebuilding"
        },
        {
            id: 4,
            name: "Integration and Legacy",
            chapters: [16, 17, 18, 19, 20],
            emotionalArc: "building → intimate → creative → resolved → transcendent",
            description: "The culmination and legacy of the experience"
        }
    ],
    
    modes: [
        {
            id: "empathy",
            name: "Empathy Mode",
            description: "Guided experience with emotional feedback narration",
            features: ["emotional_feedback", "guided_narration", "breathing_sync", "accessibility_focus"],
            targetAudience: "First-time viewers, accessibility users"
        },
        {
            id: "observer",
            name: "Observer Mode",
            description: "Cinematic flow with automatic progression",
            features: ["cinematic_transitions", "auto_progression", "minimal_interaction"],
            targetAudience: "Traditional viewers, passive engagement"
        },
        {
            id: "creator",
            name: "Creator Mode",
            description: "Non-linear assembly with editable overlays",
            features: ["non_linear_editing", "custom_overlays", "montage_building", "export_options"],
            targetAudience: "Returning viewers, creative users"
        }
    ],
    
    accessibility: {
        features: [
            {
                id: "auslan",
                name: "AUSLAN Sign Language",
                description: "Sign language interpretation for deaf and hard-of-hearing users",
                implementation: "Video overlay with sign language interpreter"
            },
            {
                id: "captions",
                name: "Closed Captions",
                description: "Text captions for all audio content",
                implementation: "Customizable text overlay with timing sync"
            },
            {
                id: "audio_description",
                name: "Audio Description",
                description: "Narrated description of visual elements",
                implementation: "Optional audio track with detailed descriptions"
            },
            {
                id: "high_contrast",
                name: "High Contrast Mode",
                description: "Enhanced visual contrast for better visibility",
                implementation: "Color scheme adjustment and contrast enhancement"
            },
            {
                id: "large_text",
                name: "Large Text Mode",
                description: "Increased text size for better readability",
                implementation: "Scalable text with responsive sizing"
            },
            {
                id: "reduced_motion",
                name: "Reduced Motion",
                description: "Minimize motion and animations for sensitivity",
                implementation: "Static alternatives and reduced animation intensity"
            }
        ]
    },
    
    // Get chapter by ID
    getChapter(id) {
        return this.chapters.find(chapter => chapter.id === id);
    },
    
    // Get chapters by cluster
    getChaptersByCluster(clusterId) {
        return this.chapters.filter(chapter => chapter.cluster === clusterId);
    },
    
    // Get next chapters for a given chapter
    getNextChapters(chapterId) {
        const chapter = this.getChapter(chapterId);
        return chapter ? chapter.nextChapters : [];
    },
    
    // Get available branches for a chapter
    getBranches(chapterId) {
        const chapter = this.getChapter(chapterId);
        return chapter ? chapter.branches : [];
    },
    
    // Get cluster information
    getCluster(clusterId) {
        return this.clusters.find(cluster => cluster.id === clusterId);
    },
    
    // Get mode information
    getMode(modeId) {
        return this.modes.find(mode => mode.id === modeId);
    }
};