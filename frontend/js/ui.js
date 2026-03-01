/**
 * ============================================
 * UI CONTROLLER
 * ============================================
 * 
 * This module handles all UI updates and visual feedback.
 * All functions are COMPLETE and ready to use.
 * You will CALL these functions from app.js and fileHandler.js
 */

const UI = {
  
  // DOM Elements
  elements: {
    uploadArea: document.getElementById('uploadArea'),
    fileInput: document.getElementById('fileInput'),
    fileInfo: document.getElementById('fileInfo'),
    fileName: document.getElementById('fileName'),
    fileSize: document.getElementById('fileSize'),
    removeFile: document.getElementById('removeFile'),
    convertButton: document.getElementById('convertButton'),
    progressContainer: document.getElementById('progressContainer'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    resultSection: document.getElementById('resultSection'),
    downloadButton: document.getElementById('downloadButton'),
    errorMessage: document.getElementById('errorMessage'),
    conversionOptions: document.querySelectorAll('.conversion-option')
  },

  /**
   * Show file information
   * @param {string} name - File name
   * @param {number} size - File size in bytes
   */
  showFileInfo(name, size) {
    this.elements.fileName.textContent = name;
    this.elements.fileSize.textContent = this.formatFileSize(size);
    this.elements.fileInfo.classList.add('visible');
    this.elements.convertButton.disabled = false;
    this.elements.convertButton.textContent = 'Convert File';
  },

  /**
   * Hide file information
   */
  hideFileInfo() {
    this.elements.fileInfo.classList.remove('visible');
    this.elements.convertButton.disabled = true;
    this.elements.convertButton.textContent = 'Select a file to convert';
  },

  /**
   * Show progress indicator
   * @param {number} percent - Progress percentage (0-100)
   * @param {string} text - Progress text
   */
  showProgress(percent, text) {
    this.elements.progressContainer.classList.add('visible');
    this.elements.progressFill.style.width = `${percent}%`;
    this.elements.progressText.textContent = text;
  },

  /**
   * Hide progress indicator
   */
  hideProgress() {
    this.elements.progressContainer.classList.remove('visible');
    this.elements.progressFill.style.width = '0%';
  },

  /**
   * Show result section with download button
   */
  showResult() {
    this.elements.resultSection.classList.add('visible');
  },

  /**
   * Hide result section
   */
  hideResult() {
    this.elements.resultSection.classList.remove('visible');
  },

  /**
   * Show error message
   * @param {string} message - Error message to display
   */
  showError(message) {
    this.elements.errorMessage.textContent = message;
    this.elements.errorMessage.classList.add('visible');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      this.hideError();
    }, 5000);
  },

  /**
   * Hide error message
   */
  hideError() {
    this.elements.errorMessage.classList.remove('visible');
  },

  /**
   * Reset all UI states
   */
  resetUI() {
    this.hideFileInfo();
    this.hideProgress();
    this.hideResult();
    this.hideError();
  },

  /**
   * Format file size to human-readable format
   * @param {number} bytes - File size in bytes
   * @returns {string} Formatted file size
   */
  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  },

  /**
   * Disable convert button
   */
  disableConvertButton() {
    this.elements.convertButton.disabled = true;
  },

  /**
   * Enable convert button
   */
  enableConvertButton() {
    this.elements.convertButton.disabled = false;
  }

};

// Make UI available globally
window.UI = UI;
