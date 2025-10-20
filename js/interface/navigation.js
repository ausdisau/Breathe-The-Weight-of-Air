/**
 * Navigation Manager - Handles chapter selection and emotional timeline
 */

import { CHAPTERS, STORY_STRUCTURE, getChapter, getChaptersByAct } from '../core/data-model.js';

export class NavigationManager {
  constructor() {
    this.currentChapter = null;
    this.emotionalProgress = 0;
    this.chapterElements = new Map();
    this.timelineMarkers = [];
    this.isNavigationOpen = false;
  }

  async init() {
    this.buildChapterSelector();
    this.buildEmotionalTimeline();
    this.setupEventListeners();
    this.setupResponsiveNavigation();
    
    console.log('✓ Navigation Manager initialized');
  }

  buildChapterSelector() {
    const chapterSelector = document.getElementById('chapter-selector');
    chapterSelector.innerHTML = '';

    // Group chapters by acts
    STORY_STRUCTURE.acts.forEach(act => {
      const actChapters = getChaptersByAct(act.chapters[0]);
      
      // Create act group
      const actGroup = document.createElement('div');
      actGroup.className = 'chapter-group';
      actGroup.setAttribute('data-act', act.id);

      // Act title
      const actTitle = document.createElement('h3');
      actTitle.className = 'chapter-group-title';
      actTitle.textContent = `Act ${act.chapters[0] <= 5 ? 'I' : act.chapters[0] <= 10 ? 'II' : act.chapters[0] <= 15 ? 'III' : act.chapters[0] <= 18 ? 'IV' : 'V'}: ${act.title}`;
      actGroup.appendChild(actTitle);

      // Chapter list
      const chapterList = document.createElement('ul');
      chapterList.className = 'chapter-list';
      chapterList.setAttribute('role', 'list');

      act.chapters.forEach(chapterNum => {
        const chapter = getChapter(chapterNum);
        if (chapter) {
          const listItem = this.createChapterListItem(chapter);
          chapterList.appendChild(listItem);
        }
      });

      actGroup.appendChild(chapterList);
      chapterSelector.appendChild(actGroup);
    });
  }

  createChapterListItem(chapter) {
    const listItem = document.createElement('li');
    listItem.className = 'chapter-item';

    const chapterLink = document.createElement('button');
    chapterLink.className = 'chapter-link';
    chapterLink.setAttribute('data-chapter', chapter.id);
    chapterLink.setAttribute('role', 'button');
    chapterLink.setAttribute('aria-label', `Chapter ${chapter.id}: ${chapter.title} - ${chapter.description}`);

    // Chapter number
    const chapterNumber = document.createElement('span');
    chapterNumber.className = 'chapter-number';
    chapterNumber.textContent = chapter.id;

    // Chapter title
    const chapterTitle = document.createElement('span');
    chapterTitle.className = 'chapter-title';
    chapterTitle.textContent = chapter.title;

    // Emotional indicator
    const chapterEmotion = document.createElement('span');
    chapterEmotion.className = 'chapter-emotion';
    chapterEmotion.textContent = this.getEmotionIcon(chapter.emotion);
    chapterEmotion.setAttribute('aria-label', `Emotional tone: ${chapter.emotion}`);

    chapterLink.appendChild(chapterNumber);
    chapterLink.appendChild(chapterTitle);
    chapterLink.appendChild(chapterEmotion);

    // Add click handler
    chapterLink.addEventListener('click', () => {
      this.navigateToChapter(chapter.id);
    });

    // Add keyboard navigation
    chapterLink.addEventListener('keydown', (event) => {
      this.handleChapterKeyNavigation(event, chapter.id);
    });

    listItem.appendChild(chapterLink);
    this.chapterElements.set(chapter.id, chapterLink);

    return listItem;
  }

  buildEmotionalTimeline() {
    const timelineContainer = document.getElementById('emotional-timeline');
    const emotionMarkers = document.getElementById('emotion-markers');
    
    // Clear existing markers
    emotionMarkers.innerHTML = '';
    this.timelineMarkers = [];

    // Create markers for each chapter's emotional peak
    CHAPTERS.forEach((chapter, index) => {
      const marker = document.createElement('div');
      marker.className = `emotion-marker ${chapter.emotion}`;
      marker.setAttribute('data-chapter', chapter.id);
      marker.setAttribute('data-emotion', chapter.emotion);
      marker.setAttribute('role', 'button');
      marker.setAttribute('aria-label', `Chapter ${chapter.id}: ${chapter.emotion} emotional peak`);
      marker.setAttribute('tabindex', '0');

      // Position marker along timeline
      const position = (index / (CHAPTERS.length - 1)) * 100;
      marker.style.left = `${position}%`;

      // Add tooltip
      const tooltip = document.createElement('div');
      tooltip.className = 'marker-tooltip';
      tooltip.textContent = `Ch.${chapter.id}: ${chapter.title}`;
      marker.appendChild(tooltip);

      // Add event listeners
      marker.addEventListener('click', () => {
        this.navigateToChapter(chapter.id);
      });

      marker.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.navigateToChapter(chapter.id);
        }
      });

      // Hover effects
      marker.addEventListener('mouseenter', () => {
        this.showEmotionPreview(chapter);
      });

      marker.addEventListener('mouseleave', () => {
        this.hideEmotionPreview();
      });

      emotionMarkers.appendChild(marker);
      this.timelineMarkers.push(marker);
    });

    // Make timeline interactive
    const timelineTrack = document.querySelector('.timeline-track');
    timelineTrack.addEventListener('click', (event) => {
      this.handleTimelineClick(event);
    });

    // Add keyboard navigation to timeline
    timelineTrack.addEventListener('keydown', (event) => {
      this.handleTimelineKeyNavigation(event);
    });

    timelineTrack.setAttribute('tabindex', '0');
    timelineTrack.setAttribute('role', 'slider');
    timelineTrack.setAttribute('aria-label', 'Story progress timeline');
  }

  setupEventListeners() {
    // Navigation toggle for mobile
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) {
      navToggle.addEventListener('click', () => {
        this.toggleNavigation();
      });
    }

    // Close navigation when clicking outside on mobile
    document.addEventListener('click', (event) => {
      if (this.isNavigationOpen && !event.target.closest('.side-navigation')) {
        this.closeNavigation();
      }
    });

    // Handle escape key to close navigation
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.isNavigationOpen) {
        this.closeNavigation();
      }
    });

    // Listen for chapter completion events
    document.addEventListener('chapter:completed', (event) => {
      this.markChapterCompleted(event.detail.chapterId);
    });

    // Listen for progress updates
    document.addEventListener('chapter:progress', (event) => {
      this.updateProgress(event.detail.chapterId, event.detail.progress);
    });
  }

  setupResponsiveNavigation() {
    // Handle responsive navigation behavior
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    
    const handleResponsiveChange = (e) => {
      const sideNav = document.querySelector('.side-navigation');
      if (e.matches) {
        // Mobile view
        sideNav.classList.add('mobile');
      } else {
        // Desktop view
        sideNav.classList.remove('mobile', 'open');
        this.isNavigationOpen = false;
      }
    };

    mediaQuery.addListener(handleResponsiveChange);
    handleResponsiveChange(mediaQuery);
  }

  navigateToChapter(chapterId) {
    const chapter = getChapter(chapterId);
    if (!chapter) return;

    // Update current chapter
    this.currentChapter = chapter;

    // Update visual states
    this.updateChapterSelection(chapterId);
    this.updateTimelineProgress(chapterId);

    // Close navigation on mobile
    if (window.innerWidth <= 768) {
      this.closeNavigation();
    }

    // Dispatch navigation event
    document.dispatchEvent(new CustomEvent('navigation:chapterChanged', {
      detail: { chapterId, chapter }
    }));

    // Announce to screen readers
    this.announceChapterChange(chapter);
  }

  updateChapterSelection(chapterId) {
    // Remove active class from all chapters
    this.chapterElements.forEach((element) => {
      element.classList.remove('active');
      element.setAttribute('aria-current', 'false');
    });

    // Add active class to current chapter
    const currentElement = this.chapterElements.get(chapterId);
    if (currentElement) {
      currentElement.classList.add('active');
      currentElement.setAttribute('aria-current', 'page');
      
      // Scroll into view if needed
      currentElement.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }

  updateTimelineProgress(chapterId) {
    const chapterIndex = CHAPTERS.findIndex(ch => ch.id === chapterId);
    if (chapterIndex === -1) return;

    const progress = ((chapterIndex + 1) / CHAPTERS.length) * 100;
    this.emotionalProgress = progress;

    // Update progress bar
    const progressBar = document.getElementById('timeline-progress');
    progressBar.style.width = `${progress}%`;
    progressBar.setAttribute('aria-valuenow', Math.round(progress));

    // Update timeline track aria attributes
    const timelineTrack = document.querySelector('.timeline-track');
    timelineTrack.setAttribute('aria-valuenow', Math.round(progress));
    timelineTrack.setAttribute('aria-valuetext', `Chapter ${chapterId} of ${CHAPTERS.length}`);

    // Highlight current marker
    this.timelineMarkers.forEach((marker, index) => {
      marker.classList.toggle('current', index === chapterIndex);
      marker.classList.toggle('completed', index < chapterIndex);
    });
  }

  markChapterCompleted(chapterId) {
    const chapterElement = this.chapterElements.get(chapterId);
    if (chapterElement) {
      chapterElement.classList.add('completed');
      
      // Add completion indicator
      const completionIcon = document.createElement('span');
      completionIcon.className = 'completion-icon';
      completionIcon.textContent = '✓';
      completionIcon.setAttribute('aria-label', 'Completed');
      
      // Remove existing completion icon if present
      const existingIcon = chapterElement.querySelector('.completion-icon');
      if (existingIcon) {
        existingIcon.remove();
      }
      
      chapterElement.appendChild(completionIcon);
    }

    // Update timeline marker
    const markerIndex = CHAPTERS.findIndex(ch => ch.id === chapterId);
    if (markerIndex !== -1 && this.timelineMarkers[markerIndex]) {
      this.timelineMarkers[markerIndex].classList.add('completed');
    }
  }

  updateProgress(chapterId, progress) {
    const chapterElement = this.chapterElements.get(chapterId);
    if (chapterElement) {
      // Add progress indicator
      chapterElement.style.setProperty('--chapter-progress', `${progress}%`);
      
      if (progress > 0 && progress < 100) {
        chapterElement.classList.add('in-progress');
      } else if (progress >= 100) {
        chapterElement.classList.remove('in-progress');
        this.markChapterCompleted(chapterId);
      }
    }
  }

  toggleNavigation() {
    const sideNav = document.querySelector('.side-navigation');
    this.isNavigationOpen = !this.isNavigationOpen;
    
    sideNav.classList.toggle('open', this.isNavigationOpen);
    
    // Update toggle button
    const navToggle = document.querySelector('.nav-toggle');
    navToggle.setAttribute('aria-expanded', this.isNavigationOpen.toString());
    navToggle.setAttribute('aria-label', this.isNavigationOpen ? 'Close navigation' : 'Open navigation');
    
    // Focus management
    if (this.isNavigationOpen) {
      const firstChapter = sideNav.querySelector('.chapter-link');
      if (firstChapter) {
        firstChapter.focus();
      }
    }
  }

  closeNavigation() {
    const sideNav = document.querySelector('.side-navigation');
    this.isNavigationOpen = false;
    sideNav.classList.remove('open');
    
    const navToggle = document.querySelector('.nav-toggle');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
  }

  handleTimelineClick(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const clickPosition = (event.clientX - rect.left) / rect.width;
    const chapterIndex = Math.round(clickPosition * (CHAPTERS.length - 1));
    
    if (chapterIndex >= 0 && chapterIndex < CHAPTERS.length) {
      this.navigateToChapter(CHAPTERS[chapterIndex].id);
    }
  }

  handleTimelineKeyNavigation(event) {
    const currentIndex = this.currentChapter ? 
      CHAPTERS.findIndex(ch => ch.id === this.currentChapter.id) : 0;
    
    let newIndex = currentIndex;
    
    switch (event.key) {
      case 'ArrowLeft':
        newIndex = Math.max(0, currentIndex - 1);
        break;
      case 'ArrowRight':
        newIndex = Math.min(CHAPTERS.length - 1, currentIndex + 1);
        break;
      case 'Home':
        newIndex = 0;
        break;
      case 'End':
        newIndex = CHAPTERS.length - 1;
        break;
      default:
        return;
    }
    
    event.preventDefault();
    this.navigateToChapter(CHAPTERS[newIndex].id);
  }

  handleChapterKeyNavigation(event, chapterId) {
    const chapters = Array.from(this.chapterElements.keys());
    const currentIndex = chapters.indexOf(chapterId);
    
    let newIndex = currentIndex;
    
    switch (event.key) {
      case 'ArrowUp':
        newIndex = Math.max(0, currentIndex - 1);
        break;
      case 'ArrowDown':
        newIndex = Math.min(chapters.length - 1, currentIndex + 1);
        break;
      case 'Home':
        newIndex = 0;
        break;
      case 'End':
        newIndex = chapters.length - 1;
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.navigateToChapter(chapterId);
        return;
      default:
        return;
    }
    
    event.preventDefault();
    const newChapterId = chapters[newIndex];
    const newElement = this.chapterElements.get(newChapterId);
    if (newElement) {
      newElement.focus();
    }
  }

  showEmotionPreview(chapter) {
    // Create or update emotion preview tooltip
    let preview = document.getElementById('emotion-preview');
    if (!preview) {
      preview = document.createElement('div');
      preview.id = 'emotion-preview';
      preview.className = 'emotion-preview';
      document.body.appendChild(preview);
    }
    
    preview.innerHTML = `
      <strong>Chapter ${chapter.id}: ${chapter.title}</strong>
      <p>${chapter.description}</p>
      <span class="emotion-tag ${chapter.emotion}">${chapter.emotion}</span>
    `;
    
    preview.classList.add('visible');
  }

  hideEmotionPreview() {
    const preview = document.getElementById('emotion-preview');
    if (preview) {
      preview.classList.remove('visible');
    }
  }

  announceChapterChange(chapter) {
    // Create announcement for screen readers
    const announcement = document.createElement('div');
    announcement.className = 'sr-announcement';
    announcement.setAttribute('aria-live', 'polite');
    announcement.textContent = `Now viewing Chapter ${chapter.id}: ${chapter.title}`;
    
    document.body.appendChild(announcement);
    
    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }

  getEmotionIcon(emotion) {
    const icons = {
      calm: '🕊️',
      anxiety: '⚡',
      hope: '🌱',
      grief: '🌧️',
      love: '💙'
    };
    return icons[emotion] || '●';
  }

  handleResize() {
    // Recalculate timeline marker positions on resize
    this.timelineMarkers.forEach((marker, index) => {
      const position = (index / (CHAPTERS.length - 1)) * 100;
      marker.style.left = `${position}%`;
    });
  }

  // Public API
  getCurrentChapter() {
    return this.currentChapter;
  }

  getProgress() {
    return this.emotionalProgress;
  }

  setChapterAccessibility(chapterId, accessible) {
    const chapterElement = this.chapterElements.get(chapterId);
    if (chapterElement) {
      chapterElement.classList.toggle('accessible', accessible);
      chapterElement.setAttribute('aria-disabled', (!accessible).toString());
    }
  }
}