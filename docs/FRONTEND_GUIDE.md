# Frontend Learning Guide

## 🎓 Welcome!

This guide will help you implement the frontend functionality step-by-step. The HTML and CSS are complete, and the UI controller is ready. Your job is to implement the 7 TODO sections in the JavaScript files.

## 📚 Prerequisites

Before starting, you should understand:
- Basic JavaScript (variables, functions, conditionals)
- DOM manipulation (querySelector, addEventListener)
- Async/await and Promises
- Basic HTTP concepts (POST requests, responses)

## 🗺️ Implementation Roadmap

### Phase 1: Understanding the Foundation (30 minutes)

**Goal**: Understand what's already built

**Tasks**:
1. Open `index.html` and read through the structure
2. Open `css/main.css` and see how components are styled
3. Open `js/ui.js` and understand all available UI functions
4. Run the backend server and open the app in browser

**Key Concepts**:
- The HTML structure uses semantic elements
- CSS uses custom properties (variables) for consistency
- UI module provides all visual update functions
- You'll CALL these UI functions from your code

---

### Phase 2: File Validation (TODO #1) - 30 minutes

**Location**: `js/fileHandler.js` → `validateFile()` function

**What to implement**:
A function that checks if the selected file is valid for conversion.

**Requirements**:
1. Check if file size is under 10MB (10 * 1024 * 1024 bytes)
2. Check if file extension matches conversion type:
   - For 'pdf-to-word': only accept `.pdf`
   - For 'word-to-pdf': only accept `.docx` or `.doc`

**JavaScript Concepts to Learn**:
- Accessing object properties (`file.size`, `file.name`)
- String methods (`.toLowerCase()`, `.endsWith()`)
- Conditional statements (`if/else`)
- Comparison operators

**Example Code Structure**:
```javascript
validateFile(file) {
  // 1. Check file size
  const maxSize = 10 * 1024 * 1024; // 10MB in bytes
  if (file.size > maxSize) {
    return false;
  }
  
  // 2. Get file extension
  const fileName = file.name.toLowerCase();
  
  // 3. Check based on conversion type
  if (this.conversionType === 'pdf-to-word') {
    // Check if it's a PDF
    return fileName.endsWith('.pdf');
  } else {
    // Check if it's a Word document
    return fileName.endsWith('.docx') || fileName.endsWith('.doc');
  }
}
```

**Testing**:
1. Try uploading a PDF when PDF→Word is selected ✅
2. Try uploading a Word doc when Word→PDF is selected ✅
3. Try uploading wrong file type ❌ (should fail)
4. Try uploading a file larger than 10MB ❌ (should fail)

---

### Phase 3: Drag & Drop Events (TODO #4) - 45 minutes

**Location**: `js/app.js` → `setupFileUploadEvents()` function

**What to implement**:
Event listeners for drag-and-drop and click-to-browse functionality.

**Requirements**:
1. Click on upload area opens file browser
2. Dragging file over upload area shows visual feedback
3. Dropping file on upload area selects the file
4. Leaving drag area removes visual feedback

**JavaScript Concepts to Learn**:
- Event listeners (`addEventListener`)
- Event objects (`e.preventDefault()`, `e.dataTransfer`)
- DOM manipulation (`.classList.add()`, `.classList.remove()`)
- File API (`e.dataTransfer.files`, `e.target.files`)

**Implementation Steps**:

**Step 1: Click to browse**
```javascript
uploadArea.addEventListener('click', () => {
  fileInput.click(); // Trigger file input click
});
```

**Step 2: Drag over (show feedback)**
```javascript
uploadArea.addEventListener('dragover', (e) => {
  e.preventDefault(); // Required to allow drop
  uploadArea.classList.add('drag-over'); // Add visual feedback
});
```

**Step 3: Drag leave (remove feedback)**
```javascript
uploadArea.addEventListener('dragleave', () => {
  uploadArea.classList.remove('drag-over');
});
```

**Step 4: Drop (handle file)**
```javascript
uploadArea.addEventListener('drop', (e) => {
  e.preventDefault(); // Prevent browser from opening file
  uploadArea.classList.remove('drag-over');
  
  const file = e.dataTransfer.files[0]; // Get first dropped file
  if (file) {
    handleFileSelect(file); // Call file select handler
  }
});
```

**Step 5: File input change**
```javascript
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0]; // Get selected file
  if (file) {
    handleFileSelect(file);
  }
});
```

**Testing**:
1. Click upload area → file browser opens ✅
2. Drag file over → border and background change ✅
3. Drag away → visual feedback removed ✅
4. Drop file → file is selected ✅

---

### Phase 4: File Selection Handler (TODO #5) - 30 minutes

**Location**: `js/app.js` → `handleFileSelect()` function

**What to implement**:
Logic to handle when a file is selected (via click or drag-drop).

**Requirements**:
1. Validate the file
2. If valid: store file and show file info
3. If invalid: show error message

**JavaScript Concepts to Learn**:
- Calling functions from other modules
- Conditional logic
- Object methods

**Implementation**:
```javascript
function handleFileSelect(file) {
  // 1. Check if file exists
  if (!file) {
    return;
  }
  
  // 2. Validate file
  const isValid = FileHandler.validateFile(file);
  
  // 3. Handle based on validation result
  if (isValid) {
    // Store file
    FileHandler.setCurrentFile(file);
    
    // Show file info in UI
    UI.showFileInfo(file.name, file.size);
  } else {
    // Show error message
    UI.showError('Invalid file type or size. Please check requirements.');
  }
}
```

**Testing**:
1. Select valid PDF for PDF→Word ✅ (file info appears)
2. Select valid DOCX for Word→PDF ✅ (file info appears)
3. Select invalid file ❌ (error message appears)
4. Select file too large ❌ (error message appears)

---

### Phase 5: File Upload to Backend (TODO #2) - 60 minutes

**Location**: `js/fileHandler.js` → `uploadFile()` function

**What to implement**:
Upload file to backend API and receive converted file.

**Requirements**:
1. Create FormData with file
2. Determine correct API endpoint
3. Send POST request using fetch()
4. Handle response (blob)
5. Return blob and filename

**JavaScript Concepts to Learn**:
- FormData API
- Fetch API
- Async/await
- Blob handling
- Error handling with try-catch

**Implementation**:
```javascript
async uploadFile(file) {
  // 1. Create FormData
  const formData = new FormData();
  formData.append('file', file);
  
  // 2. Determine API endpoint
  let endpoint;
  if (this.conversionType === 'pdf-to-word') {
    endpoint = 'http://localhost:3000/api/convert/pdf-to-word';
  } else {
    endpoint = 'http://localhost:3000/api/convert/word-to-pdf';
  }
  
  // 3. Send POST request
  const response = await fetch(endpoint, {
    method: 'POST',
    body: formData
  });
  
  // 4. Check if response is ok
  if (!response.ok) {
    throw new Error('Conversion failed. Please try again.');
  }
  
  // 5. Get blob from response
  const blob = await response.blob();
  
  // 6. Generate filename
  const originalName = file.name.split('.')[0];
  let filename;
  if (this.conversionType === 'pdf-to-word') {
    filename = `${originalName}.docx`;
  } else {
    filename = `${originalName}.pdf`;
  }
  
  // 7. Return result
  return { blob, filename };
}
```

**Testing**:
1. Check browser Network tab to see POST request ✅
2. Verify request contains file data ✅
3. Verify response contains blob ✅
4. Test with both conversion types ✅

---

### Phase 6: Convert Button Logic (TODO #6) - 45 minutes

**Location**: `js/app.js` → `setupConvertButton()` function

**What to implement**:
Handle the conversion process when button is clicked.

**Requirements**:
1. Check if file exists
2. Show progress indicator
3. Upload file to backend
4. Handle success and errors
5. Store converted file for download

**JavaScript Concepts to Learn**:
- Async event handlers
- Try-catch-finally blocks
- setTimeout for delays
- Variable scope in closures

**Implementation**:
```javascript
convertButton.addEventListener('click', async () => {
  // 1. Check if file exists
  if (!FileHandler.currentFile) {
    return;
  }
  
  // 2. Reset UI
  UI.hideError();
  UI.hideResult();
  
  // 3. Show progress
  UI.showProgress(0, 'Starting conversion...');
  UI.disableConvertButton();
  
  try {
    // 4. Update progress
    UI.showProgress(50, 'Converting...');
    
    // 5. Upload file
    const result = await FileHandler.uploadFile(FileHandler.currentFile);
    
    // 6. Store result
    convertedFileBlob = result.blob;
    convertedFileName = result.filename;
    
    // 7. Update progress
    UI.showProgress(100, 'Complete!');
    
    // 8. Show result
    setTimeout(() => {
      UI.hideProgress();
      UI.showResult();
    }, 500);
    
  } catch (error) {
    // Handle errors
    console.error('Conversion error:', error);
    UI.showError(error.message);
    UI.hideProgress();
  } finally {
    // Re-enable button
    UI.enableConvertButton();
  }
});
```

**Testing**:
1. Click convert → progress bar appears ✅
2. Progress updates during conversion ✅
3. Success message appears on completion ✅
4. Error message appears if conversion fails ❌
5. Button re-enables after process ✅

---

### Phase 7: Download Functionality (TODO #3 & #7) - 30 minutes

**Location**: 
- `js/fileHandler.js` → `downloadFile()` function (TODO #3)
- `js/app.js` → Download button handler (TODO #7)

**What to implement**:
Trigger browser download of converted file.

**Requirements**:
1. Create temporary URL for blob
2. Create temporary link element
3. Trigger download
4. Clean up

**JavaScript Concepts to Learn**:
- URL.createObjectURL()
- DOM manipulation (createElement, appendChild, remove)
- URL.revokeObjectURL()

**Implementation (TODO #3)**:
```javascript
downloadFile(blob, filename) {
  // 1. Create object URL
  const url = URL.createObjectURL(blob);
  
  // 2. Create temporary link
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  
  // 3. Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // 4. Clean up
  URL.revokeObjectURL(url);
}
```

**Implementation (TODO #7)**:
```javascript
downloadButton.addEventListener('click', () => {
  if (convertedFileBlob && convertedFileName) {
    FileHandler.downloadFile(convertedFileBlob, convertedFileName);
  }
});
```

**Testing**:
1. Click download button → file downloads ✅
2. Downloaded file has correct name ✅
3. Downloaded file can be opened ✅
4. Can download multiple times ✅

---

## 🧪 Complete Testing Checklist

After implementing all TODOs:

### Functional Tests
- [ ] Select PDF→Word conversion type
- [ ] Upload PDF file via click
- [ ] Upload PDF file via drag-drop
- [ ] See file info displayed correctly
- [ ] Click convert button
- [ ] See progress indicator
- [ ] See success message
- [ ] Download converted Word file
- [ ] Open downloaded file successfully

- [ ] Select Word→PDF conversion type
- [ ] Upload DOCX file
- [ ] Convert to PDF
- [ ] Download PDF file
- [ ] Open downloaded file successfully

### Error Handling Tests
- [ ] Upload wrong file type → error message
- [ ] Upload file too large → error message
- [ ] Try to convert without selecting file → button disabled
- [ ] Simulate network error → error message

### UI/UX Tests
- [ ] Drag over upload area → visual feedback
- [ ] Remove selected file → UI resets
- [ ] Switch conversion type → file clears
- [ ] Mobile responsive → works on small screens

---

## 📖 JavaScript Concepts Reference

### FormData
```javascript
const formData = new FormData();
formData.append('file', fileObject);
```

### Fetch API
```javascript
const response = await fetch(url, {
  method: 'POST',
  body: formData
});
const blob = await response.blob();
```

### Event Listeners
```javascript
element.addEventListener('click', (e) => {
  // Handle click
});
```

### Async/Await
```javascript
async function myFunction() {
  try {
    const result = await someAsyncOperation();
    // Handle result
  } catch (error) {
    // Handle error
  }
}
```

### DOM Manipulation
```javascript
element.classList.add('class-name');
element.classList.remove('class-name');
const newElement = document.createElement('a');
```

---

## 🚀 Next Steps After Completion

1. **Test thoroughly** with different file types and sizes
2. **Add enhancements** from ENHANCEMENTS.md
3. **Optimize code** - refactor for better readability
4. **Add comments** explaining your implementation
5. **Deploy** to a hosting service (Vercel, Netlify)

## 💡 Tips for Success

1. **Read the comments** - They contain valuable hints
2. **Console.log everything** - Debug by logging values
3. **Test incrementally** - Don't implement everything at once
4. **Use browser DevTools** - Network tab, Console, Elements
5. **Don't be afraid to experiment** - Try different approaches
6. **Google is your friend** - Look up unfamiliar concepts

## 🆘 Common Issues & Solutions

**Issue**: Drag & drop not working
- **Solution**: Make sure you call `e.preventDefault()` on dragover

**Issue**: File upload returns error
- **Solution**: Check if backend server is running on port 3000

**Issue**: Download doesn't work
- **Solution**: Verify blob is not null and filename is set

**Issue**: Progress bar doesn't animate
- **Solution**: Check if you're updating the width style property

Good luck with your implementation! 🎉
