# File Converter - Project Overview

## 📋 Project Description

A professional web-based file converter that allows users to convert between PDF and Word (DOCX) formats. The project features a minimalistic, modern design with a focus on usability and clean UX.

## 🎯 Project Goals

- **Learning Focus**: This project is designed as a learning template for frontend development
- **Complete Backend**: Fully functional Node.js backend ready to use
- **Frontend Base**: Structured frontend template with clear TODO markers for implementation
- **Professional Design**: Modern, minimalistic UI with excellent UX

## 🏗️ Architecture

### Backend (Complete ✅)

**Technology**: Node.js + Express

**Structure**:
```
backend/
├── server.js              - Main Express server
├── routes/
│   └── convert.js         - API endpoints for conversion
├── services/
│   ├── pdfToWord.js       - PDF → Word conversion logic
│   └── wordToPdf.js       - Word → PDF conversion logic
├── middleware/
│   ├── upload.js          - File upload handling (Multer)
│   └── errorHandler.js    - Global error handling
└── utils/
    └── fileValidator.js   - File validation utilities
```

**Key Features**:
- File upload with validation (max 10MB)
- PDF to Word conversion using `pdf-parse` and `docx`
- Word to PDF conversion using `mammoth` and `pdfkit`
- Automatic file cleanup
- Comprehensive error handling
- CORS enabled for frontend communication

**API Endpoints**:
- `POST /api/convert/pdf-to-word` - Convert PDF to Word
- `POST /api/convert/word-to-pdf` - Convert Word to PDF
- `GET /api/health` - Health check endpoint

### Frontend (Base Template 📝)

**Technology**: Vanilla HTML, CSS, JavaScript

**Structure**:
```
frontend/
├── index.html           - Complete HTML structure
├── css/
│   ├── variables.css    - Design system tokens
│   ├── base.css         - Reset & base styles
│   └── main.css         - Component styles
└── js/
    ├── ui.js            - UI controller (COMPLETE ✅)
    ├── fileHandler.js   - File operations (TODO 📝)
    └── app.js           - Main app logic (TODO 📝)
```

**What's Complete**:
- ✅ Full HTML structure with semantic markup
- ✅ Complete CSS design system
- ✅ All component styling
- ✅ Mobile responsive layout
- ✅ UI controller with all update functions

**What You Need to Implement** (7 TODOs):
1. File validation logic
2. File upload to backend
3. File download handling
4. Drag & drop events
5. File selection handling
6. Convert button logic
7. Download button logic

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to backend directory**:
```bash
cd backend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the server**:
```bash
npm start
```

The server will start on `http://localhost:3000`

4. **Open the application**:
Open your browser and go to `http://localhost:3000`

## 📚 Learning Path

Follow this order to implement the frontend:

1. **Phase 1**: Read and understand the complete code (HTML, CSS, ui.js)
2. **Phase 2**: Implement file validation (TODO #1 in fileHandler.js)
3. **Phase 3**: Implement drag & drop (TODO #4 in app.js)
4. **Phase 4**: Implement file selection (TODO #5 in app.js)
5. **Phase 5**: Implement file upload (TODO #2 in fileHandler.js)
6. **Phase 6**: Implement conversion (TODO #6 in app.js)
7. **Phase 7**: Implement download (TODO #3 in fileHandler.js, TODO #7 in app.js)

Each TODO has detailed comments explaining:
- What needs to be implemented
- Requirements and hints
- Example structure
- Relevant APIs and methods

## 🎨 Design System

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for complete design specifications.

**Quick Reference**:
- Primary Color: `#6366f1` (Indigo)
- Font: Inter (Google Fonts)
- Border Radius: 8-16px (rounded cards)
- Shadows: Soft, layered shadows
- Spacing: 8px base unit

## 📖 Additional Documentation

- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) - Complete design specifications
- [UX_FLOW.md](./UX_FLOW.md) - User experience flow and interactions
- [FRONTEND_GUIDE.md](./FRONTEND_GUIDE.md) - Detailed frontend learning guide
- [ENHANCEMENTS.md](./ENHANCEMENTS.md) - Portfolio-level enhancement ideas

## 🔧 Technologies Used

### Backend
- **Express** - Web framework
- **Multer** - File upload handling
- **pdf-parse** - PDF text extraction
- **docx** - Word document creation
- **mammoth** - Word document parsing
- **pdfkit** - PDF generation

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **Vanilla JavaScript** - No frameworks, pure JS

## 📝 License

MIT License - Feel free to use this project for learning and portfolio purposes.

## 🤝 Contributing

This is a learning project. Feel free to:
- Implement the TODOs
- Add new features
- Improve the design
- Optimize the code

## 📞 Support

If you encounter issues:
1. Check the browser console for errors
2. Check the backend terminal for server logs
3. Verify all dependencies are installed
4. Ensure the backend server is running

## 🎓 Learning Resources

- [MDN Web Docs](https://developer.mozilla.org/) - JavaScript, HTML, CSS reference
- [Express.js Documentation](https://expressjs.com/) - Backend framework
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) - For API calls
- [FormData API](https://developer.mozilla.org/en-US/docs/Web/API/FormData) - For file uploads
