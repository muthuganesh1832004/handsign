// ============================================================
// KaRSign — Tamil Sign Language Learning Platform
// Application Logic
// ============================================================

(function () {
  'use strict';

  // ==================== STATE ====================
  const STORAGE_KEY = 'karsign_users';
  const SESSION_KEY = 'karsign_session';

  let state = {
    currentUser: null,
    currentView: 'auth',
    currentLesson: null,
    currentSignIndex: 0,
    currentMode: 'animation', // animation | text | talk
    quizState: null,
    todayLessons: 0
  };

  // ==================== UTILITY ====================
  function $(id) { return document.getElementById(id); }
  function qs(sel, parent) { return (parent || document).querySelector(sel); }
  function qsa(sel, parent) { return (parent || document).querySelectorAll(sel); }

  function showToast(msg) {
    const toast = $('notification-toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function hashPassword(pw) {
    // Simple hash for demo (in production, use bcrypt on server)
    let hash = 0;
    for (let i = 0; i < pw.length; i++) {
      const chr = pw.charCodeAt(i);
      hash = ((hash << 5) - hash) + chr;
      hash |= 0;
    }
    return 'h_' + Math.abs(hash).toString(36);
  }

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  function formatDate(iso) {
    const d = new Date(iso);
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    return `${months[d.getMonth()]} ${d.getFullYear()}`;
  }

  // ==================== STORAGE ====================
  function getUsers() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }

  function saveUsers(users) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }

  function getSession() {
    return localStorage.getItem(SESSION_KEY);
  }

  function setSession(username) {
    localStorage.setItem(SESSION_KEY, username);
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function getCurrentUser() {
    const username = getSession();
    if (!username) return null;
    const users = getUsers();
    return users[username] || null;
  }

  function updateUser(data) {
    const username = getSession();
    if (!username) return;
    const users = getUsers();
    users[username] = { ...users[username], ...data };
    saveUsers(users);
    state.currentUser = users[username];
  }

  // ==================== AUTH ====================
  let isRegistering = false;

  function initAuth() {
    const form = $('auth-form');
    const toggleBtn = $('toggle-auth-btn');
    const togglePwBtn = $('toggle-password-btn');

    form.addEventListener('submit', handleAuthSubmit);
    toggleBtn.addEventListener('click', toggleAuthMode);
    togglePwBtn.addEventListener('click', () => {
      const pwInput = $('auth-password');
      pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
      togglePwBtn.textContent = pwInput.type === 'password' ? '👁️' : '🙈';
    });
  }

  function toggleAuthMode() {
    isRegistering = !isRegistering;
    $('auth-title').textContent = isRegistering ? 'Create Account' : 'Welcome Back';
    $('auth-subtitle').textContent = isRegistering ? 'Start your sign language journey' : 'Sign in to continue learning';
    $('auth-submit-btn').textContent = isRegistering ? 'Create Account' : 'Sign In';
    $('toggle-auth-btn').textContent = isRegistering ? 'Sign In' : 'Sign Up';
    $('auth-toggle-text').textContent = isRegistering ? 'Already have an account?' : "Don't have an account?";
    $('confirm-password-group').style.display = isRegistering ? 'block' : 'none';
    hideAuthError();
  }

  function showAuthError(msg) {
    const el = $('auth-error');
    el.textContent = msg;
    el.classList.add('show');
    el.style.display = 'block';
  }

  function hideAuthError() {
    const el = $('auth-error');
    el.classList.remove('show');
    el.style.display = 'none';
  }

  function handleAuthSubmit(e) {
    e.preventDefault();
    hideAuthError();

    const username = $('auth-username').value.trim().toLowerCase();
    const password = $('auth-password').value;
    const confirmPassword = $('auth-confirm-password').value;

    if (!username || !password) {
      showAuthError('Please enter username and password.');
      return;
    }

    if (username.length < 3) {
      showAuthError('Username must be at least 3 characters.');
      return;
    }

    const users = getUsers();
    const pwHash = hashPassword(password);

    if (isRegistering) {
      if (users[username]) {
        showAuthError('Username already taken. Try another.');
        return;
      }
      if (password.length < 4) {
        showAuthError('Password must be at least 4 characters.');
        return;
      }
      if (password !== confirmPassword) {
        showAuthError('Passwords do not match.');
        return;
      }

      // Create new user
      users[username] = {
        username,
        passwordHash: pwHash,
        xp: 0,
        streak: 0,
        lastActive: new Date().toISOString().split('T')[0],
        completedLessons: [],
        totalCorrect: 0,
        totalQuestions: 0,
        hasPerfectQuiz: false,
        joinDate: new Date().toISOString()
      };
      saveUsers(users);
      setSession(username);
      state.currentUser = users[username];
      showToast('🎉 Account created! Welcome to KaRSign!');
      showView('home');
    } else {
      if (!users[username]) {
        showAuthError('User not found. Please sign up first.');
        return;
      }
      if (users[username].passwordHash !== pwHash) {
        showAuthError('Incorrect password. Try again.');
        return;
      }

      // Login
      setSession(username);
      state.currentUser = users[username];
      updateStreak();
      showToast('👋 Welcome back, ' + username + '!');
      showView('home');
    }

    // Clear form
    $('auth-form').reset();
  }

  // ==================== STREAK ====================
  function updateStreak() {
    const user = getCurrentUser();
    if (!user) return;

    const today = new Date().toISOString().split('T')[0];
    const lastActive = user.lastActive;

    if (lastActive === today) return; // Already active today

    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (lastActive === yesterday) {
      updateUser({ streak: (user.streak || 0) + 1, lastActive: today });
    } else if (lastActive !== today) {
      updateUser({ streak: 1, lastActive: today });
    }
  }

  // ==================== NAVIGATION ====================
  function showView(viewName) {
    state.currentView = viewName;

    // Hide all views
    qsa('.view').forEach(v => v.classList.remove('active'));

    // Show target view
    const target = $(viewName + '-view');
    if (target) target.classList.add('active');

    // Render content
    switch (viewName) {
      case 'home': renderHome(); break;
      case 'lesson': renderLesson(); break;
      case 'quiz': renderQuiz(); break;
      case 'profile': renderProfile(); break;
      case 'result': break; // Already set up before calling
    }
  }

  // ==================== HOME ====================
  function renderHome() {
    const user = getCurrentUser();
    if (!user) { showView('auth'); return; }

    // Update nav
    $('nav-streak-val').textContent = user.streak || 0;
    $('nav-xp-val').textContent = user.xp || 0;
    $('nav-avatar-letter').textContent = user.username[0].toUpperCase();

    // Greeting
    $('greeting-text').textContent = `${getGreeting()}, ${user.username}! 🤟`;

    // Daily goal
    const todayDone = state.todayLessons || 0;
    const dailyGoal = 3;
    $('daily-goal-count').textContent = `${Math.min(todayDone, dailyGoal)} / ${dailyGoal} lessons`;
    $('daily-progress-fill').style.width = `${Math.min(100, (todayDone / dailyGoal) * 100)}%`;

    // Render units
    const container = $('units-container');
    container.innerHTML = '';

    UNITS.forEach(unit => {
      const unitEl = document.createElement('div');
      unitEl.className = 'unit-card';
      unitEl.innerHTML = `
        <div class="unit-card-header" style="--unit-color: ${unit.color}">
          <div class="unit-icon" style="background: ${unit.color}15">${unit.icon}</div>
          <div class="unit-info">
            <div class="unit-title">${unit.title}</div>
            <div class="unit-tamil-title">${unit.tamilTitle}</div>
          </div>
        </div>
        <div class="unit-lessons">
          ${unit.lessons.map((lesson, idx) => renderLessonItem(unit, lesson, idx)).join('')}
        </div>
      `;
      // Set the left border accent
      unitEl.querySelector('.unit-card-header').style.setProperty('--unit-color', unit.color);
      const headerBefore = unitEl.querySelector('.unit-card-header');
      headerBefore.style.borderLeft = `5px solid ${unit.color}`;

      container.appendChild(unitEl);
    });

    // Attach lesson click handlers
    qsa('.lesson-item:not(.locked)').forEach(el => {
      el.addEventListener('click', () => {
        const lessonId = el.dataset.lessonId;
        startLesson(lessonId);
      });
    });
  }

  function renderLessonItem(unit, lesson, idx) {
    const user = getCurrentUser();
    const completed = (user.completedLessons || []).includes(lesson.id);

    // Determine if locked
    let locked = false;
    if (idx > 0) {
      const prevLesson = unit.lessons[idx - 1];
      if (!(user.completedLessons || []).includes(prevLesson.id)) {
        locked = true;
      }
    }

    const statusClass = completed ? 'completed' : (locked ? 'locked' : 'current');
    const statusIcon = completed ? '✓' : (locked ? '🔒' : (lesson.type === 'quiz' ? '📝' : '▶'));

    return `
      <div class="lesson-item ${locked ? 'locked' : ''}" data-lesson-id="${lesson.id}" role="button" tabindex="${locked ? -1 : 0}">
        <div class="lesson-status ${statusClass}">${statusIcon}</div>
        <div class="lesson-info">
          <div class="lesson-item-title">${lesson.title}</div>
          <div class="lesson-item-subtitle">${lesson.tamilTitle}</div>
        </div>
        <span class="lesson-xp">+${lesson.xpReward} XP</span>
      </div>
    `;
  }

  // ==================== LESSON ====================
  function startLesson(lessonId) {
    // Find the lesson
    let foundLesson = null;
    UNITS.forEach(unit => {
      unit.lessons.forEach(lesson => {
        if (lesson.id === lessonId) foundLesson = lesson;
      });
    });

    if (!foundLesson) return;

    if (foundLesson.type === 'quiz') {
      startQuiz(foundLesson);
      return;
    }

    state.currentLesson = foundLesson;
    state.currentSignIndex = 0;
    state.currentMode = 'animation';

    showView('lesson');
  }

  function renderLesson() {
    const lesson = state.currentLesson;
    if (!lesson || !lesson.signs) return;

    const sign = lesson.signs[state.currentSignIndex];
    const total = lesson.signs.length;
    const progress = ((state.currentSignIndex + 1) / total) * 100;

    // Header
    $('lesson-progress-fill').style.width = progress + '%';
    $('lesson-counter').textContent = `${state.currentSignIndex + 1}/${total}`;

    // Title
    $('lesson-title').textContent = lesson.title;

    // Sign content
    renderSign(sign);

    // Mode
    setMode(state.currentMode);

    // Navigation buttons
    $('prev-sign-btn').disabled = state.currentSignIndex === 0;
    const nextBtn = $('next-sign-btn');
    if (state.currentSignIndex === total - 1) {
      nextBtn.textContent = 'Complete Lesson ✓';
      nextBtn.classList.remove('btn-primary');
      nextBtn.classList.add('btn-primary');
    } else {
      nextBtn.textContent = 'Continue →';
    }
  }

  function renderSign(sign) {
    // Emoji and animation
    const emojiEl = $('sign-emoji-display');
    emojiEl.textContent = sign.emoji;
    playSignAnimation(sign);

    // Info
    $('sign-tamil-text').textContent = sign.tamil;
    $('sign-english-text').textContent = `${sign.word} — ${sign.meaning}`;

    // Text mode
    $('sign-instructions').textContent = sign.instructions;
    const stepsList = $('sign-steps-list');
    stepsList.innerHTML = sign.steps.map((step, i) => `
      <div class="step-item">
        <span class="step-number">${i + 1}</span>
        <span class="step-text">${step}</span>
      </div>
    `).join('');

    // Talk mode
    $('sign-talk-text').textContent = sign.audioText;
  }

  function playSignAnimation(sign) {
    const emojiEl = $('sign-emoji-display');
    // Remove existing animation classes
    emojiEl.className = 'sign-emoji';

    // Map sign types to animations
    const animMap = {
      'namaste': 'anim-active',
      'welcome': 'anim-push',
      'wave': 'anim-wave',
      'thankyou': 'anim-push',
      'please': 'anim-active',
      'sorry': 'anim-active',
      'point-up': 'anim-point',
      'palm-push': 'anim-push',
      'pinky-up': 'anim-point',
      'pinky-push': 'anim-push',
      'thumbs-up': 'anim-point',
      'thumb-push': 'anim-push',
      'peace': 'anim-point',
      'peace-push': 'anim-push',
      'one': 'anim-point',
      'two': 'anim-point',
      'three': 'anim-point',
      'four': 'anim-point',
      'five': 'anim-push',
      'mother': 'anim-active',
      'father': 'anim-tap',
      'sister': 'anim-active',
      'brother': 'anim-tap',
      'yes': 'anim-nod',
      'no': 'anim-shake',
      'me': 'anim-point',
      'you': 'anim-point'
    };

    const animClass = animMap[sign.animationType] || 'anim-active';

    // Trigger animation after brief delay
    requestAnimationFrame(() => {
      emojiEl.classList.add(animClass);
    });
  }

  function setMode(mode) {
    state.currentMode = mode;

    // Toggle buttons
    qsa('.mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    // Toggle areas
    $('sign-animation-area').style.display = 'block'; // Always show emoji
    $('sign-text-area').style.display = (mode === 'text' || mode === 'animation') ? (mode === 'text' ? 'block' : 'none') : 'none';
    $('sign-talk-area').style.display = mode === 'talk' ? 'block' : 'none';

    // In animation mode, show just the animation
    // In text mode, show text instructions
    // In talk mode, show listen button
    if (mode === 'animation') {
      $('sign-text-area').style.display = 'none';
      $('sign-talk-area').style.display = 'none';
    } else if (mode === 'text') {
      $('sign-text-area').style.display = 'block';
      $('sign-talk-area').style.display = 'none';
    } else if (mode === 'talk') {
      $('sign-text-area').style.display = 'none';
      $('sign-talk-area').style.display = 'block';
    }
  }

  function speakText(text) {
    if (!('speechSynthesis' in window)) {
      showToast('Speech not supported in this browser');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);

    // Try to find Tamil voice
    const voices = window.speechSynthesis.getVoices();
    const tamilVoice = voices.find(v => v.lang.startsWith('ta'));
    if (tamilVoice) {
      utterance.voice = tamilVoice;
      utterance.lang = 'ta-IN';
    } else {
      utterance.lang = 'en-IN';
    }

    utterance.rate = 0.85;
    utterance.pitch = 1;

    const listenBtn = $('listen-btn');
    listenBtn.classList.add('speaking');
    utterance.onend = () => listenBtn.classList.remove('speaking');
    utterance.onerror = () => listenBtn.classList.remove('speaking');

    window.speechSynthesis.speak(utterance);
  }

  function completeLesson(lesson) {
    const user = getCurrentUser();
    if (!user) return;

    const completedLessons = user.completedLessons || [];
    if (!completedLessons.includes(lesson.id)) {
      completedLessons.push(lesson.id);
    }

    const newXp = (user.xp || 0) + lesson.xpReward;
    state.todayLessons = (state.todayLessons || 0) + 1;

    updateUser({
      completedLessons,
      xp: newXp,
      lastActive: new Date().toISOString().split('T')[0]
    });

    updateStreak();

    // Check achievements
    const newAchievements = checkNewAchievements();

    // Show result
    showResult({
      xp: lesson.xpReward,
      accuracy: 100,
      streak: getCurrentUser().streak || 1,
      message: 'Lesson Complete!',
      newAchievements
    });
  }

  // ==================== QUIZ ====================
  function startQuiz(lesson) {
    const signs = getQuizPoolSigns(lesson.quizPool || []);
    if (signs.length === 0) return;

    // Generate quiz questions
    const questions = generateQuizQuestions(signs, 5);

    state.quizState = {
      lesson,
      questions,
      currentIndex: 0,
      hearts: 3,
      correctCount: 0,
      answered: false
    };

    showView('quiz');
  }

  function generateQuizQuestions(signs, count) {
    const questions = [];
    const shuffled = [...signs].sort(() => Math.random() - 0.5);
    const allSigns = getAllSigns();

    for (let i = 0; i < Math.min(count, shuffled.length); i++) {
      const correctSign = shuffled[i];
      const questionTypes = ['identify-meaning', 'identify-sign', 'match-tamil'];
      const type = questionTypes[Math.floor(Math.random() * questionTypes.length)];

      // Get 3 wrong options
      const wrongSigns = allSigns
        .filter(s => s.id !== correctSign.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

      let question, options, correctAnswer, displayEmoji;

      switch (type) {
        case 'identify-meaning':
          question = `What does this sign mean?`;
          displayEmoji = correctSign.emoji;
          correctAnswer = correctSign.meaning;
          options = [correctSign, ...wrongSigns]
            .sort(() => Math.random() - 0.5)
            .map(s => ({ text: s.meaning, correct: s.id === correctSign.id }));
          break;

        case 'identify-sign':
          question = `Which sign means "${correctSign.meaning}"?`;
          displayEmoji = '❓';
          correctAnswer = correctSign.tamil;
          options = [correctSign, ...wrongSigns]
            .sort(() => Math.random() - 0.5)
            .map(s => ({ text: `${s.emoji} ${s.tamil}`, correct: s.id === correctSign.id }));
          break;

        case 'match-tamil':
          question = `Match the Tamil word: ${correctSign.tamil}`;
          displayEmoji = correctSign.emoji;
          correctAnswer = correctSign.word;
          options = [correctSign, ...wrongSigns]
            .sort(() => Math.random() - 0.5)
            .map(s => ({ text: s.word, correct: s.id === correctSign.id }));
          break;
      }

      questions.push({ question, options, displayEmoji, correctSign, type });
    }

    return questions;
  }

  function renderQuiz() {
    const qs = state.quizState;
    if (!qs) return;

    const q = qs.questions[qs.currentIndex];
    const total = qs.questions.length;
    const progress = ((qs.currentIndex) / total) * 100;

    // Progress
    $('quiz-progress-fill').style.width = progress + '%';

    // Hearts
    const heartsContainer = $('quiz-hearts');
    heartsContainer.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart' + (i >= qs.hearts ? ' lost' : '');
      heart.textContent = '❤️';
      heartsContainer.appendChild(heart);
    }

    // Question
    $('quiz-question').textContent = q.question;

    // Sign display
    const signDisplay = $('quiz-sign-display');
    signDisplay.querySelector('.quiz-emoji').textContent = q.displayEmoji;

    // Options
    const optionsContainer = $('quiz-options');
    optionsContainer.innerHTML = '';

    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = opt.text;
      btn.addEventListener('click', () => handleQuizAnswer(opt, btn));
      optionsContainer.appendChild(btn);
    });

    // Hide feedback
    $('quiz-feedback').style.display = 'none';
    qs.answered = false;
  }

  function handleQuizAnswer(option, btnEl) {
    const qs = state.quizState;
    if (!qs || qs.answered) return;
    qs.answered = true;

    // Disable all options
    qsa('.quiz-option').forEach(el => el.classList.add('disabled'));

    const feedback = $('quiz-feedback');
    const feedbackIcon = $('feedback-icon');
    const feedbackText = $('feedback-text');

    if (option.correct) {
      btnEl.classList.add('correct');
      qs.correctCount++;
      feedback.className = 'quiz-feedback correct-feedback';
      feedbackIcon.textContent = '✅';
      feedbackText.textContent = 'Correct! Well done!';
    } else {
      btnEl.classList.add('incorrect');
      qs.hearts--;

      // Highlight correct answer
      qsa('.quiz-option').forEach(el => {
        const opt = qs.questions[qs.currentIndex].options.find(o => o.text === el.textContent);
        if (opt && opt.correct) el.classList.add('correct');
      });

      feedback.className = 'quiz-feedback incorrect-feedback';
      feedbackIcon.textContent = '❌';
      feedbackText.textContent = `The correct answer was: ${qs.questions[qs.currentIndex].correctSign.tamil} (${qs.questions[qs.currentIndex].correctSign.meaning})`;

      // Update hearts display
      const heartsContainer = $('quiz-hearts');
      const heartEls = heartsContainer.querySelectorAll('.heart');
      heartEls.forEach((h, i) => {
        if (i >= qs.hearts) h.classList.add('lost');
      });
    }

    feedback.style.display = 'block';
  }

  function nextQuizQuestion() {
    const qs = state.quizState;
    if (!qs) return;

    // Check if hearts ran out
    if (qs.hearts <= 0) {
      finishQuiz();
      return;
    }

    qs.currentIndex++;

    // Check if quiz is over
    if (qs.currentIndex >= qs.questions.length) {
      finishQuiz();
      return;
    }

    renderQuiz();
  }

  function finishQuiz() {
    const qs = state.quizState;
    if (!qs) return;

    const user = getCurrentUser();
    const total = qs.questions.length;
    const correct = qs.correctCount;
    const accuracy = Math.round((correct / total) * 100);
    const passed = accuracy >= 60;

    // Update user stats
    const totalCorrect = (user.totalCorrect || 0) + correct;
    const totalQuestions = (user.totalQuestions || 0) + total;
    const updates = { totalCorrect, totalQuestions };

    if (passed) {
      const completedLessons = user.completedLessons || [];
      if (!completedLessons.includes(qs.lesson.id)) {
        completedLessons.push(qs.lesson.id);
        updates.completedLessons = completedLessons;
      }
      updates.xp = (user.xp || 0) + qs.lesson.xpReward;
      state.todayLessons = (state.todayLessons || 0) + 1;
    }

    if (accuracy === 100) {
      updates.hasPerfectQuiz = true;
    }

    updateUser(updates);
    updateStreak();

    const newAchievements = checkNewAchievements();

    showResult({
      xp: passed ? qs.lesson.xpReward : 0,
      accuracy,
      streak: getCurrentUser().streak || 0,
      message: passed ? (accuracy === 100 ? 'Perfect Score! 🌟' : 'Quiz Passed!') : 'Keep Practicing!',
      newAchievements
    });
  }

  // ==================== RESULT ====================
  function showResult({ xp, accuracy, streak, message, newAchievements }) {
    $('result-xp-earned').textContent = '+' + xp;
    $('result-accuracy').textContent = accuracy + '%';
    $('result-streak').textContent = streak;
    $('result-message').textContent = message;

    // Achievements
    const achContainer = $('result-achievements');
    achContainer.innerHTML = '';
    if (newAchievements && newAchievements.length > 0) {
      newAchievements.forEach((ach, i) => {
        const el = document.createElement('div');
        el.className = 'result-achievement';
        el.style.animationDelay = (i * 0.2) + 's';
        el.innerHTML = `${ach.icon} ${ach.title} Unlocked!`;
        achContainer.appendChild(el);
      });
    }

    showView('result');
  }

  // ==================== ACHIEVEMENTS ====================
  function checkNewAchievements() {
    const user = getCurrentUser();
    if (!user) return [];

    const unlockedBefore = user.unlockedAchievements || [];
    const newlyUnlocked = [];

    ACHIEVEMENTS.forEach(ach => {
      if (!unlockedBefore.includes(ach.id) && ach.condition(user)) {
        newlyUnlocked.push(ach);
      }
    });

    if (newlyUnlocked.length > 0) {
      updateUser({
        unlockedAchievements: [...unlockedBefore, ...newlyUnlocked.map(a => a.id)]
      });
    }

    return newlyUnlocked;
  }

  // ==================== PROFILE ====================
  function renderProfile() {
    const user = getCurrentUser();
    if (!user) return;

    $('profile-avatar-letter').textContent = user.username[0].toUpperCase();
    $('profile-username').textContent = user.username;
    $('profile-member-since').textContent = `Member since ${formatDate(user.joinDate)}`;
    $('profile-xp').textContent = user.xp || 0;
    $('profile-streak').textContent = user.streak || 0;
    $('profile-lessons').textContent = (user.completedLessons || []).length;

    const totalQ = user.totalQuestions || 0;
    const totalC = user.totalCorrect || 0;
    const accuracy = totalQ > 0 ? Math.round((totalC / totalQ) * 100) : 0;
    $('profile-accuracy').textContent = accuracy + '%';

    // Achievements
    const achList = $('achievements-list');
    achList.innerHTML = '';
    const unlocked = user.unlockedAchievements || [];

    ACHIEVEMENTS.forEach(ach => {
      const isUnlocked = unlocked.includes(ach.id);
      const el = document.createElement('div');
      el.className = 'achievement-card' + (isUnlocked ? ' unlocked' : '');
      el.innerHTML = `
        <span class="achievement-icon">${ach.icon}</span>
        <div class="achievement-title">${ach.title}</div>
        <div class="achievement-desc">${ach.description}</div>
      `;
      achList.appendChild(el);
    });
  }

  // ==================== EVENT LISTENERS ====================
  function initEventListeners() {
    // Nav
    $('nav-profile-btn').addEventListener('click', () => showView('profile'));

    // Lesson
    $('lesson-back-btn').addEventListener('click', () => showView('home'));

    // Mode toggle
    qsa('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    // Replay animation
    $('replay-btn').addEventListener('click', () => {
      if (state.currentLesson && state.currentLesson.signs) {
        const sign = state.currentLesson.signs[state.currentSignIndex];
        playSignAnimation(sign);
      }
    });

    // Listen button (talk mode)
    $('listen-btn').addEventListener('click', () => {
      if (state.currentLesson && state.currentLesson.signs) {
        const sign = state.currentLesson.signs[state.currentSignIndex];
        speakText(sign.audioText);
      }
    });

    // Prev/Next sign
    $('prev-sign-btn').addEventListener('click', () => {
      if (state.currentSignIndex > 0) {
        state.currentSignIndex--;
        renderLesson();
      }
    });

    $('next-sign-btn').addEventListener('click', () => {
      const lesson = state.currentLesson;
      if (!lesson) return;

      if (state.currentSignIndex < lesson.signs.length - 1) {
        state.currentSignIndex++;
        renderLesson();
      } else {
        // Complete lesson
        completeLesson(lesson);
      }
    });

    // Quiz
    $('quiz-back-btn').addEventListener('click', () => {
      if (confirm('Are you sure you want to quit the quiz? Progress will be lost.')) {
        showView('home');
      }
    });

    $('quiz-next-btn').addEventListener('click', nextQuizQuestion);

    // Result
    $('result-continue-btn').addEventListener('click', () => showView('home'));

    // Profile
    $('profile-back-btn').addEventListener('click', () => showView('home'));
    $('logout-btn').addEventListener('click', () => {
      clearSession();
      state.currentUser = null;
      state.todayLessons = 0;
      showView('auth');
      showToast('Signed out successfully');
    });

    // Keyboard accessibility
    document.addEventListener('keydown', (e) => {
      if (state.currentView === 'lesson') {
        if (e.key === 'ArrowRight' || e.key === 'Enter') {
          $('next-sign-btn').click();
        } else if (e.key === 'ArrowLeft') {
          $('prev-sign-btn').click();
        }
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    initAuth();
    initEventListeners();

    // Load speech synthesis voices
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }

    // Check for existing session
    const user = getCurrentUser();
    if (user) {
      state.currentUser = user;
      updateStreak();
      showView('home');
    } else {
      showView('auth');
    }
  }

  // Start the app
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
