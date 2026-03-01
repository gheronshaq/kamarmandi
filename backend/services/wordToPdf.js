/**
 * Word to PDF Conversion Service
 * 
 * Handles conversion from DOCX to PDF format
 * Uses mammoth to extract text from Word and pdfkit to create PDF
 */

const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');
const PDFDocument = require('pdfkit');

/**
 * Convert Word document to PDF
 * @param {string} docxPath - Path to input DOCX file
 * @param {string} outputPath - Path for output PDF file
 * @returns {Promise<string>} - Path to converted file
 */
async function convertWordToPdf(docxPath, outputPath) {
  try {
    console.log(`Starting Word to PDF conversion: ${docxPath}`);

    // Extract text from Word document
    const result = await mammoth.extractRawText({ path: docxPath });
    const text = result.value;

    if (!text || text.trim().length === 0) {
      throw new Error('No text content found in Word document.');
    }

    // Create PDF document
    const doc = new PDFDocument({
      size: 'A4',
      margins: {
        top: 72,
        bottom: 72,
        left: 72,
        right: 72
      }
    });

    // Pipe to file
    const writeStream = fs.createWriteStream(outputPath);
    doc.pipe(writeStream);

    // Add content to PDF
    doc.fontSize(12)
       .font('Helvetica')
       .text(text, {
         align: 'left',
         lineGap: 5
       });

    // Finalize PDF
    doc.end();

    // Wait for file to be written
    await new Promise((resolve, reject) => {
      writeStream.on('finish', resolve);
      writeStream.on('error', reject);
    });

    console.log(`Word to PDF conversion completed: ${outputPath}`);
    return outputPath;

  } catch (error) {
    console.error('Word to PDF conversion error:', error);
    throw new Error(`Failed to convert Word to PDF: ${error.message}`);
  }
}

module.exports = { convertWordToPdf };
