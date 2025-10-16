// ================================
// EDUCATIONVISION AI - JavaScript
// Complete Application Logic
// ================================

// ================================
// GLOBAL CONSTANTS & DATA
// ================================

const PARENT_CONTACT = '9391599691';

const COURSE_DATA = {
    'school': {
        title: "Lower Education (Nursery - 10th)",
        image: "https://picsum.photos/800/400?random=20&seed=school",
        items: [
            { name: "UKG: Alphabets & Numbers (Animal Teachers)", videoId: "gHnWkmW6qRI", type: "course" },
            { name: "Grade 6: Laws of Motion (Superhero Mode)", videoId: "y2E74W3w1wQ", type: "course" },
            { name: "Grade 10: Organic Chemistry (VR Lab)", videoId: "iP0s2vU8_yI", type: "course" },
            { name: "Ancient History: Time Travel VR", videoId: "placeholder", type: "course" },
            { name: "Olympiads & NTSE Prep", videoId: "placeholder", type: "course" }
        ]
    },
    'higher_secondary': {
        title: "Higher Secondary Education (11-12th)",
        image: "https://picsum.photos/800/400?random=21&seed=secondary",
        items: [
            { name: "JEE/NEET Prep: EAMCET Mechanics Q (VR)", videoId: "placeholder", type: "course" },
            { name: "Commerce Stream: Financial Accounting", videoId: "placeholder", type: "course" },
            { name: "Arts/Humanities Stream: World History", videoId: "placeholder", type: "course" }
        ]
    },
    'vocational': {
        title: "Vocational & Diploma Courses",
        image: "https://picsum.photos/800/400?random=22&seed=vocational",
        items: [
            { name: "Digital Marketing Basics", videoId: "placeholder", type: "course" }
        ]
    },
    'undergraduate': {
        title: "Undergraduate Courses (B.Tech, MBBS, etc.)",
        image: "https://picsum.photos/800/400?random=23&seed=undergrad",
        items: [
            { name: "B.Tech: Aptitude & Reasoning", videoId: "placeholder", type: "course" },
            { name: "MBBS: Human Anatomy (3D VR)", videoId: "placeholder", type: "course" }
        ]
    },
    'postgraduate': {
        title: "Postgraduate Courses (MBA, M.Tech)",
        image: "https://picsum.photos/800/400?random=24&seed=postgrad",
        items: []
    },
    'professional': {
        title: "Professional & Specialized Courses",
        image: "https://picsum.photos/800/400?random=25&seed=pro",
        items: [
            { name: "AI/ML Fundamentals (AI Tutor Swarm Demo)", videoId: "placeholder", type: "course" }
        ]
    },
    'competitive': {
        title: "Career-Oriented Competitive Exams (UPSC, SSC)",
        image: "https://picsum.photos/800/400?random=26&seed=exams",
        items: []
    }
};

const VR_LESSONS = {
    title: "VR Story-Based Learning: Chemistry Lab",
    image: "https://picsum.photos/800/400?random=40&seed=vrlab",
    items: [
        { name: "1. Virtual Titration Experiment (Safety First!)", videoId: "pIuUZiOEo7k" },
        { name: "2. Visualizing Molecular Bonding (VR Experience)", videoId: "IiYRcwC30Ag" },
        { name: "3. Simulating Chemical Equilibrium", videoId: "ALpdRSagh-8" }
    ]
};

// ================================
// GLOBAL STATE VARIABLES
// ================================

let currentBackPage = 'sub-courses';
let currentCourseItems = [];
let isUserLoggedIn = false;
let sessionStarted = null;

// ================================
// DOM REFERENCES
// ================================

const chatModal = document.getElementById('chat-modal');
const chatWindow = document.getElementById('chat-window');
const chatInput = document.getElementById('chat-input');
const dashboardPage = document.getElementById('mother-ai-dashboard-page');

// ================================
// PARENT NOTIFICATION SYSTEM
// ================================

function sendParentNotification(message) {
    console.log(`[MOTHERAI NOTIFICATION API - Sent to ${PARENT_CONTACT}]`, message);
    alert(`[MOTHERAI NOTIFICATION API - Sent to ${PARENT_CONTACT}]\n\n${message}`);
}

function handleSessionStart() {
    if (!isUserLoggedIn) {
        isUserLoggedIn = true;
        sessionStarted = new Date();
        const startTime = sessionStarted.toLocaleTimeString();
        sendParentNotification(`Your child has just started learning on EducationVision AI at ${startTime}.`);
    }
}

function handleSessionEnd() {
    if (isUserLoggedIn && sessionStarted) {
        const sessionEndTime = new Date();
        const sessionDurationMs = sessionEndTime - sessionStarted;
        const sessionDurationMin = Math.round(sessionDurationMs / (1000 * 60));
        
        sendParentNotification(`Your child has just stopped using the website. Total session duration: ${sessionDurationMin} minutes.`);
        
        isUserLoggedIn = false;
        sessionStarted = null;
    }
}

// Track when user leaves the page
window.addEventListener('beforeunload', handleSessionEnd);

// ================================
// UTILITY FUNCTIONS
// ================================

function getCleanEmbedUrl(videoId) {
    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&rel=0&modestbranding=1&showinfo=0`;
}

// ================================
// PAGE NAVIGATION
// ================================

function navigateTo(pageId) {
    const pages = document.querySelectorAll('.page');
    const header = document.getElementById('main-header');

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });

    // Show target page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
        // Special handling for login page
        if (pageId === 'login') {
            targetPage.style.display = 'flex';
        } else {
            targetPage.style.display = 'block';
        }
    }

    // Show/hide header
    if (pageId === 'login') {
        header.style.display = 'none';
    } else {
        header.style.display = 'flex';
    }

    // Reset to student view when navigating to dashboard
    if (pageId === 'mother-ai-dashboard') {
        if (dashboardPage && dashboardPage.classList.contains('parent-mode')) {
            const toggleButton = document.getElementById('parent-view-toggle');
            if (toggleButton) toggleParentView(toggleButton);
        }
    }

    window.scrollTo(0, 0);
}

// ================================
// LOGIN HANDLER
// ================================

function handleLogin() {
    const usernameInput = document.getElementById('username-input').value.trim();
    const passwordInput = document.getElementById('password-input').value.trim();

    const DEFAULT_USER = 'ogteam';
    const DEFAULT_PASS = 'ogteam';

    if (usernameInput === DEFAULT_USER && passwordInput === DEFAULT_PASS) {
        handleSessionStart();
        alert('Login Successful! Welcome, ' + DEFAULT_USER + '!');
        navigateTo('home');
        
        // Start hero stats animation
        setTimeout(animateHeroStats, 500);
    } else {
        alert('Login Failed: Invalid Username or Password. Use default: ogteam / ogteam');
    }
}

// ================================
// HERO STATS ANIMATION
// ================================

function animateHeroStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    });
}

// ================================
// PARENT VIEW TOGGLE
// ================================

function toggleParentView(button) {
    const isParentMode = dashboardPage.classList.toggle('parent-mode');

    const summaryHeading = document.getElementById('summary-heading');
    const summaryText = document.getElementById('summary-text');
    const studentMetricsContainer = document.getElementById('student-metrics');

    if (isParentMode) {
        button.innerHTML = '<i class="fas fa-toggle-on"></i> STUDENT MODE';
        button.classList.add('active');
        summaryHeading.innerHTML = '<i class="fas fa-users"></i> PARENTAL INSIGHT SUMMARY';
        summaryText.innerHTML = 'Mother AI has processed the data and suggests a <strong>20-minute discussion</strong> about Geometry. Your child is <strong>Emotionally Good</strong>, but needs encouragement in weak areas. <strong>Action Tip:</strong> Suggest a 10-minute walk today.';

        studentMetricsContainer.innerHTML = `
            <div class="metric-card">
                <div class="metric-header">
                    <i class="fas fa-heart"></i>
                    <span>EMOTIONAL HEALTH</span>
                </div>
                <div class="metric-value rank-value">GOOD</div>
                <div class="metric-label">STABLE</div>
            </div>
            <div class="metric-card">
                <div class="metric-header">
                    <i class="fas fa-clock"></i>
                    <span>LAST SESSION</span>
                </div>
                <div class="metric-value">45 min</div>
                <div class="metric-label">DURATION</div>
            </div>
            <div class="metric-card">
                <div class="metric-header">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>WEAKEST SUBJECT</span>
                </div>
                <div class="metric-value">Geometry</div>
                <div class="metric-label">NEEDS PRACTICE</div>
            </div>
            <div class="metric-card">
                <div class="metric-header">
                    <i class="fas fa-lightbulb"></i>
                    <span>RECOMMENDATION</span>
                </div>
                <div class="metric-value">Extra Practice</div>
                <div class="metric-label">QUIZZES</div>
            </div>
        `;
    } else {
        button.innerHTML = '<i class="fas fa-toggle-off"></i> PARENT MODE';
        button.classList.remove('active');
        summaryHeading.innerHTML = '<i class="fas fa-graduation-cap"></i> PERSONALIZED LEARNING PATH';
        summaryText.innerHTML = 'Mother AI recommends revisiting <strong>Newton\'s Laws</strong> (Mastery: 72%) before advancing to <strong>Organic Chemistry</strong>. This optimization will boost your performance by 23%.';

        studentMetricsContainer.innerHTML = `
            <div class="metric-card">
                <div class="metric-header">
                    <i class="fas fa-chart-line"></i>
                    <span>SCIENCE MASTERY</span>
                </div>
                <div class="progress-ring">
                    <svg width="120" height="120">
                        <circle cx="60" cy="60" r="54"></circle>
                        <circle cx="60" cy="60" r="54" id="progress-circle"></circle>
                    </svg>
                    <div class="progress-value" id="science-mastery-value">88%</div>
                </div>
            </div>
            <div class="metric-card">
                <div class="metric-header">
                    <i class="fas fa-clock"></i>
                    <span>FOCUS TIME</span>
                </div>
                <div class="metric-value" id="focus-time">2h 45m</div>
                <div class="metric-label">TODAY</div>
            </div>
            <div class="metric-card">
                <div class="metric-header">
                    <i class="fas fa-trophy"></i>
                    <span>WEEKLY RANK</span>
                </div>
                <div class="metric-value rank-value" id="weekly-rank">#7</div>
                <div class="metric-label">TOP 10%</div>
            </div>
            <div class="metric-card">
                <div class="metric-header">
                    <i class="fas fa-smile"></i>
                    <span>WELLBEING</span>
                </div>
                <div class="metric-value" id="engagement-score">GOOD</div>
                <div class="metric-label">EMOTIONAL STATE</div>
            </div>
        `;
    }
}

// ================================
// AI TUTOR MODE SWITCHING
// ================================

function changeTutorMode(modeName, description) {
    const tutorButtons = document.querySelectorAll('.tutor-mode-btn');
    tutorButtons.forEach(b => b.classList.remove('active'));

    event.target.classList.add('active');

    const modeStatusTitle = document.getElementById('mode-status-title');
    const modeStatusDesc = document.getElementById('mode-status-description');
    const adaptiveIndicator = document.getElementById('adaptive-mode-indicator');

    adaptiveIndicator.classList.remove('mode-warning');
    modeStatusTitle.innerHTML = `<i class="fas fa-robot"></i> ${modeName.toUpperCase()} MODE`;
    modeStatusDesc.textContent = description;

    alert(`Switched to ${modeName} Mode. The video content style will now be tailored to: "${description}"`);
}

// ================================
// COURSE LOADING FUNCTIONS
// ================================

function loadSubCourses(courseKey, triggerVRPreview = false) {
    const data = COURSE_DATA[courseKey];
    currentCourseItems = data.items;
    currentBackPage = 'courses';

    document.getElementById('sub-courses-title').textContent = data.title;
    document.getElementById('sub-course-image-src').src = data.image;

    const listElement = document.getElementById('sub-course-list');
    listElement.innerHTML = '';

    data.items.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = item.name;
        li.onclick = () => loadChapter(item, data.title, index, false);
        listElement.appendChild(li);
    });

    if (triggerVRPreview) {
        setTimeout(() => {
            alert("VR Preview: Launching 'Learning Addition = Feeding Bananas to Monkeys' immersive VR module!");
        }, 300);
    }

    navigateTo('sub-courses');
}

function openVrLearning() {
    const data = VR_LESSONS;
    currentCourseItems = data.items;
    currentBackPage = 'home';

    document.getElementById('vr-learning-title').textContent = data.title;
    document.getElementById('vr-learning-image-src').src = data.image;

    const listElement = document.getElementById('vr-learning-list');
    listElement.innerHTML = '';

    data.items.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = item.name;
        li.onclick = () => loadChapter(item, data.title, index, true);
        listElement.appendChild(li);
    });

    navigateTo('vr-learning');
}

function loadChapter(item, courseTitle, itemIndex, isVR = false) {
    const videoId = item.videoId;
    let videoUrl = "";
    let isPlayable = false;
    const playableIds = ['gHnWkmW6qRI', 'pIuUZiOEo7k', 'IiYRcwC30Ag', 'ALpdRSagh-8', 'y2E74W3w1wQ', 'iP0s2vU8_yI'];

    if (playableIds.includes(videoId)) {
        videoUrl = getCleanEmbedUrl(videoId);
        isPlayable = true;
    } else if (videoId === 'placeholder') {
        alert(`Content Alert: The lesson for "${item.name}" is coming soon! Only demo videos are available.`);
        return;
    }

    if (isPlayable) {
        const lessonVideo = document.getElementById('lesson-video');
        const chapterTitle = document.getElementById('chapter-title');
        const motherAIResponse = document.getElementById('mother-ai-response');
        const chapterBackButton = document.getElementById('chapter-back-button');
        const dynamicChapterList = document.getElementById('dynamic-chapter-list');
        const tutorSwarmContainer = document.querySelector('.tutor-swarm');

        lessonVideo.src = videoUrl;
        chapterTitle.textContent = item.name;
        motherAIResponse.innerHTML = `<i class="fas fa-robot"></i> <strong>MotherAI Response:</strong> Starting requested ${isVR ? 'VR Module' : 'video'} for <strong>${item.name}</strong>. Enjoy the lesson!`;

        // Dynamic Back Button
        if (isVR) {
            chapterBackButton.onclick = () => navigateTo('vr-learning');
            chapterBackButton.innerHTML = '<i class="fas fa-arrow-left"></i> BACK TO VR MODULES';
        } else {
            chapterBackButton.onclick = () => navigateTo('sub-courses');
            chapterBackButton.innerHTML = '<i class="fas fa-arrow-left"></i> BACK TO CURRICULUM';
        }

        // Show/Hide Tutor Swarm
        tutorSwarmContainer.style.display = isVR ? 'none' : 'block';

        // Dynamic Chapter List
        dynamicChapterList.innerHTML = '';
        currentCourseItems.forEach((courseItem, index) => {
            const chapterButton = document.createElement('button');
            chapterButton.textContent = courseItem.name;
            chapterButton.classList.add('chapter-button');
            if (index === itemIndex) {
                chapterButton.classList.add('active');
            }
            chapterButton.onclick = () => loadChapter(courseItem, courseTitle, index, isVR);
            dynamicChapterList.appendChild(chapterButton);
        });

        navigateTo('chapter');
    }

    document.getElementById('chapter-breadcrumb').textContent = courseTitle.split(' - ')[0];
}

// ================================
// PAUSE & ASK FUNCTIONALITY
// ================================

function handlePauseAndAsk() {
    const doubtInput = document.getElementById('doubt-input');
    const responseDiv = document.getElementById('mother-ai-response');
    const doubt = doubtInput.value.trim();
    const adaptiveIndicator = document.getElementById('adaptive-mode-indicator');
    const modeStatusTitle = document.getElementById('mode-status-title');
    const modeStatusDesc = document.getElementById('mode-status-description');

    if (doubt.length < 5) {
        responseDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Please type a longer doubt (minimum 5 characters).';
        responseDiv.style.color = '#ff4444';

        adaptiveIndicator.classList.add('mode-warning');
        modeStatusTitle.innerHTML = '<i class="fas fa-exclamation-triangle"></i> AI DETECTING FRUSTRATION';
        modeStatusDesc.textContent = 'Mode auto-suggesting Storyteller for emotional support.';
        return;
    }

    adaptiveIndicator.classList.remove('mode-warning');
    modeStatusTitle.innerHTML = '<i class="fas fa-robot"></i> MENTORAI MODE';
    modeStatusDesc.textContent = 'Technical doubt being processed...';

    responseDiv.style.color = '#00ff88';
    responseDiv.innerHTML = `<i class="fas fa-robot"></i> <strong>MentorAI Answer (Immediate Doubt Solver):</strong> The concept of "${doubt}" requires visualization. I've sent a step-by-step text answer to your chat window, and I strongly recommend checking the <strong>VR Simulation</strong> tab for a visual explanation!`;
    doubtInput.value = '';

    // Auto-add to chat
    addAIChatMessage(`Regarding your doubt: "${doubt}" - Check the VR tab for interactive visualization!`);
}

// ================================
// CHAT FUNCTIONALITY
// ================================

function toggleChatModal() {
    if (chatModal.style.display === 'flex') {
        chatModal.style.display = 'none';
    } else {
        chatModal.style.display = 'flex';
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }
}

function sendChatMessage() {
    const message = chatInput.value.trim();

    if (message === '') return;

    // Display User Message
    const userMsg = document.createElement('div');
    userMsg.classList.add('chat-message', 'user-message');
    userMsg.textContent = message;
    chatWindow.appendChild(userMsg);

    chatInput.value = '';
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // AI Reply
    setTimeout(() => {
        const lowerCaseMsg = message.toLowerCase();
        let replyText;

        if (lowerCaseMsg.includes('stressed') || lowerCaseMsg.includes('anxiety') || lowerCaseMsg.includes('tired') || lowerCaseMsg.includes('exam fear')) {
            replyText = '💖 MotherAI Check-in: I sense you might be feeling overwhelmed. Your well-being is the priority! Take a deep breath! MotherAI suggests a 5-minute Mindfulness Nudge now. Remember, it\'s okay to slow down.';
        } else if (lowerCaseMsg.includes('bored') || lowerCaseMsg.includes('boring') || lowerCaseMsg.includes('distraction')) {
            replyText = '😴 MotherAI Nudge: Boredom means your learning style needs a switch! I am automatically adapting the next concept to Story Mode or Visualization Mode. Try the VR section for an exciting adventure!';
        } else if (lowerCaseMsg.includes('what is') || lowerCaseMsg.includes('how to') || lowerCaseMsg.includes('formula') || lowerCaseMsg.includes('calculus') || lowerCaseMsg.includes('chemistry')) {
            replyText = '🧠 MentorAI Answer: That\'s a core academic concept! Check the dedicated VR Story-Based Learning section to see it as a real-world simulation, which will help you remember the concept forever!';
        } else if (lowerCaseMsg.includes('why should i learn this') || lowerCaseMsg.includes('career') || lowerCaseMsg.includes('future job')) {
            replyText = '🎯 MentorAI Career Bridge: This concept directly relates to Aerospace Engineering and Data Science careers! Visit your Dashboard to see the full career pipeline aligned with your current progress and mastery.';
        } else {
            replyText = 'Hello! I\'m here to help you stay motivated and clear your doubts. What\'s on your mind?';
        }

        addAIChatMessage(replyText);
    }, 1000);
}

function addAIChatMessage(message) {
    const aiReply = document.createElement('div');
    aiReply.classList.add('chat-message', 'ai-message');
    aiReply.textContent = message;
    chatWindow.appendChild(aiReply);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// ================================
// PROGRESS SIMULATION
// ================================

function simulateSessionComplete() {
    const progressValue = document.getElementById('science-mastery-value');
    
    if (!progressValue) return;

    let currentMastery = parseInt(progressValue.textContent.replace('%', ''));
    const increase = Math.floor(Math.random() * 3) + 2;
    let newMastery = Math.min(100, currentMastery + increase);

    progressValue.textContent = newMastery + '%';

    const summaryText = document.getElementById('summary-text');
    if (newMastery >= 90) {
        summaryText.innerHTML = `Great work! Your <strong>Science Mastery is now ${newMastery}%</strong>. Mother AI suggests moving on to the <strong>Advanced VR Modules</strong> to reinforce your skills.`;
    } else {
        summaryText.innerHTML = `Excellent progress! Your <strong>Science Mastery is now ${newMastery}%</strong>. Mother AI still recommends revisiting <strong>Newton's Laws</strong> to achieve full mastery before advancing.`;
    }

    alert(`Progress Update: Science Mastery increased to ${newMastery}%!`);
}

// ================================
// VR CONTENT GENERATION
// ================================

function simulateVRContentGeneration() {
    const responseDiv = document.getElementById('mother-ai-response');

    responseDiv.innerHTML = `<i class="fas fa-microchip"></i> MotherAI → Analyzing current lesson... <br> Generating VR Scene... (5s Demo)`;
    responseDiv.style.color = '#ffc107';

    setTimeout(() => {
        responseDiv.style.color = '#00ff88';
        responseDiv.innerHTML = `<i class="fas fa-vr-cardboard"></i> <strong>VR Scene Ready!</strong> Step into the <strong>VR Cricket Stadium to hit a ball and analyze the parabola</strong> in 5 seconds.`;
    }, 5000);
}

// ================================
// FUTURE SELF SIMULATION
// ================================

function simulateFutureSelf() {
    const message = "Welcome to 2035! MotherAI analyzed your strengths in Math/Science. You are now placed in the ISRO control room solving an orbit problem. (Future Aerospace Engineer)";
    alert(`Career Time Machine Launching...\n\n${message}`);
    navigateTo('mother-ai-dashboard');
}

// ================================
// AI MODES PREVIEW
// ================================

function showModePreview(modeName, description, source) {
    const previewTitle = document.getElementById('mode-preview-title');
    const previewDesc = document.getElementById('mode-preview-desc');

    previewTitle.innerHTML = `<i class="fas fa-check-circle"></i> MODE PREVIEW: ${modeName.toUpperCase()}`;
    previewDesc.innerHTML = `${description}<br><br>Source Concept: <strong>${source}</strong>`;
}

// ================================
// EVENT LISTENERS & INITIALIZATION
// ================================

document.addEventListener('DOMContentLoaded', () => {
    // Ensure all pages are hidden first
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });
    
    // Start on login page
    const loginPage = document.getElementById('login-page');
    loginPage.classList.add('active');
    loginPage.style.display = 'flex';

    // Chat input Enter key handler
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }

    // Initialize hero stats on home page
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        stat.textContent = '0';
    });
});

// ================================
// EXPOSE FUNCTIONS GLOBALLY
// ================================

window.navigateTo = navigateTo;
window.handleLogin = handleLogin;
window.toggleParentView = toggleParentView;
window.changeTutorMode = changeTutorMode;
window.loadSubCourses = loadSubCourses;
window.openVrLearning = openVrLearning;
window.loadChapter = loadChapter;
window.handlePauseAndAsk = handlePauseAndAsk;
window.toggleChatModal = toggleChatModal;
window.sendChatMessage = sendChatMessage;
window.simulateSessionComplete = simulateSessionComplete;
window.simulateVRContentGeneration = simulateVRContentGeneration;
window.simulateFutureSelf = simulateFutureSelf;
window.showModePreview = showModePreview;