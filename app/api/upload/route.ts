import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import { join } from 'path';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      'text/plain',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'File type not supported. Please upload .txt, .pdf, .doc, or .docx files.' },
        { status: 400 }
      );
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10MB.' },
        { status: 400 }
      );
    }

    // Convert file to text
    const textContent = await extractTextFromFile(file);
    
    if (!textContent) {
      return NextResponse.json(
        { error: 'Could not extract text from file' },
        { status: 400 }
      );
    }

    // Save extracted text to temporary file for processing
    const tempFileName = `temp_${Date.now()}_${file.name}`;
    const tempFilePath = join('/tmp', tempFileName);
    
    try {
      await fs.writeFile(tempFilePath, textContent, 'utf8');
    } catch (writeError) {
      console.error('Error writing temp file:', writeError);
      // Continue even if we can't save the temp file
    }

    return NextResponse.json({
      success: true,
      filename: file.name,
      originalName: file.name,
      size: file.size,
      type: file.type,
      extractedText: textContent,
      wordCount: textContent.split(/\s+/).filter(word => word.length > 0).length,
      characterCount: textContent.length,
      uploadedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { error: 'Internal server error during file processing' },
      { status: 500 }
    );
  }
}

async function extractTextFromFile(file: File): Promise<string | null> {
  try {
    const buffer = await file.arrayBuffer();
    const arrayBuffer = buffer;
    const uint8Array = new Uint8Array(arrayBuffer);

    if (file.type === 'text/plain') {
      const decoder = new TextDecoder();
      return decoder.decode(uint8Array);
    }

    // For PDF and DOC files, we'll simulate text extraction
    // In a real implementation, you would use libraries like:
    // - pdf-parse for PDF files
    // - mammoth for DOC/DOCX files
    if (file.type === 'application/pdf') {
      // Simulate PDF text extraction
      return `[PDF Content Extracted from ${file.name}]\n\nThis is a simulated extraction of PDF content. In a real implementation, this would contain the actual text extracted from the PDF file.\n\nThe file "${file.name}" was successfully uploaded and processed. This represents where the PDF text extraction would occur using a library like pdf-parse.`;
    }

    if (file.type === 'application/msword' || 
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      // Simulate DOC/DOCX text extraction
      return `[Word Document Content Extracted from ${file.name}]\n\nThis is a simulated extraction of Word document content. In a real implementation, this would contain the actual text extracted from the DOC/DOCX file.\n\nThe document "${file.name}" was successfully uploaded and processed. This represents where the Word document text extraction would occur using a library like mammoth.`;
    }

    return null;
  } catch (error) {
    console.error('Text extraction error:', error);
    return null;
  }
}