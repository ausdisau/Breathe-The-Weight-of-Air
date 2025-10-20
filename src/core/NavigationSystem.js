export class NavigationSystem {
    constructor() {
        this.currentChapter = 0;
        this.chapterClusters = this.initializeChapterClusters();
        this.availableBranches = [];
        this.navigationHistory = [];
        this.freeRoamEnabled = false;
        this.dualTimelineMode = false;
        this.currentTimeline = 'A'; // 'A' or 'B'
    }

    initialize() {
        this.setupChapterClusters();
        this.setupEventListeners();
    }

    initializeChapterClusters() {
        return {
            // Act I: Formation and Collapse (Chapters 1-5)
            act1: {
                startChapter: 1,
                endChapter: 5,
                type: 'formation_collapse',
                nodes: [
                    {
                        id: 'node1',
                        chapter: 1,
                        type: 'free_roam',
                        title: "Jax's Kinetic Past",
                        description: "Explore Jax's memories through interactive scenes"
                    },
                    {
                        id: 'node2',
                        chapter: 2,
                        type: 'fragmented_branching',
                        title: "Assault Reconstruction",
                        description: "Navigate through fragmented memories"
                    },
                    {
                        id: 'node3',
                        chapter: 3,
                        type: 'collapse_transition',
                        title: "The Collapse",
                        description: "Breathe in sync to experience the transition"
                    },
                    {
                        id: 'branch1',
                        chapter: 4,
                        type: 'perspective_choice',
                        title: "Choose Perspective",
                        description: "Enter coma or shift to Mia's narration",
                        choices: ['coma', 'mia_narration']
                    }
                ]
            },
            
            // Act II: Descent and Reflection (Chapters 6-10)
            act2: {
                startChapter: 6,
                endChapter: 10,
                type: 'descent_reflection',
                centralHub: {
                    type: 'icu_environment',
                    title: "ICU Environment",
                    description: "360° sphere exploration of the ICU"
                },
                branches: [
                    {
                        id: 'leila_notes',
                        chapter: 7,
                        type: 'exploration',
                        title: "Leila's Notes",
                        description: "Explore Leila's medical observations"
                    },
                    {
                        id: 'renee_prayers',
                        chapter: 8,
                        type: 'exploration',
                        title: "Renee's Prayers",
                        description: "Listen to Renee's prayers and thoughts"
                    },
                    {
                        id: 'jax_monologue',
                        chapter: 9,
                        type: 'inner_monologue',
                        title: "Jax's Inner Monologue",
                        description: "Experience Jax's internal thoughts"
                    }
                ]
            },
            
            // Act III: Reconstruction and Conflict (Chapters 11-15)
            act3: {
                startChapter: 11,
                endChapter: 15,
                type: 'reconstruction_conflict',
                dualTimeline: true,
                timelineA: {
                    title: "Jax's Recovery",
                    description: "A-Plot: Jax's recovery and online emergence",
                    chapters: [11, 12, 13]
                },
                timelineB: {
                    title: "Family Dynamics",
                    description: "B-Plot: Family dynamics under strain",
                    chapters: [14, 15]
                }
            },
            
            // Act IV-V: Integration and Legacy (Chapters 16-20)
            act4: {
                startChapter: 16,
                endChapter: 20,
                type: 'integration_legacy',
                linearTimeline: true,
                features: [
                    'heartbeat_sync',
                    'microphone_rhythm',
                    'interactive_montage',
                    'ending_variants'
                ]
            }
        };
    }

    setupChapterClusters() {
        // Initialize navigation state for each cluster
        Object.keys(this.chapterClusters).forEach(clusterKey => {
            const cluster = this.chapterClusters[clusterKey];
            cluster.visited = false;
            cluster.completionStatus = 'not_started';
        });
    }

    setupEventListeners() {
        // Listen for user interactions that affect navigation
        document.addEventListener('keydown', (event) => {
            this.handleKeyboardNavigation(event);
        });
        
        // Listen for breathing events
        document.addEventListener('breathingSync', (event) => {
            this.handleBreathingNavigation(event.detail);
        });
    }

    setCurrentChapter(chapterIndex) {
        this.currentChapter = chapterIndex;
        this.updateAvailableBranches();
        this.recordNavigationHistory(chapterIndex);
    }

    updateAvailableBranches() {
        const currentCluster = this.getCurrentCluster();
        this.availableBranches = [];
        
        if (currentCluster) {
            switch (currentCluster.type) {
                case 'formation_collapse':
                    this.setupFormationCollapseBranches();
                    break;
                case 'descent_reflection':
                    this.setupDescentReflectionBranches();
                    break;
                case 'reconstruction_conflict':
                    this.setupReconstructionConflictBranches();
                    break;
                case 'integration_legacy':
                    this.setupIntegrationLegacyBranches();
                    break;
            }
        }
    }

    setupFormationCollapseBranches() {
        const cluster = this.chapterClusters.act1;
        
        cluster.nodes.forEach(node => {
            if (node.chapter <= this.currentChapter + 1) {
                this.availableBranches.push({
                    id: node.id,
                    chapter: node.chapter,
                    type: node.type,
                    title: node.title,
                    description: node.description,
                    available: node.chapter <= this.currentChapter + 1
                });
            }
        });
    }

    setupDescentReflectionBranches() {
        const cluster = this.chapterClusters.act2;
        
        // Central hub is always available
        this.availableBranches.push({
            id: 'central_hub',
            type: 'icu_environment',
            title: cluster.centralHub.title,
            description: cluster.centralHub.description,
            available: true
        });
        
        // Add exploration branches
        cluster.branches.forEach(branch => {
            this.availableBranches.push({
                id: branch.id,
                chapter: branch.chapter,
                type: branch.type,
                title: branch.title,
                description: branch.description,
                available: branch.chapter <= this.currentChapter + 1
            });
        });
    }

    setupReconstructionConflictBranches() {
        const cluster = this.chapterClusters.act3;
        
        // Timeline A branches
        cluster.timelineA.chapters.forEach(chapter => {
            this.availableBranches.push({
                id: `timeline_a_${chapter}`,
                chapter: chapter,
                type: 'timeline_a',
                title: `A-Plot: Chapter ${chapter}`,
                description: cluster.timelineA.description,
                available: chapter <= this.currentChapter + 1
            });
        });
        
        // Timeline B branches
        cluster.timelineB.chapters.forEach(chapter => {
            this.availableBranches.push({
                id: `timeline_b_${chapter}`,
                chapter: chapter,
                type: 'timeline_b',
                title: `B-Plot: Chapter ${chapter}`,
                description: cluster.timelineB.description,
                available: chapter <= this.currentChapter + 1
            });
        });
    }

    setupIntegrationLegacyBranches() {
        const cluster = this.chapterClusters.act4;
        
        // Linear progression with special features
        for (let i = cluster.startChapter; i <= cluster.endChapter; i++) {
            this.availableBranches.push({
                id: `chapter_${i}`,
                chapter: i,
                type: 'linear_progression',
                title: `Chapter ${i}`,
                description: 'Linear story progression',
                available: i <= this.currentChapter + 1,
                features: cluster.features
            });
        }
    }

    getCurrentCluster() {
        for (const [key, cluster] of Object.entries(this.chapterClusters)) {
            if (this.currentChapter >= cluster.startChapter && 
                this.currentChapter <= cluster.endChapter) {
                return cluster;
            }
        }
        return null;
    }

    getAvailableBranches() {
        return this.availableBranches.filter(branch => branch.available);
    }

    navigateToBranch(branchId) {
        const branch = this.availableBranches.find(b => b.id === branchId);
        if (branch && branch.available) {
            this.setCurrentChapter(branch.chapter);
            return branch;
        }
        return null;
    }

    switchTimeline(timeline) {
        if (this.dualTimelineMode) {
            this.currentTimeline = timeline;
            this.updateAvailableBranches();
        }
    }

    enableFreeRoam() {
        this.freeRoamEnabled = true;
        this.updateAvailableBranches();
    }

    disableFreeRoam() {
        this.freeRoamEnabled = false;
        this.updateAvailableBranches();
    }

    handleKeyboardNavigation(event) {
        switch (event.key) {
            case 'ArrowLeft':
                this.navigatePrevious();
                break;
            case 'ArrowRight':
                this.navigateNext();
                break;
            case ' ':
                event.preventDefault();
                this.toggleFreeRoam();
                break;
            case '1':
                this.switchTimeline('A');
                break;
            case '2':
                this.switchTimeline('B');
                break;
        }
    }

    handleBreathingNavigation(breathingData) {
        // Use breathing rhythm for navigation in certain chapters
        const currentCluster = this.getCurrentCluster();
        
        if (currentCluster && currentCluster.type === 'collapse_transition') {
            // Breathing sync required for progression
            if (this.isBreathingInSync(breathingData)) {
                this.navigateNext();
            }
        }
    }

    isBreathingInSync(breathingData) {
        // Check if breathing is in sync with expected rhythm
        const expectedRhythm = 12; // 12 breaths per minute
        const tolerance = 2;
        
        return Math.abs(breathingData.rhythm - expectedRhythm) <= tolerance;
    }

    navigateNext() {
        if (this.currentChapter < 20) {
            this.setCurrentChapter(this.currentChapter + 1);
        }
    }

    navigatePrevious() {
        if (this.currentChapter > 1) {
            this.setCurrentChapter(this.currentChapter - 1);
        }
    }

    toggleFreeRoam() {
        this.freeRoamEnabled = !this.freeRoamEnabled;
        this.updateAvailableBranches();
    }

    recordNavigationHistory(chapterIndex) {
        this.navigationHistory.push({
            chapter: chapterIndex,
            timestamp: Date.now(),
            cluster: this.getCurrentCluster()?.type || 'unknown'
        });
        
        // Keep only last 50 navigation events
        if (this.navigationHistory.length > 50) {
            this.navigationHistory.shift();
        }
    }

    getNavigationHistory() {
        return this.navigationHistory;
    }

    getCurrentState() {
        return {
            currentChapter: this.currentChapter,
            currentCluster: this.getCurrentCluster(),
            availableBranches: this.getAvailableBranches(),
            freeRoamEnabled: this.freeRoamEnabled,
            dualTimelineMode: this.dualTimelineMode,
            currentTimeline: this.currentTimeline
        };
    }

    destroy() {
        // Cleanup event listeners
        document.removeEventListener('keydown', this.handleKeyboardNavigation);
        document.removeEventListener('breathingSync', this.handleBreathingNavigation);
    }
}