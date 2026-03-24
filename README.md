# LLM-Based Self-Healing Codebase System

A full-stack application that automatically analyzes, fixes, and validates Python code using AI-powered technology. This system combines static analysis, machine learning, and automated testing to create a self-healing codebase.

## 🚀 Features

- **🔍 Code Analysis**: Advanced AST-based static analysis to detect code issues
- **🤖 AI-Powered Fixes**: Intelligent code fixing using Groq's Llama 3 model
- **✅ Validation**: Automated testing with pytest to ensure fixes work correctly
- **📝 Explainability**: Detailed explanations of what was changed and why
- **🎨 Modern UI**: Clean, responsive React frontend with real-time feedback
- **🔒 Secure**: Environment variable management and no hardcoded secrets

## 🏗️ Architecture

```text
┌─────────────────┐    HTTP API    ┌─────────────────┐
│   React App     │ ◄──────────────► │   FastAPI       │
│   (Frontend)    │                │   (Backend)     │
└─────────────────┘                └─────────────────┘
         │                                 │
         │                                 │
         ▼                                 ▼
┌─────────────────┐                ┌─────────────────┐
│   File Upload   │                │   Groq API      │
│   & Display     │                │   (AI Model)    │
└─────────────────┘                └─────────────────┘
                                          │
                                          ▼
                                ┌─────────────────┐
                                │   Pytest        │
                                │   (Validation)  │
                                └─────────────────┘
```

## 🛠️ Tech Stack

### Backend

- **Python 3.8+**: Core programming language
- **FastAPI**: Modern, fast web framework for APIs
- **Groq**: AI model integration (Llama 3.1-8b-instant)
- **Pytest**: Automated testing framework
- **AST**: Python's Abstract Syntax Tree for code analysis

### Frontend

- **React 18**: Modern UI framework
- **Next.js 14**: Full-stack React framework
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library

### Infrastructure

- **Environment Variables**: Secure API key management
- **CORS**: Cross-origin resource sharing
- **File Upload**: Multipart form data handling

## 📋 Setup Instructions

### Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/self-healing-codebase.git
cd self-healing-codebase
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env and add your Groq API key:
# GROQ_API_KEY=your_actual_api_key_here

# Start the backend server
uvicorn app:app --reload
```

The backend will be available at `http://127.0.0.1:8000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🎯 Usage

1. **Upload a Python File**: Drag and drop or click to select a `.py` file
2. **Analyze Code**: Click "Analyze" to detect issues in your code
3. **Fix Issues**: Click "Fix" to apply AI-powered improvements
4. **Validate Changes**: Click "Validate" to run automated tests
5. **View Explanation**: Click "Explain" to understand what was changed

## 🔧 API Endpoints

- `GET /`: Health check endpoint
- `POST /analyze`: Analyze Python code for issues
- `POST /fix`: Apply AI-powered fixes to code
- `GET /validate`: Run automated tests
- `POST /explain`: Get explanations of code changes

## 🎨 Key Features

### AI Pipeline

- **Static Analysis**: AST-based code parsing
- **Issue Detection**: Identifies common code problems
- **AI Fixing**: Uses Llama 3 model for intelligent fixes
- **Validation**: Ensures fixes don't break functionality
- **Explanation**: Provides clear change descriptions

### Modular Design

- **Separation of Concerns**: Clear frontend/backend split
- **Reusable Components**: Modular React components
- **API-First**: Clean REST API design
- **Error Handling**: Graceful fallbacks and user feedback

### Validation Loop

- **Test Discovery**: Automatically finds and runs tests
- **Syntax Validation**: Ensures code is valid Python
- **Functional Testing**: Verifies fixes work correctly
- **Feedback Loop**: Reports test results to user

## 🌟 Highlights

- **Real AI Integration**: Uses state-of-the-art Llama 3 model
- **Beginner-Friendly**: Clean code with helpful comments
- **Production-Ready**: Secure, scalable, and well-documented
- **Modern Stack**: Latest frameworks and best practices
- **Comprehensive Testing**: Full validation pipeline
- **Responsive Design**: Works on all device sizes

## 🚀 Future Improvements

- **Multiple AI Models**: Support for different AI providers
- **Code Quality Metrics**: Add complexity and maintainability scores
- **Batch Processing**: Handle multiple files at once
- **Git Integration**: Direct repository analysis and fixing
- **Custom Rules**: User-defined fixing rules and patterns
- **Performance Optimization**: Caching and async processing
- **Advanced UI**: Code diff viewer and syntax highlighting
- **Export Options**: Download fixed code as zip or git patch

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.txt](LICENSE.txt) file for details.

## 🙏 Acknowledgments

- **Groq** for providing the AI inference API
- **FastAPI** for the excellent web framework
- **React** and **Next.js** for the modern frontend tools
- **Python** AST module for powerful code analysis

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub or contact the project maintainer.

---

## Built with ❤️ using modern AI and web technologies
