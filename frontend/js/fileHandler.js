/**
 * ============================================
 * FILE HANDLER MODULE
 * ============================================
 * 
 * This module handles file operations including:
 * - File validation
 * - File upload to backend
 * - Download handling
 * 
 * ⚠️ LEARNING ZONE: You need to implement the functions marked with TODO
 */

const FileHandler = {

  // Current selected file
  currentFile: null,
  
  // Current conversion type ('pdf-to-word' or 'word-to-pdf')
  conversionType: 'pdf-to-word',

  /**
   * ========================================
   * TODO #1: IMPLEMENT FILE VALIDATION
   * ========================================
   * 
   * This function should validate if the uploaded file is correct for the selected conversion type.
   * 
   * REQUIREMENTS:
   * - For 'pdf-to-word': only accept .pdf files
   * - For 'word-to-pdf': only accept .docx or .doc files
   * - Check file size (max 10MB = 10 * 1024 * 1024 bytes)
   * 
   * HINTS:
   * - Use this.conversionType to check current conversion type
   * - Use file.name to get filename
   * - Use file.name.toLowerCase().endsWith('.pdf') to check extension
   * - Use file.size to check file size
   * - Return true if valid, false if invalid
   * 
   * @param {File} file - The file to validate
   * @returns {boolean} - True if valid, false otherwise
   */
  validateFile(file) {
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB dalam bytes

    // LANGKAH 1: Cek ukuran file
    // Jika file.size lebih besar dari MAX_SIZE, return false
    if (file.size > MAX_SIZE) {
      alert('File terlalu besar! Maksimal 10MB.');
      return false; // file tidak valid
    }

    // LANGKAH 2: Ambil nama file dalam huruf kecil semua
    // Petunjuk: gunakan file.name.toLowerCase()
    const fileName = file.name.toLowerCase();

    // LANGKAH 3: Cek ekstensi berdasarkan tipe konversi
    if (this.conversionType === 'pdf-to-word') {
      // Hanya boleh file .pdf
      // Petunjuk: gunakan fileName.endsWith('.pdf')
      if (!fileName.endsWith('.pdf')) {
        alert('Untuk PDF ke Word, upload file .pdf');
        return false;
      }
    } else if (this.conversionType === 'word-to-pdf') {
      // Boleh file .docx atau .doc
      const isDocx = fileName.endsWith('.docx');
      const isDoc  = fileName.endsWith('.doc'); // isi ekstensi yang satunya
      if (!isDocx && !isDoc) {
        alert('Untuk Word ke PDF, upload file .doc atau .docx');
        return false;
      }
    }

    // LANGKAH 4: Kalau semua lolos, return true (file valid)
    return true;
  },

  /**
   * ========================================
   * TODO #2: IMPLEMENT FILE UPLOAD
   * ========================================
   * 
   * This function should upload the file to the backend API and handle the response.
   * 
   * REQUIREMENTS:
   * - Create FormData and append the file
   * - Determine the correct API endpoint based on conversion type
   * - Send POST request using fetch()
   * - Handle response (blob for file download)
   * - Handle errors
   * 
   * API ENDPOINTS:
   * - PDF to Word: http://localhost:3000/api/convert/pdf-to-word
   * - Word to PDF: http://localhost:3000/api/convert/word-to-pdf
   * 
   * HINTS:
   * - Use FormData: const formData = new FormData(); formData.append('file', file);
   * - Use fetch() with method: 'POST' and body: formData
   * - Check response.ok before processing
   * - Use response.blob() to get file data
   * - Return the blob and filename
   * 
   * @param {File} file - The file to upload
   * @returns {Promise<{blob: Blob, filename: string}>} - The converted file blob and filename
   */
  async uploadFile(file) {
    // LANGKAH 1: Buat FormData dan masukkan file ke dalamnya
    // FormData = cara mengirim file lewat HTTP, seperti form upload di HTML
    const formData = new FormData();
    formData.append('file', file); // 'file' adalah nama field yang dibaca backend

    // LANGKAH 2: Tentukan URL endpoint berdasarkan tipe konversi
    // Petunjuk: gunakan if/else dengan this.conversionType
    let endpoint;
    if (this.conversionType === 'pdf-to-word') {
      endpoint = 'http://localhost:3000/api/convert/pdf-to-word';
    } else {
      endpoint = 'http://localhost:3000/api/convert/word-to-pdf';
    }

    // LANGKAH 3: Kirim request ke backend menggunakan fetch()
    // fetch() mengembalikan Promise, gunakan await untuk menunggu hasilnya
    const response = await fetch(endpoint, {
      method: 'POST', // Kita mengirim data, jadi gunakan method POST
      body: formData,     // Data yang dikirim adalah formData
    });

    // LANGKAH 4: Cek apakah response berhasil (status 200-299)
    // response.ok akan bernilai true jika sukses
    if (!response.ok) {
      let errorMsg = 'Konversi gagal di server';
      try {
        const errData = await response.json();
        if (errData.error) errorMsg = errData.error;
      } catch (e) {
        // Abaikan jika tidak ada pesan JSON
      }
      throw new Error(errorMsg);
    }

    // LANGKAH 5: Ambil isi file hasil konversi dalam bentuk Blob
    // Blob = Binary Large Object, yaitu data file mentah (bukan teks)
    const blob = await response.blob();

    // LANGKAH 6: Tentukan nama file hasil unduhan
    // Kita buat nama file otomatis berdasarkan nama file asli
    const originalName = file.name.replace(/\.[^.]+$/, ''); // hapus ekstensi lama
    const newExtension = this.conversionType === 'pdf-to-word' ? '.docx' : '.pdf';
    const filename = originalName + newExtension; // gabungkan nama + ekstensi baru

    // LANGKAH 7: Kembalikan blob dan filename sebagai objek
    return { blob, filename };
  },

  /**
   * ========================================
   * TODO #3: IMPLEMENT FILE DOWNLOAD
   * ========================================
   * 
   * This function should trigger a download of the converted file in the browser.
   * 
   * REQUIREMENTS:
   * - Create a temporary URL for the blob
   * - Create a temporary <a> element
   * - Trigger click to download
   * - Clean up the temporary URL
   * 
   * HINTS:
   * - Use URL.createObjectURL(blob) to create download URL
   * - Create <a> element: const link = document.createElement('a');
   * - Set link.href and link.download
   * - Use link.click() to trigger download
   * - Use URL.revokeObjectURL() to clean up
   * 
   * @param {Blob} blob - The file blob to download
   * @param {string} filename - The filename for download
   */
  downloadFile(blob, filename) {
    // LANGKAH 1: Buat URL sementara dari blob agar bisa diunduh
    // URL.createObjectURL() mengubah blob menjadi link yang bisa diklik
    const url = URL.createObjectURL(blob);

    // LANGKAH 2: Buat elemen <a> (link) secara programatik
    const link = document.createElement('a');

    // LANGKAH 3: Isi attribute href dan download pada link tersebut
    link.href = url;       // href = alamat file yang akan diunduh
    link.download = filename;  // download = nama file saat tersimpan di komputer

    // LANGKAH 4: Tambahkan link ke halaman, klik otomatis, lalu hapus
    document.body.appendChild(link);
    link.click(); // ini yang memicu unduhan
    document.body.removeChild(link);

    // LANGKAH 5: Hapus URL sementara untuk membersihkan memori
    URL.revokeObjectURL(url);
  },

  /**
   * ========================================
   * HELPER: Set conversion type
   * ========================================
   * This function is COMPLETE - no need to modify
   */
  setConversionType(type) {
    this.conversionType = type;
    console.log(`Conversion type set to: ${type}`);
  },

  /**
   * ========================================
   * HELPER: Set current file
   * ========================================
   * This function is COMPLETE - no need to modify
   */
  setCurrentFile(file) {
    this.currentFile = file;
  },

  /**
   * ========================================
   * HELPER: Clear current file
   * ========================================
   * This function is COMPLETE - no need to modify
   */
  clearCurrentFile() {
    this.currentFile = null;
  }

};

// Make FileHandler available globally
window.FileHandler = FileHandler;
