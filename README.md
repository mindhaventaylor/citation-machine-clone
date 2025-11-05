https://agent.minimax.io/chat?id=330741934162280
myclioapp@gmail.com 


# Citation Machine Clone - Grammar & Plagiarism Checker


A comprehensive web application that replicates the functionality of Citation Machine's Grammar and Plagiarism checker, built with Next.js 14, TypeScript, and modern UI components.

## 🚀 Features

### Core Functionality
- **Grammar Checking**: Advanced grammar analysis with detailed suggestions and error categorization
- **Plagiarism Detection**: Similarity scanning with percentage-based scoring and source identification
- **Citation Formatting**: Support for multiple academic citation styles including:
  - APA (7th Edition)
  - MLA (8th Edition)
  - Chicago (17th Edition)
  - Harvard Referencing
  - IEEE
  - **ISBN Barcode Format** (as requested)

### Advanced Features
- **Multiple Input Methods**: Direct text input, file upload (.txt, .pdf, .doc, .docx)
- **Real-time Analysis**: Instant feedback on text quality and originality
- **Visual Results Display**: Intuitive dashboard with severity-based color coding
- **Modern UI/UX**: Responsive design with gradient backgrounds and professional styling
- **Mock Backend**: JSON-based data storage for quick development and testing

### 🎨 Visual Enhancements
- **Professional Hero Section**: Large, engaging header with academic imagery and modern typography
- **Enhanced Card Design**: Each section features custom background imagery and overlay effects
- **Improved Iconography**: High-quality, relevant images for each tool (grammar, plagiarism, citations)
- **University Campus Background**: Subtle background imagery in main content area
- **Professional Footer**: Feature showcase with professional icons and gradient backgrounds
- **Enhanced CTA Buttons**: Modern styling with backdrop blur effects and hover animations

## 🛠️ Technology Stack

- **Frontend**: Next.js 14 with React 18 and TypeScript
- **Styling**: Tailwind CSS with custom gradients and animations
- **UI Components**: Radix UI primitives for accessibility
- **Icons**: Lucide React for consistent iconography
- **Build Tool**: Next.js built-in build system

## 📁 Project Structure

```
citation-machine-clone/
├── app/                          # Next.js 14 App Router
│   ├── api/                      # API Routes (Mock Backend)
│   │   ├── grammar/             # Grammar analysis endpoint
│   │   ├── plagiarism/          # Plagiarism detection endpoint
│   │   ├── citation/            # Citation generation endpoint
│   │   └── upload/              # File upload handling
│   ├── globals.css              # Global styles and Tailwind config
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Main application page
├── components/
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── tabs.tsx
│   │   └── ...
│   └── citation-manager.tsx     # Citation generation component
├── lib/
│   ├── data/                    # Mock data storage
│   │   ├── grammar-rules.json   # Grammar checking rules
│   │   └── citation-formats.json # Citation format templates
│   └── utils.ts                 # Utility functions
├── public/
│   └── imgs/                    # Application images and assets
└── next.config.js               # Next.js configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📖 API Documentation

### Grammar Analysis API
- **Endpoint**: `POST /api/grammar`
- **Payload**: `{ "text": "string" }`
- **Response**: Detailed grammar issues with suggestions and severity levels

### Plagiarism Detection API
- **Endpoint**: `POST /api/plagiarism`
- **Payload**: `{ "text": "string" }`
- **Response**: Similarity score and potential plagiarism matches

### Citation Generation API
- **Endpoint**: `POST /api/citation`
- **Payload**:
  ```json
  {
    "sourceType": "book|journal|website|...",
    "citationStyle": "apa|mla|chicago|...",
    "sourceData": {
      "authors": "string",
      "title": "string",
      "publisher": "string",
      "year": "string"
    }
  }
  ```
- **Response**: Formatted citation string

### File Upload API
- **Endpoint**: `POST /api/upload`
- **Payload**: FormData with file
- **Response**: Extracted text content from uploaded document

## 🎨 UI Components

### Key Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern Aesthetics**: Gradient backgrounds and glassmorphism effects
- **Accessibility**: Built with Radix UI for full accessibility support
- **Visual Feedback**: Real-time loading states and error handling

### Color Scheme
- **Primary**: Blue gradient (#667eea to #764ba2)
- **Grammar**: Green theme (#10b981)
- **Plagiarism**: Orange/Red theme (#f59e0b)
- **Citations**: Purple theme (#8b5cf6)

## 📝 Usage Guide

### Grammar Checking
1. Enter text in the input area or upload a document
2. Click "Check Grammar" to analyze
3. Review identified issues with severity levels
4. Follow suggested corrections

### Plagiarism Detection
1. Enter text for originality checking
2. Click "Check Plagiarism" to scan
3. Review similarity score and potential matches
4. Address highlighted sections

### Citation Generation
1. Navigate to the "Citations" tab
2. Select source type and citation style
3. Enter source information
4. Generate formatted citations
5. Copy or download results

## 🔧 Mock Backend Details

The application uses a JSON-based mock backend for development:
- **Grammar Rules**: Pattern-based detection with configurable severity
- **Citation Formats**: Template-driven generation for multiple styles
- **Plagiarism Simulation**: Algorithm-based similarity scoring

This approach allows for immediate development and testing without external dependencies.

## 🎯 Key Achievements

✅ **Complete Feature Parity**: All core Citation Machine functionality
✅ **Enhanced UI/UX**: Modern, responsive design with visual enhancements
✅ **Multiple Citation Formats**: Including ISBN barcode format as requested
✅ **Mock Backend**: Full API implementation with realistic responses
✅ **Image Integration**: Professional visual assets throughout the application
✅ **TypeScript**: Full type safety and modern development practices

## 🔮 Future Enhancements

- Integration with real grammar checking APIs (Grammarly API, LanguageTool)
- Implementation of actual plagiarism databases
- PDF export functionality for analysis results
- User authentication and saved analysis history
- Advanced citation style customization
- Mobile app development with React Native

## 📄 License

This project is created for educational and demonstration purposes. Please ensure compliance with relevant terms of service when using with production APIs.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

---

**Note**: This is a clone/recreation of the Citation Machine interface and functionality for educational purposes. All grammar rules and plagiarism detection are simulated using mock data.