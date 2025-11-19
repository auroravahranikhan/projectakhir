/**
 * VINIX SKILL RADAR - Assessment Logic
 * Quiz functionality, progress tracking, and answer management
 */

// ==================== ASSESSMENT STATE ====================
let assessmentState = {
  categoryId: null,
  currentSkillIndex: 0,
  answers: [],
  skills: [],
  startedAt: null,
  lastSavedAt: null
};

// ==================== INITIALIZATION ====================

/**
 * Initialize assessment page
 */
function initAssessment() {
  // Get selected category from URL or storage
  const categoryId = getUrlParameter('category') || getFromStorage('selectedCategory');
  
  if (!categoryId) {
    showToast('Please select a category first', 'error');
    setTimeout(() => navigateTo('select-category.html'), 1500);
    return;
  }
  
  // Load category info and skills
  const categoryInfo = getCategoryInfo(categoryId);
  const skills = getSkillsByCategory(categoryId);
  
  if (!categoryInfo || !skills || skills.length === 0) {
    showToast('Invalid category', 'error');
    setTimeout(() => navigateTo('select-category.html'), 1500);
    return;
  }
  
  // Initialize state
  assessmentState.categoryId = categoryId;
  assessmentState.skills = skills;
  assessmentState.startedAt = new Date().toISOString();
  
  // Try to load saved progress
  const savedAssessment = getFromStorage('currentAssessment');
  if (savedAssessment && savedAssessment.categoryId === categoryId) {
    if (confirm('Anda memiliki assessment yang belum selesai. Lanjutkan?')) {
      assessmentState = savedAssessment;
    }
  }
  
  // Initialize answers array if empty
  if (assessmentState.answers.length === 0) {
    assessmentState.answers = skills.map(skill => ({
      skillId: skill.id,
      skillName: skill.name,
      rating: null
    }));
  }
  
  // Display category info
  displayCategoryHeader(categoryInfo);
  
  // Display first question
  displayQuestion(assessmentState.currentSkillIndex);
  
  // Update progress bar
  updateProgressBar();
  
  // Setup event listeners
  setupEventListeners();
  
  console.log('Assessment initialized:', assessmentState);
}

// ==================== UI DISPLAY ====================

/**
 * Display category header
 */
function displayCategoryHeader(categoryInfo) {
  const header = document.getElementById('categoryHeader');
  if (header) {
    header.innerHTML = `
      <div class="category-badge" style="background-color: ${categoryInfo.color}20; color: ${categoryInfo.color}">
        <span class="category-icon">
            <i class="${categoryInfo.icon} text-2xl"></i>
        </span>
        <span class="category-name">${categoryInfo.name}</span>
      </div>
      <p class="category-description">${categoryInfo.description}</p>
      <p class="skill-count">${categoryInfo.skillCount} Skills to Assess</p>
    `;
  }
}

/**
 * Display current question
 */
function displayQuestion(index) {
  const skill = assessmentState.skills[index];
  const currentAnswer = assessmentState.answers[index];
  
  const questionContainer = document.getElementById('questionContainer');
  if (!questionContainer) return;
  
  // Question number
  const questionNumber = document.getElementById('questionNumber');
  if (questionNumber) {
    questionNumber.textContent = `Question ${index + 1} of ${assessmentState.skills.length}`;
  }
  
  // Skill info
  questionContainer.innerHTML = `
    <div class="skill-card">
      <div class="skill-header">
        <h2 class="skill-name">${skill.name}</h2>
        <span class="skill-category">${skill.category}</span>
      </div>
      
      <p class="skill-description">${skill.description}</p>
      
      <div class="rating-question">
        <h3>Seberapa mahir kamu dengan ${skill.name}?</h3>
        <p class="rating-subtitle">Rate dari 1 (pemula) sampai 10 (expert)</p>
      </div>
      
      <div class="rating-container">
        <div class="rating-scale">
          ${generateRatingButtons(currentAnswer.rating)}
        </div>
        <div class="rating-value" id="ratingValue">
          ${currentAnswer.rating ? `<strong>${currentAnswer.rating}</strong>/10` : 'Pilih rating'}
        </div>
      </div>
      
      <div class="level-guide">
        <div class="level-item">
          <span class="level-range">1-3</span>
          <span class="level-desc">${skill.levels.beginner}</span>
        </div>
        <div class="level-item">
          <span class="level-range">4-6</span>
          <span class="level-desc">${skill.levels.intermediate}</span>
        </div>
        <div class="level-item">
          <span class="level-range">7-10</span>
          <span class="level-desc">${skill.levels.advanced}</span>
        </div>
      </div>
    </div>
  `;
  
  // Add event listeners to rating buttons
  setupRatingButtons();
}

/**
 * Generate rating buttons HTML
 */
function generateRatingButtons(currentRating) {
  let html = '';
  for (let i = 1; i <= 10; i++) {
    const isActive = currentRating === i ? 'active' : '';
    html += `<button class="rating-btn ${isActive}" data-rating="${i}">${i}</button>`;
  }
  return html;
}

/**
 * Update progress bar
 */
function updateProgressBar() {
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  
  const answeredCount = assessmentState.answers.filter(a => a.rating !== null).length;
  const totalCount = assessmentState.skills.length;
  const percentage = calculatePercentage(answeredCount, totalCount);
  
  if (progressBar) {
    progressBar.style.width = `${percentage}%`;
  }
  
  if (progressText) {
    progressText.textContent = `${answeredCount}/${totalCount} (${percentage}%)`;
  }
}

/**
 * Update navigation buttons state
 */
function updateNavigationButtons() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  
  const currentIndex = assessmentState.currentSkillIndex;
  const totalSkills = assessmentState.skills.length;
  const currentAnswer = assessmentState.answers[currentIndex];
  
  // Previous button
  if (prevBtn) {
    prevBtn.disabled = currentIndex === 0;
  }
  
  // Next/Submit button
  const isLastQuestion = currentIndex === totalSkills - 1;
  
  if (isLastQuestion) {
    // Show submit button on last question
    if (nextBtn) nextBtn.style.display = 'none';
    if (submitBtn) {
      submitBtn.style.display = 'inline-flex';
      // Enable submit button if all questions are answered
      submitBtn.disabled = !isAssessmentComplete();
    }
  } else {
    // Show next button on other questions
    if (nextBtn) {
      nextBtn.style.display = 'inline-flex';
      // Enable next button only if current question is answered
      nextBtn.disabled = currentAnswer.rating === null;
    }
    if (submitBtn) {
      submitBtn.style.display = 'none';
    }
  }
}

// ==================== RATING INTERACTION ====================

/**
 * Setup rating button event listeners
 */
function setupRatingButtons() {
  const ratingButtons = document.querySelectorAll('.rating-btn');
  
  ratingButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const rating = parseInt(this.dataset.rating);
      handleRatingSelect(rating);
    });
  });
}

/**
 * Handle rating selection
 */
function handleRatingSelect(rating) {
  const currentIndex = assessmentState.currentSkillIndex;
  
  // Update answer
  assessmentState.answers[currentIndex].rating = rating;
  
  // Update UI
  document.querySelectorAll('.rating-btn').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.rating) === rating) {
      btn.classList.add('active');
    }
  });
  
  // Update rating display
  const ratingValue = document.getElementById('ratingValue');
  if (ratingValue) {
    ratingValue.innerHTML = `<strong>${rating}</strong>/10`;
  }
  
  // Update navigation buttons
  updateNavigationButtons();
  
  // Update progress
  updateProgressBar();
  
  // Auto-save
  saveProgress();
  
  console.log('Rating selected:', rating, 'for skill:', assessmentState.answers[currentIndex].skillName);
}

// ==================== NAVIGATION ====================

/**
 * Go to previous question
 */
function previousQuestion() {
  if (assessmentState.currentSkillIndex > 0) {
    assessmentState.currentSkillIndex--;
    displayQuestion(assessmentState.currentSkillIndex);
    updateNavigationButtons();
    scrollToElement('#questionContainer', 100);
  }
}

/**
 * Go to next question
 */
function nextQuestion() {
  const currentAnswer = assessmentState.answers[assessmentState.currentSkillIndex];
  
  if (currentAnswer.rating === null) {
    showToast('Silakan pilih rating terlebih dahulu', 'warning');
    return;
  }
  
  if (assessmentState.currentSkillIndex < assessmentState.skills.length - 1) {
    assessmentState.currentSkillIndex++;
    displayQuestion(assessmentState.currentSkillIndex);
    updateNavigationButtons();
    scrollToElement('#questionContainer', 100);
  }
}

/**
 * Jump to specific question
 */
function jumpToQuestion(index) {
  if (index >= 0 && index < assessmentState.skills.length) {
    assessmentState.currentSkillIndex = index;
    displayQuestion(index);
    updateNavigationButtons();
    scrollToElement('#questionContainer', 100);
  }
}

// ==================== VALIDATION & SUBMISSION ====================

/**
 * Check if assessment is complete
 */
function isAssessmentComplete() {
  return assessmentState.answers.every(answer => answer.rating !== null);
}

/**
 * Validate assessment before submission
 */
function validateAssessment() {
  const unanswered = assessmentState.answers
    .filter(answer => answer.rating === null)
    .map(answer => answer.skillName);
  
  if (unanswered.length > 0) {
    return {
      isValid: false,
      message: `Masih ada ${unanswered.length} skill yang belum dirating: ${unanswered.join(', ')}`,
      unansweredSkills: unanswered
    };
  }
  
  return {
    isValid: true,
    message: 'Assessment complete!'
  };
}

/**
 * Submit assessment
 */
function submitAssessment() {
  // Validate
  const validation = validateAssessment();
  
  if (!validation.isValid) {
    showModal(
      'Assessment Belum Lengkap',
      `<p>${validation.message}</p>`,
      [
        {
          text: 'OK',
          class: 'btn-primary',
          onClick: () => {}
        }
      ]
    );
    return;
  }
  
  // Show confirmation
  confirmDialog(
    'Apakah kamu yakin ingin submit assessment? Pastikan semua rating sudah benar.',
    () => {
      // Save final results
      const completedAssessment = {
        categoryId: assessmentState.categoryId,
        categoryName: getCategoryInfo(assessmentState.categoryId).name,
        answers: assessmentState.answers,
        startedAt: assessmentState.startedAt,
        completedAt: new Date().toISOString(),
        duration: calculateDuration(assessmentState.startedAt, new Date())
      };
      
      // Save to completed assessments
      let completedAssessments = getFromStorage('completedAssessments') || [];
      completedAssessments.push(completedAssessment);
      saveToStorage('completedAssessments', completedAssessments);
      
      // Clear current assessment
      clearStorage('currentAssessment');
      
      // Show success message
      showToast('Assessment berhasil diselesaikan!', 'success', 2000);
      
      // Navigate to results
      setTimeout(() => {
        navigateTo('results.html', { 
          category: assessmentState.categoryId,
          timestamp: Date.now()
        });
      }, 1500);
    }
  );
}

// ==================== SAVE & LOAD PROGRESS ====================

/**
 * Save current progress to localStorage
 */
function saveProgress() {
  assessmentState.lastSavedAt = new Date().toISOString();
  saveToStorage('currentAssessment', assessmentState);
  
  // Update last saved indicator
  const lastSaved = document.getElementById('lastSaved');
  if (lastSaved) {
    lastSaved.textContent = `Tersimpan ${timeAgo(assessmentState.lastSavedAt)}`;
  }
}

/**
 * Save and exit (save for later)
 */
function saveAndExit() {
  confirmDialog(
    'Simpan progress dan lanjutkan nanti?',
    () => {
      saveProgress();
      showToast('Progress tersimpan! Kamu bisa lanjutkan nanti.', 'success', 2000);
      setTimeout(() => navigateTo('index.html'), 1500);
    }
  );
}

/**
 * Reset assessment
 */
function resetAssessment() {
  confirmDialog(
    'Yakin ingin reset assessment? Semua progress akan hilang.',
    () => {
      clearStorage('currentAssessment');
      showToast('Assessment direset', 'info');
      setTimeout(() => location.reload(), 1000);
    }
  );
}

// ==================== UTILITIES ====================

/**
 * Calculate duration between two dates
 */
function calculateDuration(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffMs = end - start;
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 60) {
    return `${diffMins} menit`;
  } else {
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hours} jam ${mins} menit`;
  }
}

/**
 * Get progress statistics
 */
function getProgressStats() {
  const answered = assessmentState.answers.filter(a => a.rating !== null).length;
  const total = assessmentState.skills.length;
  const percentage = calculatePercentage(answered, total);
  
  return {
    answered,
    total,
    percentage,
    remaining: total - answered,
    isComplete: answered === total
  };
}

// ==================== EVENT LISTENERS ====================

/**
 * Setup all event listeners
 */
function setupEventListeners() {
  // Previous button
  const prevBtn = document.getElementById('prevBtn');
  if (prevBtn) {
    prevBtn.addEventListener('click', previousQuestion);
  }
  
  // Next button
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', nextQuestion);
  }
  
  // Submit button
  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
    submitBtn.addEventListener('click', submitAssessment);
  }
  
  // Save & Exit button
  const saveExitBtn = document.getElementById('saveExitBtn');
  if (saveExitBtn) {
    saveExitBtn.addEventListener('click', saveAndExit);
  }
  
  // Reset button
  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetAssessment);
  }
  
  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
      previousQuestion();
    } else if (e.key === 'ArrowRight') {
      const currentAnswer = assessmentState.answers[assessmentState.currentSkillIndex];
      if (currentAnswer.rating !== null) {
        nextQuestion();
      }
    } else if (e.key >= '0' && e.key <= '9') {
      const rating = parseInt(e.key);
      if (rating >= 1 && rating <= 10) {
        handleRatingSelect(rating);
      }
    }
  });
  
  // Auto-save every 30 seconds
  setInterval(() => {
    if (assessmentState.answers.some(a => a.rating !== null)) {
      saveProgress();
    }
  }, 30000);
  
  // Save on page unload
  window.addEventListener('beforeunload', function(e) {
    const hasUnsavedChanges = assessmentState.answers.some(a => a.rating !== null) && 
                              !isAssessmentComplete();
    
    if (hasUnsavedChanges) {
      saveProgress();
      e.preventDefault();
      e.returnValue = 'Ada progress yang belum tersimpan. Yakin ingin keluar?';
      return e.returnValue;
    }
  });
}

// ==================== INITIALIZATION ON PAGE LOAD ====================

document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on assessment page
  if (document.getElementById('assessmentPage')) {
    initAssessment();
  }
});

// ==================== EXPORT ====================
window.AssessmentModule = {
  initAssessment,
  previousQuestion,
  nextQuestion,
  jumpToQuestion,
  submitAssessment,
  saveAndExit,
  resetAssessment,
  getProgressStats,
  isAssessmentComplete
};