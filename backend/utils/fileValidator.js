/**
 * File Validation Utilities
 * 
 * Helper functions for validating uploaded files
 */

const path = require('path');
const fs = require('fs');

/**
 * Check if file exists
 */
const fileExists = (filePath) => {
  return fs.existsSync(filePath);
};

/**
 * Validate file extension
 */
const isValidExtension = (filename, allowedExtensions) => {
  const ext = path.extname(filename).toLowerCase();
  return allowedExtensions.includes(ext);
};

/**
 * Get file extension
 */
const getFileExtension = (filename) => {
  return path.extname(filename).toLowerCase();
};

/**
 * Get file size in MB
 */
const getFileSizeMB = (filePath) => {
  const stats = fs.statSync(filePath);
  return (stats.size / (1024 * 1024)).toFixed(2);
};

/**
 * Delete file safely
 */
const deleteFile = (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`Deleted file: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error deleting file ${filePath}:`, error);
    return false;
  }
};

/**
 * Clean up old files in directory (older than specified hours)
 */
const cleanupOldFiles = (directory, hoursOld = 24) => {
  try {
    const files = fs.readdirSync(directory);
    const now = Date.now();
    const maxAge = hoursOld * 60 * 60 * 1000;

    files.forEach(file => {
      const filePath = path.join(directory, file);
      const stats = fs.statSync(filePath);
      const age = now - stats.mtimeMs;

      if (age > maxAge) {
        deleteFile(filePath);
      }
    });
  } catch (error) {
    console.error('Error cleaning up old files:', error);
  }
};

module.exports = {
  fileExists,
  isValidExtension,
  getFileExtension,
  getFileSizeMB,
  deleteFile,
  cleanupOldFiles
};
