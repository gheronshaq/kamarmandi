/**
 * ============================================
 * MAIN APPLICATION CONTROLLER
 * ============================================
 * 
 * This is the main entry point that coordinates all interactions.
 * 
 * ⚠️ LEARNING ZONE: You need to implement the event handlers marked with TODO
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 File Converter App Initialized');
  // Initialize the application
  initializeApp();
});

/**
 * Initialize application
 * This function is COMPLETE - it sets up all event listeners
 */
function initializeApp() {
  setupConversionTypeSelector();
  setupFileUploadEvents();
  setupConvertButton();
  setupRemoveFileButton();
}

/**
 * ========================================
 * COMPLETE: Conversion Type Selector
 * ========================================
 * This function is COMPLETE - no need to modify
 */
function setupConversionTypeSelector() {
  const options = document.querySelectorAll('.conversion-option');
  
  options.forEach(option => {
    option.addEventListener('click', () => {
      // Remove active class from all options
      options.forEach(opt => opt.classList.remove('active'));
      
      // Add active class to clicked option
      option.classList.add('active');
      
      // Update conversion type in FileHandler
      const conversionType = option.dataset.conversion;
      FileHandler.setConversionType(conversionType);
      
      // Update file input accept attribute
      const fileInput = document.getElementById('fileInput');
      if (conversionType === 'pdf-to-word') {
        fileInput.accept = '.pdf';
      } else {
        fileInput.accept = '.docx,.doc';
      }
      
      // Reset UI if file was selected
      if (FileHandler.currentFile) {
        handleRemoveFile();
      }
    });
  });
}

/**
 * ========================================
 * TODO #4: IMPLEMENT FILE UPLOAD EVENTS
 * ========================================
 * 
 * This function should set up THREE types of file upload interactions:
 * 1. Click on upload area to browse files
 * 2. Drag and drop files
 * 3. File input change event
 * 
 * REQUIREMENTS:
 * - Click on upload area should trigger file input click
 * - Drag over should add visual feedback (drag-over class)
 * - Drop should handle the dropped file
 * - File input change should handle selected file
 * 
 * HINTS:
 * - Use uploadArea.addEventListener('click', ...) for click
 * - Use uploadArea.addEventListener('dragover', ...) for drag over
 * - Use uploadArea.addEventListener('dragleave', ...) for drag leave
 * - Use uploadArea.addEventListener('drop', ...) for drop
 * - Use fileInput.addEventListener('change', ...) for file selection
 * - Call handleFileSelect(file) when file is selected
 * - Remember to preventDefault() on drag events
 * 
 * DOM ELEMENTS AVAILABLE:
 * - UI.elements.uploadArea
 * - UI.elements.fileInput
 */
function setupFileUploadEvents() {
  const uploadArea = UI.elements.uploadArea;
  const fileInput = UI.elements.fileInput;
  
  // CLICK EVENT: Klik area upload → buka dialog pilih file
  uploadArea.addEventListener('click', () => {
    // Panggil .click() pada fileInput untuk membuka dialog file browser
    fileInput.click();
  });
  
  // TODO: Implement dragover event - add 'drag-over' class and prevent default
  // uploadArea.addEventListener('dragover', (e) => {
    uploadArea.addEventListener('dragover', (e) =>{
      e.preventDefault();
      uploadArea.classList.add('drag-over');
    })
  // });
  
  // TODO: Implement dragleave event - remove 'drag-over' class
  uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
  });
  
  // DROP EVENT: File dilepas ke area upload
  uploadArea.addEventListener('drop', (e) => {
    // Cegah browser membuka file secara langsung
    e.preventDefault();

    // Hapus class visual drag
    uploadArea.classList.remove('drag-over');

    // Ambil file pertama dari data yang di-drop
    // e.dataTransfer.files adalah array file yang di-drag
    const file = e.dataTransfer.files[0];

    // Kirim file ke handler
    handleFileSelect(file);
  });
  
  // TODO: Implement file input change event
  fileInput.addEventListener('change', (e) => {
    // Get file from e.target.files[0]
    const file = e.target.files[0];
    // Call handleFileSelect(file)
    handleFileSelect(file);
  });
  
  console.log('TODO: Implement file upload events');
}

/**
 * ========================================
 * TODO #5: IMPLEMENT FILE SELECT HANDLER
 * ========================================
 * 
 * This function should handle when a file is selected (via click or drag-drop).
 * 
 * REQUIREMENTS:
 * - Validate the file using FileHandler.validateFile()
 * - If valid: store file and show file info
 * - If invalid: show error message
 * 
 * HINTS:
 * - Call FileHandler.validateFile(file) to check if valid
 * - If valid:
 *   - Call FileHandler.setCurrentFile(file)
 *   - Call UI.showFileInfo(file.name, file.size)
 * - If invalid:
 *   - Call UI.showError('Invalid file type or size')
 * 
 * @param {File} file - The selected file
 */
function handleFileSelect(file) {
  // TODO: Implement file selection handling
  if (!file) return;
  const isValid = FileHandler.validateFile(file);

  if (isValid){
    FileHandler.setCurrentFile(file);
    UI.showFileInfo(file.name, file.size);
    }else{
    UI.showError('Invalid File Type or Size');
  }
}




/**
 * ========================================
 * TODO #6: IMPLEMENT CONVERT BUTTON
 * ========================================
 * 
 * This function should handle the conversion process when convert button is clicked.
 * 
 * REQUIREMENTS:
 * - Check if file exists
 * - Show progress indicator
 * - Upload file to backend
 * - Handle successful conversion
 * - Handle errors
 * 
 * HINTS:
 * - Check FileHandler.currentFile
 * - Call UI.showProgress(0, 'Starting conversion...')
 * - Use try-catch for error handling
 * - Call FileHandler.uploadFile(file) - this returns a Promise
 * - Update progress during conversion
 * - On success: show result section
 * - On error: show error message
 * - Store converted file blob for download
 */
function setupConvertButton() {
  const convertButton = UI.elements.convertButton;
  let convertedFileBlob = null;
  let convertedFileName = null;
  
  convertButton.addEventListener('click', async () => {
    // TODO: Implement conversion process
    if (!FileHandler.currentFile){
      UI.showError('Please select a file first');
      return;
    }
    UI.hideError()
    UI.hideResult()

    UI.showProgress(0, 'Starting conversion...');
    UI.disableConvertButton();

    try {
      UI.showProgress(50, 'Converting...');

      const result = await FileHandler.uploadFile(FileHandler.currentFile);

      convertedFileBlob = result.blob;
      convertedFileName = result.filename;

      UI.showProgress(100, 'Complete!');

      setTimeout(() => {
        UI.hideProgress();
        UI.showResult();
      }, 500);

    } catch (error) {
      console.error('Conversion error:', error);
      UI.showError(error.message);
      UI.hideProgress();

    } finally {
      UI.enableConvertButton();
    }
  });

  
  
  // ========================================
  // TODO #7: IMPLEMENT DOWNLOAD BUTTON
  // ========================================
  // 
  // This should trigger download of the converted file
  // 
  // HINTS:
  // - Check if convertedFileBlob exists
  // - Call FileHandler.downloadFile(convertedFileBlob, convertedFileName)
  
  const downloadButton = UI.elements.downloadButton;
  downloadButton.addEventListener('click', () => {
    
    if (!convertedFileBlob){
      UI.showError('Please convert a file first');
      return;
    }

    FileHandler.downloadFile(convertedFileBlob, convertedFileName);
    // TODO: Implement download functionality
    
    // Example structure:
    // 1. Check if convertedFileBlob exists
    // 2. Call FileHandler.downloadFile(convertedFileBlob, convertedFileName)
    
    console.log('TODO: Implement download button handler');
  });
}

/**
 * ========================================
 * COMPLETE: Remove File Button
 * ========================================
 * This function is COMPLETE - no need to modify
 */
function setupRemoveFileButton() {
  const removeButton = UI.elements.removeFile;
  
  removeButton.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent triggering upload area click
    handleRemoveFile();
  });
}

/**
 * ========================================
 * COMPLETE: Handle Remove File
 * ========================================
 * This function is COMPLETE - no need to modify
 */
function handleRemoveFile() {
  // Clear file input
  UI.elements.fileInput.value = '';
  
  // Clear current file in FileHandler
  FileHandler.clearCurrentFile();
  
  // Reset UI
  UI.resetUI();
}
