import sys
import logging
from pdf2docx import Converter

# Matikan logging dari pdf2docx agar output terminal lebih bersih
logging.getLogger('pdf2docx').setLevel(logging.ERROR)

def convert_pdf_to_docx(pdf_path, docx_path):
    try:
        # Konversi menggunakan pdf2docx untuk mempertahankan layout, gambar, dan tabel
        cv = Converter(pdf_path)
        # start=0, end=None: convert seluruh halaman
        cv.convert(docx_path, start=0, end=None)
        cv.close()
        print(f"Success: {docx_path}")
    except Exception as e:
        print(f"Error: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python pdf2word.py <input_pdf> <output_docx>")
        sys.exit(1)
        
    pdf_file = sys.argv[1]
    docx_file = sys.argv[2]
    
    convert_pdf_to_docx(pdf_file, docx_file)
