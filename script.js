// Game State
let gameState = {
    currentPhase: 0,
    timer: 48 * 60, // 48 minutes in seconds
    timerInterval: null,
    audioEnabled: false,
    largeText: false,
    highContrast: false,
    isLoading: false,
    imagesPreloaded: false
};

// Performance optimization: Preload critical images
const criticalImages = [
    'MAIN FILE.PNG',
    'NEWS ARTICLE.PNG',
    'POLICE REPORT1.PNG',
    'PUBLIC THREAD.JPG',
    'ALICIA.PNG',
    'THEO.PNG',
    'GABRIEL.PNG'
];

// Preload images for better performance
function preloadImages() {
    gameState.isLoading = true;
    let loaded = 0;
    const total = criticalImages.length;
    
    criticalImages.forEach(imageName => {
        const img = new Image();
        img.onload = () => {
            loaded++;
            if (loaded === total) {
                gameState.imagesPreloaded = true;
                gameState.isLoading = false;
                console.log('✅ Critical images preloaded');
            }
        };
        img.onerror = () => {
            loaded++;
            console.warn(`⚠️ Failed to preload: ${imageName}`);
        };
        img.src = `images/${imageName}`;
    });
}

// Enhanced timer with warning states
function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timer / 60);
    const seconds = gameState.timer % 60;
    const timeString = `⏱ ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    elements.timer.textContent = timeString;
    
    // Add warning class when time is running low
    if (gameState.timer <= 300) { // 5 minutes
        elements.timer.classList.add('timer-warning');
    } else {
        elements.timer.classList.remove('timer-warning');
    }
}

// Touch/click event optimization
function addTouchFeedback(element) {
    element.addEventListener('touchstart', function() {
        this.style.transform = 'scale(0.95)';
    }, { passive: true });
    
    element.addEventListener('touchend', function() {
        this.style.transform = '';
    }, { passive: true });
}

// Optimized image loading with lazy loading
function createOptimizedImage(src, alt, className) {
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = `images/${src}`;
    img.alt = alt;
    if (className) img.className = className;
    
    // Add loading placeholder
    img.onload = () => {
        img.style.opacity = '1';
    };
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
    
    return img;
}

// Debounced resize handler for performance
let resizeTimeout;
function handleResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Recalculate layouts if needed
        if (elements.evidenceLightbox.style.display === 'block') {
            // Adjust lightbox size
            const lightboxImage = document.getElementById('lightboxImage');
            if (lightboxImage.src) {
                lightboxImage.style.maxHeight = window.innerHeight * 0.7 + 'px';
            }
        }
    }, 150);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Service Worker registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Evidence data structure
const evidenceData = {
    // Phase 1
    'news-article': {
        title: 'Evidence — News Article',
        images: ['NEWS ARTICLE.PNG'],
        caption: 'A standard news report documenting the death of Gabriel Berenson. Early media coverage framed Alicia as the prime suspect.'
    },
    'police-report': {
        title: 'Evidence — Police Report',
        images: ['POLICE REPORT1.PNG'],
        caption: 'Official incident report containing medical notes, investigation details, and challenges in establishing a timeline.'
    },
    'public-thread': {
        title: 'Evidence — Public Thread',
        images: ['PUBLIC THREAD.JPG'],
        caption: 'Anonymous online comments speculating about Alicia\'s silence and Gabriel\'s death. Theories are conflicting and unverified.'
    },
    
    // Phase 2
    'anon-entry-1': {
        title: 'Evidence — Anonymous Entry (MorpheusMind)',
        images: ['ANON ENTRY #1.JPG'],
        caption: 'An unsigned online entry expressing persistent fascination with Alicia Berenson. Author self-identifies as a psychotherapist and describes a growing intent to work at The Grove.'
    },
    'session-report-1': {
        title: 'Evidence — Session Report #1',
        images: ['SESSION REPORT #1.PNG', 'SESSION REPORT #1 (2).PNG'],
        caption: 'Initial clinical contact between Theo Faber and Alicia Berenson. Records baseline presentation, non-verbal behavior, and therapeutic objectives.'
    },
    'case-report-1': {
        title: 'Evidence — Case Report #1',
        images: ['CASE REPORT #1.PNG', 'CASE REPORT #1 (2).PNG', 'CASE REPORT #1 (3).PNG'],
        caption: 'Operational notes documenting interactions with staff and security. Includes a statement from Yuri that directly addresses the therapist\'s personal boundaries.',
        quote: '"Go home to your wife. Go home to Kathy, who loves you... And leave Alicia behind."'
    },
    
    // Phase 3
    'diary-1': {
        title: 'Evidence — Diary #1 (July 22–26)',
        images: ['DIARY 1.PNG'],
        caption: 'Personal entries written by Alicia Berenson over five consecutive days. Establishes emotional state and recurring motifs prior to the incident.'
    },
    'case-file-1': {
        title: 'Evidence — Case File #1: Max Berenson (Interview)',
        images: ['CASE FILE #1.PNG', 'CASE FILE #1 (2).PNG'],
        caption: 'Informational interview with the deceased\'s brother-in-law. Contains statements and demeanor indicators raising potential inconsistencies.'
    },
    'case-file-2': {
        title: 'Evidence — Case File #2: Paul Rose (Interview Attempt)',
        images: ['CASE FILE #2.PNG', 'CASE FILE #2 (2).PNG'],
        caption: 'Attempted interview with Alicia\'s cousin. Records limited cooperation and scheduling barriers; flags unusual reluctance.'
    },
    'case-file-3': {
        title: 'Evidence — Case File #3: Jean-Felix Martin (Interview)',
        images: ['CASE FILE #3.PNG', 'CASE FILE #3 (2).PNG'],
        caption: 'Interview with a former friend and art associate. Notes conflicting accounts related to Alicia\'s work and interpersonal history.'
    },
    'anon-entry-2': {
        title: 'Evidence — Anonymous Entry (MorpheusMind)',
        images: ['ANON ENTRY #2.JPG'],
        caption: 'Unsigned online entry indicating the author\'s discovery of a spouse\'s infidelity. Tone reflects escalation in surveillance and personal fixation.'
    },
    
    // Phase 4
    'session-report-2': {
        title: 'Evidence — Session Report #2',
        images: ['SESSION REPORT #2.PNG', 'SESSION REPORT #2 (2).PNG'],
        caption: 'Second session between Theo and Alicia. Alicia responds nonverbally with a faint smile during a painting intervention suggestion.'
    },
    'case-report-2': {
        title: 'Evidence — Case Report #2',
        images: ['CASE REPORT #2.PNG'],
        caption: 'Theo\'s conversation with Alicia\'s neighbor Barbie, who reveals a suspicious photograph Alicia took.'
    },
    'evidence-2': {
        title: 'Evidence — Photograph of Alleged Stalker',
        images: ['EVIDENCE #2.JPG'],
        caption: 'Photograph taken by Alicia of a man she believed was following her.'
    },
    
    // Phase 5
    'session-report-3': {
        title: 'Evidence — Session Report #3',
        images: ['SESSION REPORT #3.PNG', 'SESSION REPORT #3 (2).PNG'],
        caption: 'Breakthrough session where Alicia gives Theo her diary, marking the first significant progress in therapy.'
    },
    'diary-2': {
        title: 'Evidence — Diary #2',
        images: ['DIARY #2.PNG', 'DIARY #2 (2).PNG', 'DIARY #2 (3).PNG', 'DIARY #2 (4).PNG'],
        caption: 'Alicia\'s detailed account of being stalked and the events leading up to Gabriel\'s murder. Four pages of crucial evidence.'
    },
    'session-report-4': {
        title: 'Evidence — Session Report #4',
        images: ['SESSION REPORT #4.PNG', 'SESSION REPORT #4 (2).PNG'],
        caption: 'Historic breakthrough: Alicia finally speaks after months of silence, beginning to reveal her truth.'
    },
    'session-report-5': {
        title: 'Evidence — Session Report #5',
        images: ['SESSION REPORT #5.PNG', 'SESSION REPORT #5 (2).PNG'],
        caption: 'Transcript dialogue between Alicia and Theo as she begins to open up about her experiences.'
    },
    'session-report-6': {
        title: 'Evidence — Session Report #6',
        images: ['SESSION REPORT #6.PNG', 'SESSION REPORT #6 (2).PNG'],
        caption: 'Continued dialogue revealing more details about the night of the murder and Alicia\'s state of mind.'
    },
    'session-report-7': {
        title: 'Evidence — Session Report #7',
        images: ['SESSION REPORT #7.PNG', 'SESSION REPORT #7 (2).PNG'],
        caption: 'Deep therapeutic conversation where Alicia reveals more about her relationship with Gabriel and the stalker.'
    },
    'session-report-8': {
        title: 'Evidence — Session Report #8',
        images: ['SESSION REPORT #8.PNG', 'SESSION REPORT #8 (2).PNG'],
        caption: 'Final recorded session with crucial revelations about the true nature of the stalking and murder.'
    },
    
    // Phase 6
    'evidence-exhibit-1': {
        title: 'Evidence — Evidence Exhibit #1',
        images: ['EVIDENCE EXHIBIT #1.PNG'],
        caption: 'Diomedes denies that Alicia\'s stalker existed, contradicting previous testimonies and raising questions about reliability.'
    },
    'evidence-exhibit-2': {
        title: 'Evidence — Evidence Exhibit #2',
        images: ['EVIDENCE EXHIBIT #2.PNG'],
        caption: 'Forensic report reclassifies the cause of death from overdose to homicide, fundamentally changing the case.'
    },
    'evidence-exhibit-3': {
        title: 'Evidence — Evidence Exhibit #3',
        images: ['EVIDENCE EXHIBIT #3.PNG'],
        caption: 'Witness movement log reveals inconsistencies in reported timelines and locations of key individuals.'
    },
    'anon-entry-3': {
        title: 'Evidence — Anonymous Entry (MorpheusMind)',
        images: ['ANON ENTRY #3.JPG'],
        caption: 'Author admits to stalking their spouse, revealing personal motivations behind their obsession with Alicia\'s case.'
    },
    
    // Phase 7
    'anon-entry-4': {
        title: 'Evidence — Anonymous Entry (MorpheusMind)',
        images: ['ANON ENTRY #4.JPG'],
        caption: 'Final entry where the author describes stalking and entering Alicia\'s home, revealing the true identity of the perpetrator.'
    },
    'last-diary': {
        title: 'Evidence — Last Diary',
        images: ['LAST DIARY.PNG', 'LAST DIARY (2).PNG', 'LAST DIARY (3).PNG', 'LAST DIARY (4).PNG'],
        caption: 'Alicia\'s final confession written after being injected, revealing the complete truth about the murder and her silence.'
    }
};

// Phase configurations
const phases = {
    1: {
        title: "Phase 1: Public Narrative & Official Records",
        subtitle: "Select a file to review.",
        evidence: ['news-article', 'police-report', 'public-thread'],
        puzzle: {
            type: 'text',
            question: 'What is so fragile that saying its name breaks it?',
            answer: 'SILENCE',
            hint: 'Think about the central theme of the story...'
        }
    },
    2: {
        title: "Phase 2: Internal Accounts & First Contact",
        subtitle: "Select a file to review.",
        evidence: ['anon-entry-1', 'session-report-1', 'case-report-1'],
        puzzle: null
    },
    3: {
        title: "Phase 3: Interviews & Diary Records",
        subtitle: "Select a file to review.",
        evidence: ['diary-1', 'case-file-1', 'case-file-2', 'case-file-3', 'anon-entry-2'],
        puzzle: {
            type: 'text',
            question: 'I am a three-digit number.\nMy tens digit is five more than my ones digit.\nMy hundreds digit is eight less than my tens digit.\nWhat number am I?',
            answer: '194',
            hint: 'Work backwards from the relationships between digits...'
        }
    },
    4: {
        title: "Phase 4: New Responses & Observation",
        subtitle: "Select a file to review.",
        evidence: ['session-report-2', 'case-report-2', 'evidence-2'],
        puzzle: {
            type: 'text',
            question: 'Unscramble the letters to form a meaningful word: THRUT',
            answer: 'TRUTH',
            hint: 'Rearrange the letters to spell something the investigation seeks...'
        }
    },
    5: {
        title: "Phase 5: Major Breakthroughs",
        subtitle: "Select a file to review.",
        evidence: ['session-report-3', 'diary-2', 'session-report-4', 'session-report-5', 'session-report-6', 'session-report-7', 'session-report-8'],
        puzzle: {
            type: 'text',
            question: '2, 6, 12, 20, 30, ___ ?',
            answer: '42',
            hint: 'Look at the differences between consecutive numbers...'
        }
    },
    6: {
        title: "Phase 6: Contradictions & Reclassification",
        subtitle: "Select a file to review.",
        evidence: ['evidence-exhibit-1', 'evidence-exhibit-2', 'evidence-exhibit-3', 'anon-entry-3'],
        puzzle: {
            type: 'text',
            question: 'Decode the message: — —. ..- .. .-.. -',
            answer: 'GUILT',
            hint: 'This is Morse code. — = dash, . = dot'
        }
    },
    7: {
        title: "Phase 7: Grand Reveal & Verdict",
        subtitle: "Select a file to review.",
        evidence: ['anon-entry-4', 'last-diary'],
        puzzle: {
            type: 'identity',
            question: 'Who fits the description? (Psychotherapist, The Grove, cheating spouse)',
            options: ['Alicia', 'Theo', 'Jean-Felix', 'Max'],
            answer: 'Theo'
        },
        finalDecision: {
            question: 'Who is guilty of the murder?',
            options: ['Theo', 'Alicia', 'Jean-Felix', 'Max'],
            correctAnswers: ['Theo', 'Alicia']
        }
    }
};

// DOM Elements
const elements = {
    landingPage: null,
    gameContent: null,
    postGameContent: null,
    topBar: null,
    timer: null,
    phaseIndicator: null,
    fadeOverlay: null,
    backgroundAudio: null,
    charactersModal: null,
    accessibilityModal: null,
    evidenceLightbox: null
};

// Initialize game
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    setupEventListeners();
    preloadImages();
    setupPerformanceOptimizations();
});

function setupPerformanceOptimizations() {
    // Add resize handler
    window.addEventListener('resize', handleResize, { passive: true });
    
    // Add touch feedback to interactive elements
    document.querySelectorAll('.evidence-button, .action-button, .primary-button').forEach(addTouchFeedback);
    
    // Setup intersection observer for animations
    document.querySelectorAll('.phase-container, .evidence-button').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Optimize scroll performance
    let ticking = false;
    function updateScrollState() {
        // Add scroll-based optimizations here
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateScrollState);
            ticking = true;
        }
    }, { passive: true });
}

function initializeElements() {
    elements.landingPage = document.getElementById('landingPage');
    elements.gameContent = document.getElementById('gameContent');
    elements.postGameContent = document.getElementById('postGameContent');
    elements.topBar = document.getElementById('topBar');
    elements.timer = document.getElementById('timer');
    elements.phaseIndicator = document.getElementById('phaseIndicator');
    elements.fadeOverlay = document.getElementById('fadeOverlay');
    elements.backgroundAudio = document.getElementById('backgroundAudio');
    elements.charactersModal = document.getElementById('charactersModal');
    elements.accessibilityModal = document.getElementById('accessibilityModal');
    elements.evidenceLightbox = document.getElementById('evidenceLightbox');
}

function setupEventListeners() {
    // Start Investigation button
    document.getElementById('startInvestigation').addEventListener('click', startInvestigation);
    
    // Modal triggers
    document.getElementById('charactersLink').addEventListener('click', () => openModal('charactersModal'));
    document.getElementById('accessibilityLink').addEventListener('click', () => openModal('accessibilityModal'));
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModals);
    });
    
    // Click outside modal to close
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            closeModals();
        }
        if (event.target.classList.contains('lightbox')) {
            closeLightbox();
        }
    });
    
    // Accessibility options
    document.getElementById('largeText').addEventListener('change', toggleLargeText);
    document.getElementById('highContrast').addEventListener('change', toggleHighContrast);
    document.getElementById('backgroundAudio').addEventListener('change', toggleBackgroundAudio);
    
    // Lightbox navigation
    document.getElementById('prevImage').addEventListener('click', previousImage);
    document.getElementById('nextImage').addEventListener('click', nextImage);
    
    // Lightbox close
    document.querySelector('#evidenceLightbox .close').addEventListener('click', closeLightbox);
}

function startInvestigation() {
    // Fade to black
    elements.fadeOverlay.classList.add('active');
    
    setTimeout(() => {
        // Hide landing page
        elements.landingPage.classList.remove('active');
        elements.landingPage.classList.add('hidden');
        
        // Show game content and top bar
        elements.gameContent.classList.remove('hidden');
        elements.gameContent.classList.add('active');
        elements.topBar.classList.remove('hidden');
        document.querySelector('.main-content').classList.add('with-topbar');
        
        // Start timer
        startTimer();
        
        // Start audio if enabled
        if (gameState.audioEnabled) {
            elements.backgroundAudio.play().catch(e => console.log('Audio autoplay prevented'));
        }
        
        // Load Phase 1
        gameState.currentPhase = 1;
        loadPhase(1);
        
        // Remove fade
        setTimeout(() => {
            elements.fadeOverlay.classList.remove('active');
        }, 300);
    }, 600);
}

function startTimer() {
    gameState.timerInterval = setInterval(() => {
        gameState.timer--;
        updateTimerDisplay();
        
        if (gameState.timer <= 0) {
            timeExpired();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timer / 60);
    const seconds = gameState.timer % 60;
    elements.timer.textContent = `⏱ ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function timeExpired() {
    clearInterval(gameState.timerInterval);
    // Go to time-expired ending
    loadPostGame('time-expired');
}

function loadPhase(phaseNumber) {
    const phase = phases[phaseNumber];
    if (!phase) return;
    
    gameState.currentPhase = phaseNumber;
    elements.phaseIndicator.textContent = `• Phase ${phaseNumber} / 7`;
    
    const html = `
        <div class="phase-container">
            <h1 class="phase-title">${phase.title}</h1>
            <p class="phase-subtitle">${phase.subtitle}</p>
            
            <div class="evidence-buttons">
                ${phase.evidence.map(evidenceId => `
                    <button class="evidence-button" onclick="openEvidence('${evidenceId}')">
                        Open ${getEvidenceButtonText(evidenceId)}
                    </button>
                `).join('')}
            </div>
            
            ${phase.puzzle ? `
                <button class="action-button" onclick="openPuzzle(${phaseNumber})">
                    Proceed to Puzzle
                </button>
            ` : `
                <button class="action-button" onclick="nextPhase()">
                    Continue to Phase ${phaseNumber + 1}
                </button>
            `}
        </div>
    `;
    
    elements.gameContent.innerHTML = html;
}

function getEvidenceButtonText(evidenceId) {
    const textMap = {
        'news-article': 'News Article',
        'police-report': 'Police Report',
        'public-thread': 'Public Thread',
        'anon-entry-1': 'Anonymous Entry (MorpheusMind)',
        'anon-entry-2': 'Anonymous Entry (MorpheusMind)',
        'anon-entry-3': 'Anonymous Entry (MorpheusMind)',
        'anon-entry-4': 'Anonymous Entry (MorpheusMind)',
        'session-report-1': 'Session Report #1',
        'session-report-2': 'Session Report #2',
        'session-report-3': 'Session Report #3',
        'session-report-4': 'Session Report #4',
        'session-report-5': 'Session Report #5',
        'session-report-6': 'Session Report #6',
        'session-report-7': 'Session Report #7',
        'session-report-8': 'Session Report #8',
        'case-report-1': 'Case Report #1',
        'case-report-2': 'Case Report #2',
        'diary-1': 'Diary #1 (July 22–26)',
        'diary-2': 'Diary #2',
        'case-file-1': 'Case File #1 — Max Berenson',
        'case-file-2': 'Case File #2 — Paul Rose',
        'case-file-3': 'Case File #3 — Jean-Felix Martin',
        'evidence-2': 'Evidence #2 (Photo)',
        'evidence-exhibit-1': 'Evidence Exhibit #1',
        'evidence-exhibit-2': 'Evidence Exhibit #2',
        'evidence-exhibit-3': 'Evidence Exhibit #3',
        'last-diary': 'Last Diary'
    };
    return textMap[evidenceId] || evidenceId;
}

function openEvidence(evidenceId) {
    const evidence = evidenceData[evidenceId];
    if (!evidence) return;
    
    if (evidence.images.length === 1) {
        // Single image - show in simple evidence screen
        showEvidenceScreen(evidence);
    } else {
        // Multiple images - show in lightbox with navigation
        showEvidenceLightbox(evidence, 0);
    }
}

function showEvidenceScreen(evidence) {
    const html = `
        <div class="phase-container evidence-screen">
            <h1 class="phase-title">${evidence.title}</h1>
            <img src="images/${evidence.images[0]}" alt="${evidence.title}" class="evidence-image">
            <div class="evidence-caption">
                <p>${evidence.caption}</p>
                ${evidence.quote ? `<p class="evidence-quote">${evidence.quote}</p>` : ''}
            </div>
            <button class="back-button" onclick="loadPhase(${gameState.currentPhase})">
                Back to Phase Menu
            </button>
        </div>
    `;
    
    elements.gameContent.innerHTML = html;
}

function showEvidenceLightbox(evidence, imageIndex = 0) {
    const lightbox = elements.evidenceLightbox;
    const image = document.getElementById('lightboxImage');
    const title = document.getElementById('evidenceTitle');
    const description = document.getElementById('evidenceDescription');
    const quote = document.getElementById('evidenceQuote');
    const prevBtn = document.getElementById('prevImage');
    const nextBtn = document.getElementById('nextImage');
    
    // Set content
    image.src = `images/${evidence.images[imageIndex]}`;
    title.textContent = evidence.title;
    description.textContent = evidence.caption;
    quote.textContent = evidence.quote || '';
    quote.style.display = evidence.quote ? 'block' : 'none';
    
    // Set navigation
    prevBtn.disabled = imageIndex === 0;
    nextBtn.disabled = imageIndex === evidence.images.length - 1;
    
    // Store current evidence and index for navigation
    lightbox.currentEvidence = evidence;
    lightbox.currentIndex = imageIndex;
    
    // Show lightbox
    lightbox.style.display = 'block';
}

function previousImage() {
    const lightbox = elements.evidenceLightbox;
    if (lightbox.currentIndex > 0) {
        showEvidenceLightbox(lightbox.currentEvidence, lightbox.currentIndex - 1);
    }
}

function nextImage() {
    const lightbox = elements.evidenceLightbox;
    if (lightbox.currentIndex < lightbox.currentEvidence.images.length - 1) {
        showEvidenceLightbox(lightbox.currentEvidence, lightbox.currentIndex + 1);
    }
}

function closeLightbox() {
    elements.evidenceLightbox.style.display = 'none';
}

function openPuzzle(phaseNumber) {
    const phase = phases[phaseNumber];
    const puzzle = phase.puzzle;
    
    if (puzzle.type === 'identity') {
        showIdentityPuzzle(puzzle);
    } else if (puzzle.type === 'text') {
        showTextPuzzle(puzzle);
    }
}

function showTextPuzzle(puzzle) {
    const html = `
        <div class="phase-container puzzle-screen">
            <h1 class="phase-title">Puzzle — Investigation Challenge</h1>
            <div class="puzzle-prompt">${puzzle.question.replace(/\n/g, '<br>')}</div>
            <div class="puzzle-input">
                <input type="text" id="puzzleAnswer" placeholder="Enter your answer">
            </div>
            <div class="puzzle-buttons">
                <button class="submit-button" onclick="submitAnswer()">Submit</button>
                <button class="skip-button" onclick="skipPuzzle()">Skip</button>
            </div>
            <div id="puzzleResult" class="puzzle-result hidden"></div>
        </div>
    `;
    
    elements.gameContent.innerHTML = html;
    
    // Focus on input
    document.getElementById('puzzleAnswer').focus();
    
    // Allow Enter key to submit
    document.getElementById('puzzleAnswer').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitAnswer();
        }
    });
}

function showIdentityPuzzle(puzzle) {
    const html = `
        <div class="phase-container puzzle-screen">
            <h1 class="phase-title">Puzzle — Identity Check</h1>
            <div class="puzzle-prompt">${puzzle.question}</div>
            <div class="puzzle-input">
                <select id="puzzleAnswer">
                    <option value="">Choose a suspect...</option>
                    ${puzzle.options.map(option => `<option value="${option}">${option}</option>`).join('')}
                </select>
            </div>
            <div class="puzzle-buttons">
                <button class="submit-button" onclick="submitAnswer()">Submit</button>
                <button class="skip-button" onclick="skipPuzzle()">Skip</button>
            </div>
            <div id="puzzleResult" class="puzzle-result hidden"></div>
        </div>
    `;
    
    elements.gameContent.innerHTML = html;
}

function submitAnswer() {
    const answer = document.getElementById('puzzleAnswer').value.trim().toUpperCase();
    const phase = phases[gameState.currentPhase];
    const puzzle = phase.puzzle;
    const resultDiv = document.getElementById('puzzleResult');
    
    if (answer === puzzle.answer.toUpperCase()) {
        resultDiv.className = 'puzzle-result correct';
        resultDiv.textContent = 'Answer accepted. Proceeding to the next phase.';
        resultDiv.innerHTML += '<br><button class="action-button" onclick="nextPhase()" style="margin-top: 20px;">Continue</button>';
    } else {
        resultDiv.className = 'puzzle-result incorrect';
        resultDiv.textContent = 'Incorrect. Try again or press Skip to continue.';
    }
    
    resultDiv.classList.remove('hidden');
}

function skipPuzzle() {
    const resultDiv = document.getElementById('puzzleResult');
    resultDiv.className = 'puzzle-result skipped';
    resultDiv.textContent = 'Skip confirmed. Continuing investigation.';
    resultDiv.innerHTML += '<br><button class="action-button" onclick="nextPhase()" style="margin-top: 20px;">Continue</button>';
    resultDiv.classList.remove('hidden');
}

function nextPhase() {
    if (gameState.currentPhase === 7) {
        // Special handling for Phase 7 - show final decision
        if (!document.getElementById('finalDecision')) {
            showFinalDecision();
            return;
        } else {
            // Go to post-game
            loadPostGame('normal');
            return;
        }
    }
    
    if (gameState.currentPhase < 7) {
        gameState.currentPhase++;
        loadPhase(gameState.currentPhase);
    }
}

function showFinalDecision() {
    const phase = phases[7];
    const decision = phase.finalDecision;
    
    const html = `
        <div class="phase-container puzzle-screen" id="finalDecision">
            <h1 class="phase-title">Final Decision — Who is Guilty?</h1>
            <div class="puzzle-prompt">${decision.question}</div>
            <div class="puzzle-input">
                <select id="finalAnswer">
                    <option value="">Choose the guilty party...</option>
                    ${decision.options.map(option => `<option value="${option}">${option}</option>`).join('')}
                </select>
            </div>
            <div class="puzzle-buttons">
                <button class="submit-button" onclick="submitFinalAnswer()">Submit Verdict</button>
            </div>
            <div id="finalResult" class="puzzle-result hidden"></div>
        </div>
    `;
    
    elements.gameContent.innerHTML = html;
}

function submitFinalAnswer() {
    const answer = document.getElementById('finalAnswer').value;
    const phase = phases[7];
    const decision = phase.finalDecision;
    const resultDiv = document.getElementById('finalResult');
    
    if (decision.correctAnswers.includes(answer)) {
        resultDiv.className = 'puzzle-result correct';
        resultDiv.textContent = 'Verdict recorded. Case closed.';
    } else {
        resultDiv.className = 'puzzle-result correct'; // Accept any answer for story purposes
        resultDiv.textContent = 'Verdict recorded. Case closed.';
    }
    
    resultDiv.innerHTML += '<br><button class="action-button" onclick="loadPostGame(\'normal\')" style="margin-top: 20px;">Continue to Final Review</button>';
    resultDiv.classList.remove('hidden');
}

function loadPostGame(ending = 'normal') {
    clearInterval(gameState.timerInterval);
    
    // Hide game content, show post-game
    elements.gameContent.classList.add('hidden');
    elements.postGameContent.classList.remove('hidden');
    elements.postGameContent.classList.add('active');
    
    showCaseClosedScreen();
}

function showCaseClosedScreen() {
    const html = `
        <div class="post-game-screen">
            <div class="case-closed-stamp">CASE CLOSED</div>
            <h2>Investigation Complete</h2>
            <p>You have examined all available evidence and reached a verdict. The truth has been revealed through careful investigation and analysis of the psychological complexities surrounding Alicia Berenson's silence.</p>
            <button class="action-button" onclick="showBookExplanation()">Continue to Book Analysis</button>
        </div>
    `;
    
    elements.postGameContent.innerHTML = html;
}

function showBookExplanation() {
    const html = `
        <div class="post-game-screen">
            <h1 class="phase-title">Book Plot Explanation</h1>
            <div class="lesson-content">
                <p><strong>The Silent Patient</strong> reveals that Theo Faber, the psychotherapist obsessed with treating Alicia, is actually the mysterious stalker who caused the entire tragedy. Theo had been stalking Alicia after becoming obsessed with her, and when Gabriel discovered this obsession, Theo murdered him and then manipulated Alicia into believing she was responsible.</p>
                
                <p>Alicia's silence throughout the novel was not due to guilt over killing her husband, but rather a psychological response to the trauma of discovering that her trusted therapist was her stalker and her husband's killer. The anonymous entries signed "MorpheusMind" were Theo's own confessions, hidden in plain sight.</p>
                
                <p>The novel explores themes of obsession, manipulation, and the unreliable narrator, as readers discover that the person they trusted to solve the mystery was actually its architect. Alicia's final diary entries, written after Theo drugs her, reveal the complete truth about his manipulation and psychological abuse.</p>
            </div>
            <button class="action-button" onclick="showLessonLearned()">Continue to Personal Reflection</button>
        </div>
    `;
    
    elements.postGameContent.innerHTML = html;
}

function showLessonLearned() {
    const html = `
        <div class="post-game-screen">
            <h1 class="phase-title">Lesson Learned</h1>
            <div class="lesson-content">
                <p>Alex Michaelides' <em>The Silent Patient</em> is more than just a thriller. It is a powerful study of silence, trauma, and obsession. What struck me most was Alicia's refusal to speak. Her silence became louder than words and proved that what is left unsaid can hold the deepest meaning.</p>
                
                <p>The novel also showed me how hidden pain and unresolved trauma can shape people's lives. Both Alicia and Theo carried scars from their past, and those wounds guided their actions in ways they could not escape. This reminded me that everyone has a story we cannot see, and empathy is essential when trying to understand others.</p>
                
                <p>Finally, the book revealed the danger of obsession. Theo's fixation on Alicia blurred his judgment and destroyed his objectivity. It taught me that obsession, even when disguised as care, can become destructive.</p>
                
                <p>In the end, <em>The Silent Patient</em> left me with more than suspense. It gave me lessons about the human mind, the masks people wear, and the power of truth hidden in silence.</p>
            </div>
            <button class="action-button" onclick="showRecommendation()">Continue</button>
        </div>
    `;
    
    elements.postGameContent.innerHTML = html;
}

function showRecommendation() {
    const html = `
        <div class="post-game-screen">
            <h1 class="phase-title">Would I Recommend It to Others?</h1>
            <div class="lesson-content">
                <h2 style="color: #8B0000; font-size: 2em; margin-bottom: 20px;">BIG NO.</h2>
                
                <p>Although I truly loved <em>The Silent Patient</em>, I would not easily recommend it to others. The reason is not because it lacks brilliance, but rather because its brilliance lies in its darkness. The story is layered with trauma, obsession, and disturbing psychological elements that may be too heavy for the average reader. What I saw as beautiful and thought-provoking might strike others as unsettling or even unbearable.</p>
                
                <p>For me, the novel's depth and complexity made it unforgettable. I appreciated the way it explored silence, hidden pain, and the fragility of the human mind. However, I recognize that not everyone enjoys peering into the darkest corners of psychology. The twists, the suffering, and the disturbing revelations require a reader who is willing to confront uncomfortable truths about human nature.</p>
                
                <p>In this sense, <em>The Silent Patient</em> feels like a book meant for a particular kind of reader, someone who does not shy away from intensity, someone who appreciates the raw and unsettling beauty in exploring the mind's darkest depths. While I admire it greatly and consider it a masterpiece in its genre, I would hesitate to place it in everyone's hands.</p>
                
                <hr style="border: 1px solid #555; margin: 40px 0;">
                
                <div class="book-and-me">
                    <h2 style="font-size: 2em; color: #fff; margin-bottom: 20px;">MY BOOK AND I</h2>
                    <img src="images/MY BOOK AND ME.PNG" alt="Me with The Silent Patient" class="book-photo">
                    <p style="font-style: italic; color: #ccc; margin-top: 10px;">Me with The Silent Patient.</p>
                </div>
            </div>
            <button class="action-button" onclick="showGameOver()">Continue</button>
        </div>
    `;
    
    elements.postGameContent.innerHTML = html;
}

function showGameOver() {
    const html = `
        <div class="post-game-screen">
            <h1 class="phase-title">Game Over</h1>
            <div class="case-closed-stamp">Thank You</div>
            <p style="font-size: 1.5em; margin: 30px 0;">Thank you for investigating <em>The Silent Patient</em> with me.</p>
            <p>You have experienced the psychological complexity of Alex Michaelides' masterpiece through the lens of detective work, uncovering layer by layer the truth behind Alicia's silence and the web of obsession that led to tragedy.</p>
            
            <div style="margin-top: 50px; padding-top: 30px; border-top: 2px solid #555;">
                <p style="color: #ccc; font-style: italic;">Investigation completed. All evidence reviewed. Truth revealed.</p>
            </div>
        </div>
    `;
    
    elements.postGameContent.innerHTML = html;
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

// Accessibility functions
function toggleLargeText() {
    gameState.largeText = document.getElementById('largeText').checked;
    if (gameState.largeText) {
        document.body.classList.add('large-text');
    } else {
        document.body.classList.remove('large-text');
    }
}

function toggleHighContrast() {
    gameState.highContrast = document.getElementById('highContrast').checked;
    if (gameState.highContrast) {
        document.body.classList.add('high-contrast');
    } else {
        document.body.classList.remove('high-contrast');
    }
}

function toggleBackgroundAudio() {
    gameState.audioEnabled = document.getElementById('backgroundAudio').checked;
    if (gameState.audioEnabled) {
        elements.backgroundAudio.play().catch(e => console.log('Audio play failed'));
    } else {
        elements.backgroundAudio.pause();
    }
}
