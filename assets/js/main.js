/**
 * VINIX SKILL RADAR - Main JavaScript
 * Global utilities, navigation, and localStorage management
 */

// ==================== CONFIGURATION ====================
const APP_CONFIG = {
  name: "Vinix Skill Radar",
  version: "1.0.0",
  storageKey: "vinix_skill_radar",
  author: "PT Vinix Seven Aurum"
};

// ==================== STORAGE UTILITIES ====================

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {*} data - Data to save
 */
function saveToStorage(key, data) {
  try {
    const storageData = JSON.parse(localStorage.getItem(APP_CONFIG.storageKey)) || {};
    storageData[key] = data;
    localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(storageData));
    return true;
  } catch (error) {
    console.error("Error saving to localStorage:", error);
    return false;
  }
}

/**
 * Get data from localStorage
 * @param {string} key - Storage key
 * @returns {*} Retrieved data or null
 */
function getFromStorage(key) {
  try {
    const storageData = JSON.parse(localStorage.getItem(APP_CONFIG.storageKey)) || {};
    return storageData[key] || null;
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return null;
  }
}

/**
 * Clear specific key from storage
 * @param {string} key - Storage key to clear
 */
function clearStorage(key) {
  try {
    const storageData = JSON.parse(localStorage.getItem(APP_CONFIG.storageKey)) || {};
    delete storageData[key];
    localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(storageData));
    return true;
  } catch (error) {
    console.error("Error clearing storage:", error);
    return false;
  }
}

/**
 * Clear all app data from storage
 */
function clearAllStorage() {
  try {
    localStorage.removeItem(APP_CONFIG.storageKey);
    return true;
  } catch (error) {
    console.error("Error clearing all storage:", error);
    return false;
  }
}

// ==================== NAVIGATION ====================

/**
 * Navigate to a page
 * @param {string} page - Page filename (e.g., 'assessment.html')
 * @param {Object} params - URL parameters (optional)
 */
function navigateTo(page, params = {}) {
  let url = page;
  
  // Add query parameters if provided
  const queryString = Object.keys(params)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  
  if (queryString) {
    url += `?${queryString}`;
  }
  
  window.location.href = url;
}

/**
 * Get URL parameter
 * @param {string} name - Parameter name
 * @returns {string|null} Parameter value
 */
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

/**
 * Go back to previous page
 */
function goBack() {
  window.history.back();
}

// ==================== UI UTILITIES ====================

/**
 * Show loading indicator
 * @param {string} message - Loading message (optional)
 */
function showLoading(message = "Loading...") {
  const loader = document.getElementById('loader');
  if (loader) {
    loader.style.display = 'flex';
    const loadingText = loader.querySelector('.loading-text');
    if (loadingText) {
      loadingText.textContent = message;
    }
  }
}

/**
 * Hide loading indicator
 */
function hideLoading() {
  const loader = document.getElementById('loader');
  if (loader) {
    loader.style.display = 'none';
  }
}

/**
 * Show toast notification
 * @param {string} message - Toast message
 * @param {string} type - Toast type (success, error, warning, info)
 * @param {number} duration - Display duration in ms (default: 3000)
 */
function showToast(message, type = 'info', duration = 3000) {
  // Remove existing toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  // Icon based on type
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };
  
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-message">${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove after duration
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Show modal dialog
 * @param {string} title - Modal title
 * @param {string} content - Modal content (HTML)
 * @param {Array} buttons - Array of button objects {text, class, onClick}
 */
function showModal(title, content, buttons = []) {
  // Remove existing modal
  const existingModal = document.querySelector('.modal-overlay');
  if (existingModal) {
    existingModal.remove();
  }

  // Create modal
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  
  const buttonHTML = buttons.map(btn => 
    `<button class="modal-btn ${btn.class || ''}" data-action="${btn.action || ''}">${btn.text}</button>`
  ).join('');
  
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close">&times;</button>
      </div>
      <div class="modal-body">
        ${content}
      </div>
      <div class="modal-footer">
        ${buttonHTML}
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Event listeners
  modal.querySelector('.modal-close').addEventListener('click', () => {
    modal.remove();
  });
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
  
  // Button actions
  buttons.forEach((btn, index) => {
    const btnElement = modal.querySelectorAll('.modal-btn')[index];
    if (btnElement && btn.onClick) {
      btnElement.addEventListener('click', () => {
        btn.onClick();
        modal.remove();
      });
    }
  });
  
  // Show modal with animation
  setTimeout(() => modal.classList.add('show'), 10);
}

/**
 * Confirm dialog
 * @param {string} message - Confirmation message
 * @param {Function} onConfirm - Callback when confirmed
 * @param {Function} onCancel - Callback when cancelled (optional)
 */
function confirmDialog(message, onConfirm, onCancel = null) {
  showModal(
    'Konfirmasi',
    `<p>${message}</p>`,
    [
      {
        text: 'Batal',
        class: 'btn-secondary',
        onClick: onCancel || (() => {})
      },
      {
        text: 'Ya, Lanjutkan',
        class: 'btn-primary',
        onClick: onConfirm
      }
    ]
  );
}

// ==================== FORM UTILITIES ====================

/**
 * Validate form fields
 * @param {HTMLFormElement} form - Form element
 * @returns {Object} {isValid: boolean, errors: Array}
 */
function validateForm(form) {
  const errors = [];
  const requiredFields = form.querySelectorAll('[required]');
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      errors.push(`${field.name || field.id} is required`);
      field.classList.add('error');
    } else {
      field.classList.remove('error');
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Serialize form data to object
 * @param {HTMLFormElement} form - Form element
 * @returns {Object} Form data as object
 */
function serializeForm(form) {
  const formData = new FormData(form);
  const data = {};
  
  for (let [key, value] of formData.entries()) {
    data[key] = value;
  }
  
  return data;
}

// ==================== DATE/TIME UTILITIES ====================

/**
 * Format date to readable string
 * @param {Date|string} date - Date to format
 * @returns {string} Formatted date
 */
function formatDate(date) {
  const d = new Date(date);
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return d.toLocaleDateString('id-ID', options);
}

/**
 * Get time ago string
 * @param {Date|string} date - Date to compare
 * @returns {string} Time ago string (e.g., "2 hours ago")
 */
function timeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  
  const intervals = {
    tahun: 31536000,
    bulan: 2592000,
    minggu: 604800,
    hari: 86400,
    jam: 3600,
    menit: 60,
    detik: 1
  };
  
  for (let [name, value] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / value);
    if (interval >= 1) {
      return `${interval} ${name} yang lalu`;
    }
  }
  
  return 'baru saja';
}

// ==================== NUMBER UTILITIES ====================

/**
 * Format number with thousands separator
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Calculate percentage
 * @param {number} value - Current value
 * @param {number} total - Total value
 * @returns {number} Percentage (0-100)
 */
function calculatePercentage(value, total) {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

// ==================== ANIMATION UTILITIES ====================

/**
 * Smooth scroll to element
 * @param {string|HTMLElement} target - Target element or selector
 * @param {number} offset - Offset from top (default: 80)
 */
function scrollToElement(target, offset = 80) {
  const element = typeof target === 'string' 
    ? document.querySelector(target) 
    : target;
  
  if (element) {
    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

/**
 * Animate number counter
 * @param {HTMLElement} element - Element to animate
 * @param {number} end - End value
 * @param {number} duration - Animation duration in ms
 * @param {string} suffix - Suffix to add (e.g., '+', '%')
 */
function animateCounter(element, end, duration = 2000, suffix = '') {
  const start = 0;
  const increment = end / (duration / 16); // 60fps
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      element.textContent = end + suffix;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + suffix;
    }
  }, 16);
}

/**
 * Fade in element
 * @param {HTMLElement} element - Element to fade in
 * @param {number} duration - Animation duration in ms
 */
function fadeIn(element, duration = 300) {
  element.style.opacity = 0;
  element.style.display = 'block';
  
  let opacity = 0;
  const increment = 16 / duration;
  
  const timer = setInterval(() => {
    opacity += increment;
    if (opacity >= 1) {
      element.style.opacity = 1;
      clearInterval(timer);
    } else {
      element.style.opacity = opacity;
    }
  }, 16);
}

/**
 * Fade out element
 * @param {HTMLElement} element - Element to fade out
 * @param {number} duration - Animation duration in ms
 */
function fadeOut(element, duration = 300) {
  let opacity = 1;
  const decrement = 16 / duration;
  
  const timer = setInterval(() => {
    opacity -= decrement;
    if (opacity <= 0) {
      element.style.opacity = 0;
      element.style.display = 'none';
      clearInterval(timer);
    } else {
      element.style.opacity = opacity;
    }
  }, 16);
}

// ==================== DEBOUNCE & THROTTLE ====================

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
function debounce(func, wait = 300) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in ms
 * @returns {Function} Throttled function
 */
function throttle(func, limit = 300) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ==================== COPY TO CLIPBOARD ====================

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!', 'success');
    return true;
  } catch (error) {
    console.error('Failed to copy:', error);
    showToast('Failed to copy', 'error');
    return false;
  }
}

// ==================== SHARE FUNCTIONALITY ====================

/**
 * Share content (uses Web Share API if available)
 * @param {Object} data - Share data {title, text, url}
 */
async function shareContent(data) {
  if (navigator.share) {
    try {
      await navigator.share(data);
      return true;
    } catch (error) {
      console.error('Error sharing:', error);
      return false;
    }
  } else {
    // Fallback: copy URL to clipboard
    if (data.url) {
      await copyToClipboard(data.url);
    }
    return false;
  }
}

// ==================== INITIALIZATION ====================

/**
 * Initialize common functionality on page load
 */
document.addEventListener('DOMContentLoaded', function() {
  // Add smooth scrolling to all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        scrollToElement(target);
      }
    });
  });
  
  // Auto-hide alerts after 5 seconds
  document.querySelectorAll('.alert').forEach(alert => {
    setTimeout(() => {
      fadeOut(alert);
    }, 5000);
  });
  
  // Add ripple effect to buttons (optional)
  document.querySelectorAll('.btn, .card').forEach(element => {
    element.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = e.offsetX + 'px';
      ripple.style.top = e.offsetY + 'px';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
  
  console.log(`${APP_CONFIG.name} v${APP_CONFIG.version} initialized`);
});

// ==================== EXPORT ====================
// Make functions available globally
window.VinixSkillRadar = {
  // Storage
  saveToStorage,
  getFromStorage,
  clearStorage,
  clearAllStorage,
  
  // Navigation
  navigateTo,
  getUrlParameter,
  goBack,
  
  // UI
  showLoading,
  hideLoading,
  showToast,
  showModal,
  confirmDialog,
  
  // Form
  validateForm,
  serializeForm,
  
  // Date/Time
  formatDate,
  timeAgo,
  
  // Number
  formatNumber,
  calculatePercentage,
  
  // Animation
  scrollToElement,
  animateCounter,
  fadeIn,
  fadeOut,
  
  // Utilities
  debounce,
  throttle,
  copyToClipboard,
  shareContent,
  
  // Config
  config: APP_CONFIG
};