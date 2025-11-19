/**
 * VINIX SKILL RADAR - Results & Analysis
 * Radar chart rendering, gap analysis, and recommendations
 */

// ==================== STATE ====================
let resultsState = {
  assessment: null,
  categoryInfo: null,
  gapAnalysis: null,
  recommendations: null,
  jobRoles: null,
  chart: null
};

// ==================== INITIALIZATION ====================

/**
 * Initialize results page
 */
function initResults() {
  // Get latest completed assessment
  const completedAssessments = getFromStorage('completedAssessments') || [];
  
  if (completedAssessments.length === 0) {
    showToast('No completed assessment found', 'error');
    setTimeout(() => navigateTo('index.html'), 1500);
    return;
  }
  
  // Get the most recent assessment
  const assessment = completedAssessments[completedAssessments.length - 1];
  const categoryInfo = getCategoryInfo(assessment.categoryId);
  
  if (!categoryInfo) {
    showToast('Invalid assessment data', 'error');
    return;
  }
  
  resultsState.assessment = assessment;
  resultsState.categoryInfo = categoryInfo;
  
  // Calculate gap analysis
  resultsState.gapAnalysis = calculateGapAnalysis(assessment);
  
  // Get recommendations
  resultsState.recommendations = getRecommendations(assessment.answers, assessment.categoryId);
  
  // Get job role recommendations
  resultsState.jobRoles = getJobRoleRecommendations(assessment.answers, assessment.categoryId);
  
  // Display all sections
  displayHeader();
  displayRadarChart();
  displayGapAnalysis();
  displayRecommendations();
  displayJobRoles();
  displayAssessmentInfo();
  
  // Setup event listeners
  setupResultsEventListeners();
  
  console.log('Results initialized:', resultsState);
}

// ==================== HEADER SECTION ====================

/**
 * Display results header
 */
function displayHeader() {
  const header = document.getElementById('resultsHeader');
  if (!header) return;
  
  // Calculate summary stats
  const totalSkills = resultsState.assessment.answers.length;
  const avgScore = Math.round(
    resultsState.assessment.answers.reduce((sum, a) => sum + a.rating, 0) / totalSkills
  );
  const onParCount = resultsState.gapAnalysis.filter(g => g.status === 'on-par').length;
  const improvementCount = resultsState.gapAnalysis.filter(g => g.status !== 'on-par').length;
  
  header.innerHTML = `
    <div class="text-center mb-8">
      <!-- Success Animation -->
      <div class="success-badge mb-6">
        <div class="relative inline-block">
          <div class="absolute inset-0 animate-ping bg-green-400 rounded-full opacity-75"></div>
          <div class="relative bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl">
            <i class="fas fa-trophy text-white text-5xl"></i>
          </div>
        </div>
      </div>
      
      <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
        <span class="bg-gradient-to-r from-blue-800 via-sky-600 to-cyan-400 bg-clip-text text-transparent">
          Assessment Selesai!
        </span>
      </h1>
      
      <div class="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg mb-4">
        <div class="w-12 h-12 rounded-full flex items-center justify-center" 
             style="background-color: ${resultsState.categoryInfo.color}20;">
          <span class="text-2xl">
              <i class="${resultsState.categoryInfo.icon}"></i>
          </span>
        </div>
        <div class="text-left">
          <h2 class="text-xl font-bold text-gray-900">${resultsState.categoryInfo.name}</h2>
          <p class="text-sm text-gray-600">${resultsState.categoryInfo.description}</p>
        </div>
      </div>
      
      <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
        Berikut hasil analisis mendalam tentang skill kamu dibanding standar industri
      </p>
    </div>
    
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <!-- Total Skills -->
      <div class="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 hover:border-blue-300 transition transform hover:scale-105">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <i class="fas fa-clipboard-list text-blue-600 text-xl"></i>
          </div>
          <span class="text-3xl font-black text-blue-600">${totalSkills}</span>
        </div>
        <p class="text-sm font-semibold text-gray-700">Skills Assessed</p>
      </div>
      
      <!-- Average Score -->
      <div class="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100 hover:border-purple-300 transition transform hover:scale-105">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
            <i class="fas fa-chart-line text-purple-600 text-xl"></i>
          </div>
          <span class="text-3xl font-black text-purple-600">${avgScore}<span class="text-lg">/10</span></span>
        </div>
        <p class="text-sm font-semibold text-gray-700">Average Score</p>
      </div>
      
      <!-- On Par Skills -->
      <div class="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100 hover:border-green-300 transition transform hover:scale-105">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <i class="fas fa-check-circle text-green-600 text-xl"></i>
          </div>
          <span class="text-3xl font-black text-green-600">${onParCount}</span>
        </div>
        <p class="text-sm font-semibold text-gray-700">On Par</p>
      </div>
      
      <!-- Improvement Areas -->
      <div class="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-100 hover:border-orange-300 transition transform hover:scale-105">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <i class="fas fa-bullseye text-orange-600 text-xl"></i>
          </div>
          <span class="text-3xl font-black text-orange-600">${improvementCount}</span>
        </div>
        <p class="text-sm font-semibold text-gray-700">To Improve</p>
      </div>
    </div>
  `;
  
  // Trigger confetti animation
  createConfetti();
}

/**
 * Create confetti animation
 */
function createConfetti() {
  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 3 + 's';
      confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
      document.body.appendChild(confetti);
      
      setTimeout(() => confetti.remove(), 6000);
    }, i * 30);
  }
}

// ==================== RADAR CHART ====================

/**
 * Display radar chart using Chart.js
 */
function displayRadarChart() {
  const canvas = document.getElementById('radarChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const assessment = resultsState.assessment;
  
  // Prepare data
  const labels = assessment.answers.map(a => a.skillName);
  const userScores = assessment.answers.map(a => a.rating);
  
  // Get industry standards
  const skills = getSkillsByCategory(assessment.categoryId);
  const industryStandards = assessment.answers.map(answer => {
    const skill = skills.find(s => s.id === answer.skillId);
    return skill ? skill.industryStandard : 7;
  });
  
  // Chart configuration
  const config = {
    type: 'radar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Your Skill',
          data: userScores,
          backgroundColor: 'rgba(59, 130, 246, 0.2)',
          borderColor: 'rgba(59, 130, 246, 1)',
          borderWidth: 2,
          pointBackgroundColor: 'rgba(59, 130, 246, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(59, 130, 246, 1)',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Industry Standard',
          data: industryStandards,
          backgroundColor: 'rgba(249, 115, 22, 0.1)',
          borderColor: 'rgba(249, 115, 22, 1)',
          borderWidth: 2,
          borderDash: [5, 5],
          pointBackgroundColor: 'rgba(249, 115, 22, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(249, 115, 22, 1)',
          pointRadius: 3,
          pointHoverRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          beginAtZero: true,
          max: 10,
          min: 0,
          ticks: {
            stepSize: 2,
            font: {
              size: 12
            }
          },
          pointLabels: {
            font: {
              size: 13,
              weight: 'bold'
            },
            padding: 10
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.1)'
          }
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: {
            padding: 20,
            font: {
              size: 14
            },
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          titleFont: {
            size: 14,
            weight: 'bold'
          },
          bodyFont: {
            size: 13
          },
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: ${context.parsed.r}/10`;
            }
          }
        }
      }
    }
  };
  
  // Destroy existing chart if any
  if (resultsState.chart) {
    resultsState.chart.destroy();
  }
  
  // Create new chart
  resultsState.chart = new Chart(ctx, config);
}

// ==================== GAP ANALYSIS ====================

/**
 * Calculate gap analysis for all skills
 */
function calculateGapAnalysis(assessment) {
  const skills = getSkillsByCategory(assessment.categoryId);
  
  return assessment.answers.map(answer => {
    const skill = skills.find(s => s.id === answer.skillId);
    if (!skill) return null;
    
    const gapData = calculateSkillGap(answer.rating, skill.industryStandard);
    
    return {
      skillId: answer.skillId,
      skillName: answer.skillName,
      userRating: answer.rating,
      industryStandard: skill.industryStandard,
      gap: gapData.gap,
      status: gapData.status,
      priority: gapData.priority,
      message: gapData.message,
      percentage: gapData.percentage,
      importance: skill.importance
    };
  }).filter(Boolean);
}

/**
 * Display gap analysis
 */
function displayGapAnalysis() {
  const container = document.getElementById('gapAnalysisContainer');
  if (!container) return;
  
  const gaps = resultsState.gapAnalysis;
  
  // Sort by priority and gap
  const sortedGaps = [...gaps].sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    if (a.priority !== b.priority) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return a.gap - b.gap;
  });
  
  let html = '<div class="gap-list">';
  
  sortedGaps.forEach(gap => {
    const statusIcons = {
        'critical': '<i class="fa-solid fa-circle-xmark text-red-600"></i>',
        'gap': '<i class="fa-solid fa-xmark text-red-600"></i>',
        'close': '<i class="fa-solid fa-triangle-exclamation text-yellow-500"></i>',
        'on-par': '<i class="fa-solid fa-circle-check text-green-600"></i>'
    };

    const icon = statusIcons[gap.status] || '<i class="fa-solid fa-question text-gray-400"></i>';
    
    const statusColors = {
      'critical': '#EF4444',
      'gap': '#F97316',
      'close': '#EAB308',
      'on-par': '#10B981'
    };
    
    const statusLabels = {
      'critical': 'CRITICAL GAP',
      'gap': 'GAP',
      'close': 'CLOSE',
      'on-par': 'ON PAR'
    };
    
    html += `
      <div class="gap-item gap-${gap.status}">
        <div class="gap-header">
          <div class="gap-skill">
            <span class="gap-icon">${statusIcons[gap.status]}</span>
            <h3>${gap.skillName}</h3>
          </div>
          <div class="gap-rating">
            <span class="user-rating">${gap.userRating}</span>
            <span class="rating-separator">/</span>
            <span class="industry-rating">${gap.industryStandard}</span>
          </div>
        </div>
        
        <div class="gap-details">
          <div class="gap-bar-container">
            <div class="gap-bar">
              <div class="gap-bar-fill user-fill" style="width: ${gap.userRating * 10}%; background-color: ${statusColors[gap.status]}"></div>
              <div class="gap-bar-marker industry-marker" style="left: ${gap.industryStandard * 10}%">
                <span class="marker-label">Industry: ${gap.industryStandard}</span>
              </div>
            </div>
          </div>
          
          <div class="gap-info">
            <span class="gap-status" style="background-color: ${statusColors[gap.status]}20; color: ${statusColors[gap.status]}">
              ${statusLabels[gap.status]}
            </span>
            <span class="gap-priority">Priority: <strong>${gap.priority.toUpperCase()}</strong></span>
            ${gap.gap < 0 ? `<span class="gap-value">Gap: <strong>${Math.abs(gap.gap)} poin</strong></span>` : ''}
          </div>
          
          <p class="gap-message">${gap.message}</p>
        </div>
      </div>
    `;
  });
  
  html += '</div>';
  container.innerHTML = html;
}

// ==================== RECOMMENDATIONS ====================

/**
 * Display personalized recommendations
 */
function displayRecommendations() {
  const container = document.getElementById('recommendationsContainer');
  if (!container) return;
  
  const recommendations = resultsState.recommendations;
  
  if (recommendations.length === 0) {
    container.innerHTML = '<p class="no-recommendations">Great job! You meet all industry standards.</p>';
    return;
  }
  
  // Get top 5 priority recommendations
  const topRecommendations = recommendations.slice(0, 5);
  
  let html = '<div class="recommendations-list">';
  
  topRecommendations.forEach((rec, index) => {
    const priorityColors = {
      critical: '#EF4444',
      high: '#F97316',
      medium: '#EAB308',
      low: '#10B981'
    };
    
    html += `
      <div class="recommendation-item priority-${rec.priority}">
        <div class="rec-number" style="background-color: ${priorityColors[rec.priority]}">
          ${index + 1}
        </div>
        
        <div class="rec-content">
          <div class="rec-header">
            <h3>${rec.skill}</h3>
            <span class="rec-gap">Gap: ${Math.abs(rec.gap)} poin</span>
          </div>
          
          <div class="rec-progress">
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${(rec.currentRating / rec.targetRating) * 100}%; background-color: ${priorityColors[rec.priority]}"></div>
            </div>
            <span class="progress-label">${rec.currentRating}/${rec.targetRating}</span>
          </div>
          
          <div class="rec-resources">
            <p class="resources-title"><i class="fa-solid fa-book-open text-blue-600"></i> Recommended Learning Resources:</p>
            <div class="resources-list">
              ${rec.resources.map(resource => `
                <a href="${resource.url}" target="_blank" class="resource-link" rel="noopener noreferrer">
                  <span class="resource-type">${getResourceIcon(resource.type)}</span>
                  <span class="resource-title">${resource.title}</span>
                  <span class="resource-external">↗</span>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  });
  
  html += '</div>';
  
  if (recommendations.length > 5) {
    html += `
      <div class="more-recommendations">
        <p>+ ${recommendations.length - 5} more skills to improve</p>
      </div>
    `;
  }
  
  container.innerHTML = html;
}

/**
 * Get resource icon based on type
 */
function getResourceIcon(type) {
  const icons = {
    docs: '<i class="fa-solid fa-file-lines text-blue-600"></i>',
    course: '<i class="fa-solid fa-graduation-cap text-purple-600"></i>',
    video: '<i class="fa-solid fa-circle-play text-red-500"></i>',
    interactive: '<i class="fa-solid fa-gamepad text-green-600"></i>',
    book: '<i class="fa-solid fa-book-open text-yellow-600"></i>',
    article: '<i class="fa-solid fa-file-pen text-gray-700"></i>',
    guide: '<i class="fa-solid fa-book text-indigo-600"></i>'
  };

  return icons[type] || '<i class="fa-solid fa-link text-gray-500"></i>';
}


// ==================== JOB ROLES ====================

/**
 * Display suitable job roles
 */
function displayJobRoles() {
  const container = document.getElementById('jobRolesContainer');
  if (!container) return;
  
  const jobRoles = resultsState.jobRoles;
  
  if (jobRoles.length === 0) {
    container.innerHTML = '<p class="no-jobs">Continue improving your skills to unlock more job opportunities!</p>';
    return;
  }
  
  let html = '<div class="job-roles-list">';
  
  jobRoles.forEach(job => {
    const fitColor = job.fitPercentage >= 80 ? '#10B981' : 
                     job.fitPercentage >= 60 ? '#EAB308' : '#F97316';
    
    const suitableIcon = job.suitable
    ? '<i class="fa-solid fa-circle-check text-green-600"></i>'
    : '<i class="fa-solid fa-triangle-exclamation text-yellow-500"></i>';

    
    html += `
      <div class="job-role-item ${job.suitable ? 'suitable' : 'not-suitable'}">
        <div class="job-header">
          <h3>${job.title}</h3>
          <span class="job-icon">${suitableIcon}</span>
        </div>
        
        <div class="job-fit">
          <div class="fit-percentage" style="color: ${fitColor}">
            ${job.fitPercentage}%
          </div>
          <div class="fit-bar">
            <div class="fit-fill" style="width: ${job.fitPercentage}%; background-color: ${fitColor}"></div>
          </div>
        </div>
        
        <div class="job-skills">
          <span>Matched Skills: ${job.matchedSkills}/${job.totalSkills}</span>
        </div>
        
        ${job.suitable ? 
          '<p class="job-status success">✓ You are suitable for this role!</p>' : 
          '<p class="job-status warning">Keep improving to meet the requirements</p>'
        }
      </div>
    `;
  });
  
  html += '</div>';
  container.innerHTML = html;
}

// ==================== ASSESSMENT INFO ====================

/**
 * Display assessment information
 */
function displayAssessmentInfo() {
  const container = document.getElementById('assessmentInfo');
  if (!container) return;
  
  const assessment = resultsState.assessment;
  
  container.innerHTML = `
    <div class="info-grid">
      <div class="info-item">
        <span class="info-label">Category:</span>
        <span class="info-value">${assessment.categoryName}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Completed:</span>
        <span class="info-value">${formatDate(assessment.completedAt)}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Duration:</span>
        <span class="info-value">${assessment.duration || 'N/A'}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Skills Assessed:</span>
        <span class="info-value">${assessment.answers.length} skills</span>
      </div>
    </div>
  `;
}

// ==================== ACTIONS ====================

/**
 * Download results as PDF
 */
function downloadPDF() {
  showToast('Preparing PDF...', 'info');
  
  // This would use jsPDF library
  // For now, show a placeholder
  setTimeout(() => {
    showToast('PDF download feature coming soon!', 'warning');
  }, 1000);
  
  // TODO: Implement actual PDF generation
  // Example using jsPDF:
  // const { jsPDF } = window.jspdf;
  // const doc = new jsPDF();
  // doc.text('Vinix Skill Radar - Results', 10, 10);
  // ...
  // doc.save('skill-radar-results.pdf');
}

/**
 * Share results to LinkedIn
 */
function shareToLinkedIn() {
  const assessment = resultsState.assessment;
  const topSkills = resultsState.gapAnalysis
    .filter(g => g.status === 'on-par')
    .map(g => g.skillName)
    .slice(0, 3)
    .join(', ');
  
  const text = `I just completed a skill assessment on Vinix Skill Radar for ${assessment.categoryName}! ${topSkills ? `Strong in: ${topSkills}` : ''}`;
  const url = window.location.href;
  
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}&summary=${encodeURIComponent(text)}`;
  
  window.open(linkedInUrl, '_blank', 'width=600,height=600');
}

/**
 * Share results via Web Share API
 */
async function shareResults() {
  const assessment = resultsState.assessment;
  
  const shareData = {
    title: 'Vinix Skill Radar - My Results',
    text: `I completed a ${assessment.categoryName} skill assessment on Vinix Skill Radar!`,
    url: window.location.href
  };
  
  const shared = await shareContent(shareData);
  
  if (!shared) {
    // Fallback: show share options modal
    showModal(
      'Share Results',
      `
        <div class="share-options">
          <button onclick="shareToLinkedIn()" class="share-btn linkedin">
            <span>🔗</span> Share to LinkedIn
          </button>
          <button onclick="copyToClipboard('${window.location.href}')" class="share-btn link">
            <span>📋</span> Copy Link
          </button>
        </div>
      `,
      [
        {
          text: 'Close',
          class: 'btn-secondary'
        }
      ]
    );
  }
}

/**
 * Retake assessment
 */
function retakeAssessment() {
  confirmDialog(
    'Yakin ingin mengulang assessment? Assessment sebelumnya akan tetap tersimpan.',
    () => {
      clearStorage('currentAssessment');
      navigateTo('select-category.html');
    }
  );
}

/**
 * View all assessments (history)
 */
function viewHistory() {
  const assessments = getFromStorage('completedAssessments') || [];
  
  if (assessments.length === 0) {
    showToast('No assessment history', 'info');
    return;
  }
  
  let html = '<div class="history-list">';
  
  assessments.forEach((assessment, index) => {
    html += `
      <div class="history-item">
        <div class="history-header">
          <strong>${assessment.categoryName}</strong>
          <span class="history-date">${formatDate(assessment.completedAt)}</span>
        </div>
        <div class="history-stats">
          <span>${assessment.answers.length} skills assessed</span>
          <span>${assessment.duration || 'N/A'}</span>
        </div>
      </div>
    `;
  });
  
  html += '</div>';
  
  showModal('Assessment History', html, [
    {
      text: 'Close',
      class: 'btn-secondary'
    }
  ]);
}

// ==================== PRINT RESULTS ====================

/**
 * Print results page
 */
function printResults() {
  window.print();
}

// ==================== EVENT LISTENERS ====================

/**
 * Setup event listeners for results page
 */
function setupResultsEventListeners() {
  // Download PDF button
  const downloadBtn = document.getElementById('downloadPDF');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', downloadPDF);
  }
  
  // Share button
  const shareBtn = document.getElementById('shareResults');
  if (shareBtn) {
    shareBtn.addEventListener('click', shareResults);
  }
  
  // Retake button
  const retakeBtn = document.getElementById('retakeAssessment');
  if (retakeBtn) {
    retakeBtn.addEventListener('click', retakeAssessment);
  }
  
  // View history button
  const historyBtn = document.getElementById('viewHistory');
  if (historyBtn) {
    historyBtn.addEventListener('click', viewHistory);
  }
  
  // Print button
  const printBtn = document.getElementById('printResults');
  if (printBtn) {
    printBtn.addEventListener('click', printResults);
  }
}

// ==================== INITIALIZATION ON PAGE LOAD ====================

document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on results page
  if (document.getElementById('resultsPage')) {
    // Wait for Chart.js to load
    if (typeof Chart !== 'undefined') {
      initResults();
    } else {
      console.error('Chart.js not loaded');
      showToast('Chart library not loaded. Please refresh.', 'error');
    }
  }
});

// ==================== EXPORT ====================
window.ResultsModule = {
  initResults,
  downloadPDF,
  shareResults,
  shareToLinkedIn,
  retakeAssessment,
  viewHistory,
  printResults
};