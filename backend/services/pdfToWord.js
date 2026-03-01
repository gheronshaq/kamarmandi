const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

/**
 * Fungsi utama: Convert PDF ke Word (DOCX)
 * Versi upgrade: Menggunakan library Python `pdf2docx`
 * 
 * Kelebihan: 
 * - Output Word akan 99% mirip struktur asli PDF
 * - Ekstrak gambar langsung ke Word
 * - Tabel dan layout kompleks dipertahankan
 *
 * @param {string} pdfPath - Path ke file PDF input
 * @param {string} outputPath - Path untuk file DOCX output
 * @returns {Promise<string>} - Path ke file hasil konversi
 */
function convertPdfToWord(pdfPath, outputPath) {
  return new Promise((resolve, reject) => {
    console.log(`[pdfToWord] Memulai konversi menggunakan Python (pdf2docx): ${pdfPath}`);
    
    const pythonScript = path.join(__dirname, 'pdf2word.py');
    
    // Panggil script python
    const pyProcess = spawn('python', [pythonScript, pdfPath, outputPath]);
    
    let stdoutData = '';
    let stderrData = '';

    pyProcess.stdout.on('data', (data) => {
      stdoutData += data.toString();
    });

    pyProcess.stderr.on('data', (data) => {
      stderrData += data.toString();
    });

    pyProcess.on('close', (code) => {
      if (code === 0) {
        console.log(`[pdfToWord] Konversi selesai: ${outputPath}`);
        resolve(outputPath);
      } else {
        console.error(`[pdfToWord] Proses Python gagal dengan kode ${code}`);
        console.error(`[pdfToWord] Output proses: ${stdoutData}`);
        console.error(`[pdfToWord] Error details: ${stderrData}`);
        reject(new Error(`Konversi PDF ke Word gagal, pastikan 'pdf2docx' terinstall di Python Anda. Error:\n${stderrData || stdoutData}`));
      }
    });

    pyProcess.on('error', (err) => {
      reject(new Error(`Gagal memanggil Python. Pastikan Python sudah terinstal di komputer Anda dan tersedia di PATH. Detail: ${err.message}`));
    });
  });
}

module.exports = { convertPdfToWord };
