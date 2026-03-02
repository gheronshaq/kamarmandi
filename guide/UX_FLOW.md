# UX Flow - User Experience Journey

## 🎯 User Goals

1. **Primary Goal**: Convert a file from one format to another quickly and easily
2. **Secondary Goal**: Understand the conversion process and status
3. **Tertiary Goal**: Download the converted file

## 🗺️ User Journey Map

### 1️⃣ Landing State

**What the user sees**:
- Clean, minimal interface
- Clear title: "File Converter"
- Subtitle explaining functionality
- Two conversion options (PDF→Word, Word→PDF)
- Large upload area with drag & drop hint
- Disabled convert button

**User actions available**:
- Select conversion type
- Click upload area to browse files
- Drag and drop a file

**Visual feedback**:
- Active conversion type is highlighted
- Upload area has hover effect

---

### 2️⃣ Conversion Type Selection

**User action**: Click on conversion type option

**Visual feedback**:
- Clicked option gets active styling (border color, background tint)
- Previous active option returns to normal state
- File input accept attribute updates

**State changes**:
- Conversion type stored in application
- If file was already selected, it's cleared (type mismatch prevention)

---

### 3️⃣ File Selection

**User can select file via**:
1. Click upload area → File browser opens
2. Drag file over upload area → Drop to select

**Drag & Drop Flow**:
```
Drag Over → Upload area highlights (border color, background)
Drop → Upload area returns to normal
     → File validation occurs
```

**Click Flow**:
```
Click Upload Area → File browser opens
Select File → File validation occurs
```

---

### 4️⃣ File Validation

**Validation checks**:
1. File type matches conversion type
2. File size is under 10MB

**Success Path**:
- File info card appears showing:
  - File icon
  - File name
  - File size (formatted)
  - Remove button (X)
- Convert button becomes enabled
- Button text changes to "Convert File"

**Error Path**:
- Error message appears (red background)
- Message explains the issue:
  - "Invalid file type. Please upload a PDF file."
  - "File too large. Maximum size is 10MB."
- Error auto-dismisses after 5 seconds
- Upload area remains ready for new file

---

### 5️⃣ File Removal (Optional)

**User action**: Click X button on file info card

**Visual feedback**:
- File info card disappears
- Convert button becomes disabled
- Button text returns to "Select a file to convert"
- Upload area returns to initial state

---

### 6️⃣ Conversion Process

**User action**: Click "Convert File" button

**Process flow**:
```
Click Convert
  ↓
Button disabled
  ↓
Progress bar appears (0%)
  ↓
"Starting conversion..." text
  ↓
Progress updates to 50%
  ↓
"Converting..." text
  ↓
File uploaded to backend
  ↓
Backend processes file
  ↓
Progress updates to 100%
  ↓
"Complete!" text
  ↓
Progress bar hides (after delay)
  ↓
Success section appears
```

**Visual feedback during conversion**:
1. Convert button disabled (prevents double-click)
2. Progress bar visible with animated fill
3. Progress text updates
4. User cannot interact with upload area

**Error handling**:
- If conversion fails:
  - Progress bar hides
  - Error message appears
  - Convert button re-enables
  - User can try again

---

### 7️⃣ Conversion Success

**What the user sees**:
- Green success card appears with:
  - Success icon (✅)
  - "Conversion successful!" message
  - "Download File" button (green)

**User action**: Click "Download File"

**Visual feedback**:
- Browser download starts automatically
- File saves to user's download folder
- Success card remains visible

---

### 8️⃣ Post-Download State

**User can**:
1. Convert another file (select new file)
2. Remove current file and start over
3. Download the same file again

**State persistence**:
- Converted file blob stored in memory
- Can download multiple times
- Selecting new file clears previous conversion

---

## 🔄 State Diagram

```
[Initial State]
    ↓
[Conversion Type Selected]
    ↓
[File Selected] ←→ [File Removed]
    ↓
[Converting] → [Error] → [File Selected]
    ↓
[Conversion Complete]
    ↓
[File Downloaded]
    ↓
[Ready for New Conversion]
```

## 🎨 Visual States

### Upload Area States

1. **Default**: Dashed border, light background
2. **Hover**: Primary color border, tinted background
3. **Drag Over**: Primary border, stronger tint, slight scale
4. **File Selected**: Normal state (file info shown separately)

### Convert Button States

1. **Disabled**: Gray, low opacity, no hover effect
2. **Enabled**: Primary color, shadow, hover lift effect
3. **Active/Converting**: Disabled appearance during process

### Progress Indicator States

1. **Hidden**: Not visible initially
2. **Active**: Visible with animated progress bar
3. **Complete**: 100% filled, brief display before hiding

## ⚠️ Error States

### File Validation Errors

**Invalid File Type**:
- Message: "Invalid file type. Please upload a [expected type]."
- Color: Red background, red border
- Duration: 5 seconds auto-dismiss

**File Too Large**:
- Message: "File too large. Maximum size is 10MB."
- Color: Red background, red border
- Duration: 5 seconds auto-dismiss

### Conversion Errors

**Network Error**:
- Message: "Network error. Please check your connection."
- Appears in error message area
- Convert button re-enables

**Server Error**:
- Message: "Conversion failed. Please try again."
- Appears in error message area
- Convert button re-enables

**Unsupported Content**:
- Message: "This file cannot be converted. It may be corrupted or empty."
- Appears in error message area
- Convert button re-enables

## 📱 Mobile Considerations

**Touch Interactions**:
- Larger tap targets (minimum 44x44px)
- No hover states (use active states instead)
- Drag & drop may not work (click to browse is primary)

**Layout Adjustments**:
- Conversion options stack vertically
- Reduced padding on cards
- Smaller font sizes
- Full-width buttons

## ♿ Accessibility Flow

**Keyboard Navigation**:
1. Tab to conversion type options
2. Enter/Space to select
3. Tab to upload area
4. Enter/Space to open file browser
5. Tab to convert button
6. Enter to convert
7. Tab to download button
8. Enter to download

**Screen Reader Announcements**:
- "Conversion type selected: PDF to Word"
- "File selected: document.pdf, 2.5 MB"
- "Converting file, please wait"
- "Conversion successful. Download button available"

## 🎯 Success Metrics

**Good UX Indicators**:
- User completes conversion in under 30 seconds
- No confusion about which file type to upload
- Clear understanding of conversion progress
- Successful file download on first attempt

**Pain Points to Avoid**:
- Unclear file type requirements
- No feedback during conversion
- Difficult to find download button
- Errors without clear explanation
