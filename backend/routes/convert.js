/**
 * Conversion Routes
 * 
 * Defines API endpoints for file conversion operations
 */

const express = require('express');
const router = express.Router();
const path = require('path');
const upload = require('../middleware/upload');
const { convertPdfToWord } = require('../services/pdfToWord');
const { convertWordToPdf } = require('../services/wordToPdf');
const { deleteFile, getFileExtension } = require('../utils/fileValidator');

// ============================================
// PDF TO WORD CONVERSION
// ============================================

router.post('/pdf-to-word', upload.single('file'), async (req, res, next) => {
  let inputPath = null;
  let outputPath = null;

  try {
    // Validate file upload
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }

    inputPath = req.file.path;
    const ext = getFileExtension(req.file.originalname);

    // Validate file type
    if (ext !== '.pdf') {
      deleteFile(inputPath);
      return res.status(400).json({
        success: false,
        error: 'Invalid file type. Please upload a PDF file.'
      });
    }

    // Generate output path
    const outputFilename = `${path.basename(req.file.filename, '.pdf')}.docx`;
    outputPath = path.join(path.dirname(inputPath), outputFilename);

    // Perform conversion
    await convertPdfToWord(inputPath, outputPath);

    // Send file to client
    res.download(outputPath, outputFilename, (err) => {
      // Cleanup files after download
      deleteFile(inputPath);
      deleteFile(outputPath);

      if (err) {
        console.error('Error sending file:', err);
        if (!res.headersSent) {
          next(err);
        }
      }
    });

  } catch (error) {
    // Cleanup on error
    if (inputPath) deleteFile(inputPath);
    if (outputPath) deleteFile(outputPath);
    
    next(error);
  }
});

// ============================================
// WORD TO PDF CONVERSION
// ============================================

router.post('/word-to-pdf', upload.single('file'), async (req, res, next) => {
  let inputPath = null;
  let outputPath = null;

  try {
    // Validate file upload
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }

    inputPath = req.file.path;
    const ext = getFileExtension(req.file.originalname);

    // Validate file type
    if (ext !== '.docx' && ext !== '.doc') {
      deleteFile(inputPath);
      return res.status(400).json({
        success: false,
        error: 'Invalid file type. Please upload a Word document (.docx or .doc).'
      });
    }

    // Generate output path
    const outputFilename = `${path.basename(req.file.filename, ext)}.pdf`;
    outputPath = path.join(path.dirname(inputPath), outputFilename);

    // Perform conversion
    await convertWordToPdf(inputPath, outputPath);

    // Send file to client
    res.download(outputPath, outputFilename, (err) => {
      // Cleanup files after download
      deleteFile(inputPath);
      deleteFile(outputPath);

      if (err) {
        console.error('Error sending file:', err);
        if (!res.headersSent) {
          next(err);
        }
      }
    });

  } catch (error) {
    // Cleanup on error
    if (inputPath) deleteFile(inputPath);
    if (outputPath) deleteFile(outputPath);
    
    next(error);
  }
});

module.exports = router;
