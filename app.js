let state = {
    questions: [],
    terms: [],
    userProgress: {
        totalPracticed: 0,
        correctCount: 0,
        accuracy: 0,
        lastPracticeDate: null,
        dailyStreak: 0,
        todayPracticed: 0
    },
    currentCategory: 'practice',
    currentTermMode: 'list',
    currentQuestionIndex: 0,
    currentTermIndex: 0,
    selectedAnswers: [],
    isAnswered: false,
    isPlaying: false,
    playbackRate: 1,
    loopMode: 'all',
    flashcardFlipped: false
};

function init() {
    loadFromStorage();
    updateHomeStats();
}

function loadFromStorage() {
    const savedQuestions = localStorage.getItem('mtc_questions');
    const savedTerms = localStorage.getItem('mtc_terms');
    const savedProgress = localStorage.getItem('mtc_progress');
    
    if (savedQuestions) {
        state.questions = JSON.parse(savedQuestions);
    } else {
        state.questions = [...initialQuestions];
        saveQuestions();
    }
    
    if (savedTerms) {
        state.terms = JSON.parse(savedTerms);
    } else {
        state.terms = [...initialTerms];
        saveTerms();
    }
    
    if (savedProgress) {
        state.userProgress = JSON.parse(savedProgress);
        checkDailyStreak();
    } else {
        checkDailyStreak();
        saveProgress();
    }
}

function saveQuestions() {
    localStorage.setItem('mtc_questions', JSON.stringify(state.questions));
}

function saveTerms() {
    localStorage.setItem('mtc_terms', JSON.stringify(state.terms));
}

function saveProgress() {
    localStorage.setItem('mtc_progress', JSON.stringify(state.userProgress));
}

function checkDailyStreak() {
    const today = new Date().toDateString();
    const lastDate = state.userProgress.lastPracticeDate;
    
    if (lastDate) {
        const last = new Date(lastDate);
        const diffDays = Math.floor((new Date(today) - last) / (1000 * 60 * 60 * 24));
        
        if (diffDays > 1) {
            state.userProgress.dailyStreak = 0;
        }
    }
    
    if (lastDate !== today) {
        state.userProgress.todayPracticed = 0;
    }
}

function updateHomeStats() {
    const accuracy = state.userProgress.totalPracticed > 0 
        ? Math.round((state.userProgress.correctCount / state.userProgress.totalPracticed) * 100) 
        : 0;
    
    const accuracyText = document.getElementById('accuracy-text');
    const todayCount = document.getElementById('today-count');
    const streakCount = document.getElementById('streak-count');
    const accuracyRing = document.getElementById('accuracy-ring');
    
    if (accuracyText) accuracyText.textContent = accuracy + '%';
    if (todayCount) todayCount.textContent = state.userProgress.todayPracticed;
    if (streakCount) streakCount.textContent = state.userProgress.dailyStreak;
    
    if (accuracyRing) {
        const offset = 213.6 - (213.6 * accuracy / 100);
        accuracyRing.style.strokeDashoffset = offset;
    }
}

function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => {
        n.classList.remove('active');
        n.classList.add('text-gray-400');
    });
    
    const targetPage = document.getElementById(page + '-page');
    if (targetPage) targetPage.classList.add('active');
    
    const navItem = document.querySelector('.nav-item[data-page="' + page + '"]');
    if (navItem) {
        navItem.classList.add('active');
        navItem.classList.remove('text-gray-400');
    }
    
    if (page === 'practice') {
        initPractice();
    } else if (page === 'terms') {
        initTerms();
    }
}

function switchCategory(category) {
    state.currentCategory = category;
    state.currentQuestionIndex = 0;
    state.selectedAnswers = [];
    state.isAnswered = false;
    
    const btnPractice = document.getElementById('btn-practice');
    const btnComprehensive = document.getElementById('btn-comprehensive');
    
    if (btnPractice) {
        btnPractice.className = category === 'practice' 
            ? 'flex-1 py-2 px-4 rounded-full text-sm font-medium bg-blue-600 text-white'
            : 'flex-1 py-2 px-4 rounded-full text-sm font-medium bg-gray-200 text-gray-700';
    }
    
    if (btnComprehensive) {
        btnComprehensive.className = category === 'comprehensive'
            ? 'flex-1 py-2 px-4 rounded-full text-sm font-medium bg-blue-600 text-white'
            : 'flex-1 py-2 px-4 rounded-full text-sm font-medium bg-gray-200 text-gray-700';
    }
    
    initPractice();
}

function initPractice() {
    const filteredQuestions = state.questions.filter(q => q.category === state.currentCategory);
    
    const sortedQuestions = [...filteredQuestions].sort((a, b) => a.masteryLevel - b.masteryLevel);
    
    if (sortedQuestions.length > 0) {
        state.questions = sortedQuestions;
        renderQuestion();
    } else {
        const container = document.getElementById('question-container');
        if (container) {
            container.innerHTML = '<div class="text-center py-12"><p class="text-gray-500">暂无题目</p></div>';
        }
    }
}

function renderQuestion() {
    const question = state.questions[state.currentQuestionIndex];
    state.selectedAnswers = [];
    state.isAnswered = false;
    
    let typeLabel = '';
    switch(question.type) {
        case 'single': typeLabel = '单选题'; break;
        case 'multiple': typeLabel = '多选题'; break;
        case 'judgment': typeLabel = '判断题'; break;
    }
    
    let optionsHtml = question.options.map((option, index) => {
        return '<button onclick="selectAnswer(' + index + ')" ' +
            'class="option-btn w-full text-left p-4 mb-3 border-2 border-gray-200 rounded-xl bg-white hover:border-blue-300 transition-all" ' +
            'data-index="' + index + '">' +
            '<span class="font-medium mr-2">' + String.fromCharCode(65 + index) + '.</span>' +
            option +
            '</button>';
    }).join('');
    
    const container = document.getElementById('question-container');
    if (container) {
        container.innerHTML = '<div class="mb-6">' +
            '<div class="flex items-center justify-between mb-4">' +
            '<span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">' + typeLabel + '</span>' +
            '<span class="text-gray-500 text-sm">' + (state.currentQuestionIndex + 1) + ' / ' + state.questions.length + '</span>' +
            '</div>' +
            '<div class="bg-white rounded-2xl shadow-md p-5 mb-4">' +
            '<p class="text-gray-800 text-lg leading-relaxed">' + question.content + '</p>' +
            '</div>' +
            '<div class="space-y-2">' + optionsHtml + '</div>' +
            '<button id="submit-btn" onclick="submitAnswer()" ' +
            'class="w-full mt-6 py-4 bg-blue-600 text-white rounded-xl font-medium disabled:bg-gray-300 disabled:cursor-not-allowed" ' +
            'disabled>' +
            '提交答案' +
            '</button>' +
            '</div>';
    }
}

function selectAnswer(index) {
    if (state.isAnswered) return;
    
    const question = state.questions[state.currentQuestionIndex];
    const buttons = document.querySelectorAll('.option-btn');
    
    if (question.type === 'multiple') {
        const idx = state.selectedAnswers.indexOf(index);
        if (idx > -1) {
            state.selectedAnswers.splice(idx, 1);
            if (buttons[index]) buttons[index].classList.remove('selected');
        } else {
            state.selectedAnswers.push(index);
            if (buttons[index]) buttons[index].classList.add('selected');
        }
    } else {
        state.selectedAnswers = [index];
        buttons.forEach((btn, i) => {
            btn.classList.remove('selected');
            if (i === index) btn.classList.add('selected');
        });
    }
    
    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) {
        submitBtn.disabled = state.selectedAnswers.length === 0;
    }
}

function submitAnswer() {
    if (state.isAnswered || state.selectedAnswers.length === 0) return;
    
    state.isAnswered = true;
    const question = state.questions[state.currentQuestionIndex];
    
    const isCorrect = checkAnswer(question);
    
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, index) => {
        btn.onclick = null;
        if (Array.isArray(question.answer)) {
            if (question.answer.includes(index)) {
                btn.classList.add('correct');
                btn.classList.remove('selected');
            } else if (state.selectedAnswers.includes(index)) {
                btn.classList.add('wrong');
                btn.classList.remove('selected');
            }
        } else {
            if (index === question.answer) {
                btn.classList.add('correct');
            } else if (state.selectedAnswers.includes(index)) {
                btn.classList.add('wrong');
            }
        }
    });
    
    updateProgress(isCorrect);
    
    const container = document.getElementById('question-container');
    if (container) {
        container.innerHTML += '<div class="bg-' + (isCorrect ? 'green' : 'red') + '-50 rounded-2xl p-5 mt-4">' +
            '<h3 class="font-bold text-' + (isCorrect ? 'green' : 'red') + '-700 mb-2">' +
            (isCorrect ? '回答正确！' : '回答错误') +
            '</h3>' +
            '<p class="text-gray-700">' + question.explanation + '</p>' +
            '</div>' +
            '<button onclick="nextQuestion()" ' +
            'class="w-full mt-4 py-4 bg-blue-600 text-white rounded-xl font-medium">' +
            (state.currentQuestionIndex < state.questions.length - 1 ? '下一题' : '完成练习') +
            '</button>';
    }
}

function checkAnswer(question) {
    if (Array.isArray(question.answer)) {
        if (state.selectedAnswers.length !== question.answer.length) return false;
        return question.answer.every(a => state.selectedAnswers.includes(a));
    }
    return state.selectedAnswers[0] === question.answer;
}

function updateProgress(isCorrect) {
    const today = new Date().toDateString();
    const question = state.questions[state.currentQuestionIndex];
    
    state.userProgress.totalPracticed++;
    state.userProgress.lastPracticeDate = today;
    
    if (state.userProgress.lastPracticeDate !== today) {
        state.userProgress.dailyStreak++;
    }
    
    if (isCorrect) {
        state.userProgress.correctCount++;
        question.masteryLevel = Math.min(question.masteryLevel + 1, 5);
    } else {
        question.masteryLevel = Math.max(question.masteryLevel - 1, 0);
    }
    
    state.userProgress.todayPracticed++;
    state.userProgress.accuracy = state.userProgress.correctCount / state.userProgress.totalPracticed;
    
    saveQuestions();
    saveProgress();
    updateHomeStats();
}

function nextQuestion() {
    if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex++;
        renderQuestion();
    } else {
        navigateTo('home');
    }
}

function initTerms() {
    renderTerms();
}

function switchTermMode(mode) {
    state.currentTermMode = mode;
    state.currentTermIndex = 0;
    state.flashcardFlipped = false;
    
    const btnList = document.getElementById('btn-list');
    const btnFlashcard = document.getElementById('btn-flashcard');
    
    if (btnList) {
        btnList.className = mode === 'list'
            ? 'flex-1 py-2 px-4 rounded-full text-sm font-medium bg-green-600 text-white'
            : 'flex-1 py-2 px-4 rounded-full text-sm font-medium bg-gray-200 text-gray-700';
    }
    
    if (btnFlashcard) {
        btnFlashcard.className = mode === 'flashcard'
            ? 'flex-1 py-2 px-4 rounded-full text-sm font-medium bg-green-600 text-white'
            : 'flex-1 py-2 px-4 rounded-full text-sm font-medium bg-gray-200 text-gray-700';
    }
    
    renderTerms();
}

function renderTerms() {
    const container = document.getElementById('terms-container');
    if (!container) return;
    
    if (state.currentTermMode === 'list') {
        const termsHtml = state.terms.map((term, index) => {
            let stars = '';
            for (let i = 0; i < 5; i++) {
                stars += '<span class="w-2 h-2 rounded-full ' + (i < term.masteryLevel ? 'bg-green-500' : 'bg-gray-200') + '"></span>';
            }
            return '<div class="bg-white rounded-xl shadow-md p-4 mb-3">' +
                '<div class="flex items-center justify-between">' +
                '<div>' +
                '<h3 class="font-bold text-gray-800">' + term.name + '</h3>' +
                '<p class="text-gray-600 text-sm mt-1">' + term.definition + '</p>' +
                '<span class="inline-block mt-2 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">' + term.category + '</span>' +
                '</div>' +
                '<div class="flex items-center space-x-1">' + stars + '</div>' +
                '</div>' +
                '</div>';
        }).join('');
        
        container.innerHTML = termsHtml;
    } else {
        renderFlashcard();
    }
}

function renderFlashcard() {
    const term = state.terms[state.currentTermIndex];
    const container = document.getElementById('terms-container');
    if (!container) return;
    
    container.innerHTML = '<div class="text-center mb-4">' +
        '<span class="text-gray-500 text-sm">' + (state.currentTermIndex + 1) + ' / ' + state.terms.length + '</span>' +
        '</div>' +
        '<div class="flip-card ' + (state.flashcardFlipped ? 'flipped' : '') + '" style="perspective: 1000px; height: 300px;">' +
        '<div class="flip-card-inner relative w-full h-full transition-transform duration-600" style="transform-style: preserve-3d; ' + (state.flashcardFlipped ? 'transform: rotateY(180deg);' : '') + '">' +
        '<div class="flip-card-front absolute w-full h-full backface-hidden bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl flex items-center justify-center p-8" style="backface-visibility: hidden;">' +
        '<div class="text-white text-center">' +
        '<p class="text-sm mb-2 opacity-75">点击查看释义</p>' +
        '<h2 class="text-2xl font-bold">' + term.name + '</h2>' +
        '</div>' +
        '</div>' +
        '<div class="flip-card-back absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-xl flex items-center justify-center p-8" style="backface-visibility: hidden; transform: rotateY(180deg);">' +
        '<div class="text-center">' +
        '<h3 class="text-xl font-bold text-gray-800 mb-4">' + term.name + '</h3>' +
        '<p class="text-gray-600">' + term.definition + '</p>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="flex justify-center space-x-4 mt-6">' +
        '<button onclick="markTerm(false)" class="px-8 py-3 bg-red-100 text-red-700 rounded-xl font-medium">不记得</button>' +
        '<button onclick="markTerm(true)" class="px-8 py-3 bg-green-100 text-green-700 rounded-xl font-medium">记住了</button>' +
        '</div>';
    
    const flipCard = container.querySelector('.flip-card');
    if (flipCard) {
        flipCard.onclick = function() {
            state.flashcardFlipped = !state.flashcardFlipped;
            renderFlashcard();
        };
    }
}

function markTerm(remembered) {
    const term = state.terms[state.currentTermIndex];
    if (remembered) {
        term.masteryLevel = Math.min(term.masteryLevel + 1, 5);
    } else {
        term.masteryLevel = Math.max(term.masteryLevel - 1, 0);
    }
    saveTerms();
    
    if (state.currentTermIndex < state.terms.length - 1) {
        state.currentTermIndex++;
        state.flashcardFlipped = false;
        renderFlashcard();
    } else {
        switchTermMode('list');
    }
}

let playbackInterval = null;

function togglePlayback() {
    if (state.isPlaying) {
        stopPlayback();
    } else {
        startPlayback();
    }
}

function startPlayback() {
    state.isPlaying = true;
    updatePlaybackUI();
    speakCurrentTerm();
}

function stopPlayback() {
    state.isPlaying = false;
    window.speechSynthesis.cancel();
    if (playbackInterval) {
        clearInterval(playbackInterval);
        playbackInterval = null;
    }
    updatePlaybackUI();
}

function speakCurrentTerm() {
    const term = state.terms[state.currentTermIndex];
    const text = term.name + '。' + term.definition;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = state.playbackRate;
    
    utterance.onend = function() {
        if (state.isPlaying) {
            if (state.loopMode === 'one') {
                speakCurrentTerm();
            } else {
                nextTerm();
                if (state.isPlaying) {
                    setTimeout(function() { speakCurrentTerm(); }, 500);
                }
            }
        }
    };
    
    window.speechSynthesis.speak(utterance);
}

function updatePlaybackUI() {
    const playIcon = document.getElementById('play-icon');
    const pauseIcon = document.getElementById('pause-icon');
    const disc = document.getElementById('disc');
    
    if (playIcon) {
        playIcon.classList.toggle('hidden', state.isPlaying);
    }
    if (pauseIcon) {
        pauseIcon.classList.toggle('hidden', !state.isPlaying);
    }
    if (disc) {
        if (state.isPlaying) {
            disc.classList.add('disc-rotating');
        } else {
            disc.classList.remove('disc-rotating');
        }
    }
    
    updateCurrentTermDisplay();
}

function updateCurrentTermDisplay() {
    const term = state.terms[state.currentTermIndex];
    const currentTermName = document.getElementById('current-term-name');
    const currentTermDef = document.getElementById('current-term-def');
    const termProgress = document.getElementById('term-progress');
    
    if (currentTermName) currentTermName.textContent = term.name;
    if (currentTermDef) currentTermDef.textContent = term.definition;
    if (termProgress) termProgress.textContent = (state.currentTermIndex + 1) + ' / ' + state.terms.length;
}

function prevTerm() {
    state.currentTermIndex = (state.currentTermIndex - 1 + state.terms.length) % state.terms.length;
    if (state.isPlaying) {
        window.speechSynthesis.cancel();
        speakCurrentTerm();
    }
    updateCurrentTermDisplay();
}

function nextTerm() {
    state.currentTermIndex = (state.currentTermIndex + 1) % state.terms.length;
    if (state.isPlaying) {
        window.speechSynthesis.cancel();
        speakCurrentTerm();
    }
    updateCurrentTermDisplay();
}

function updateSpeed(value) {
    state.playbackRate = parseFloat(value);
    const speedDisplay = document.getElementById('speed-display');
    if (speedDisplay) speedDisplay.textContent = value + 'x';
}

function setLoopMode(mode) {
    state.loopMode = mode;
    const loopAll = document.getElementById('loop-all');
    const loopOne = document.getElementById('loop-one');
    
    if (loopAll) {
        loopAll.className = mode === 'all'
            ? 'px-3 py-1 rounded-full text-xs font-medium bg-yellow-500 text-white'
            : 'px-3 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700';
    }
    
    if (loopOne) {
        loopOne.className = mode === 'one'
            ? 'px-3 py-1 rounded-full text-xs font-medium bg-yellow-500 text-white'
            : 'px-3 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700';
    }
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('./sw.js').then(function(registration) {
      console.log('ServiceWorker registration successful');
    }).catch(function(err) {
      console.log('ServiceWorker registration failed: ', err);
    });
  });
}

init();
