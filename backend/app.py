from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from analyzer import analyze_code
from fixer import fix_code
from validator import run_tests
from pydantic import BaseModel
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

class ExplainRequest(BaseModel):
    original_code: str
    fixed_code: str

@app.get("/")
def root():
    return {"message": "Backend is running"}

@app.post("/analyze")
async def analyze_endpoint(file: UploadFile = File(...)):
    code = (await file.read()).decode()
    issues = analyze_code(code)
    return {"issues": issues}

@app.post("/fix")
async def fix_endpoint(file: UploadFile = File(...)):
    code = (await file.read()).decode()
    fixed_code = fix_code(code)
    return {"fixed_code": fixed_code}

@app.get("/validate")
def validate():
    result = run_tests()
    return {"result": result}

@app.post("/explain")
async def explain_fix(request: ExplainRequest):
    """
    Generate explanation of what was changed in the code fix.
    """
    original = request.original_code
    fixed = request.fixed_code
    
    explanations = []
    
    # Check for AI enhancement header
    if "# AI-Enhanced Code Fix" in fixed:
        explanations.append("Applied AI-powered code enhancements for better readability and maintainability")
    
    # Check for empty function fixes
    if "Function appears to be empty" in fixed:
        explanations.append("Detected empty functions and added meaningful implementation suggestions")
    
    # Check for parameter warnings
    if "Too many parameters detected" in fixed:
        explanations.append("Identified functions with too many arguments and suggested refactoring into classes or dataclasses")
    
    # Check for variable naming suggestions
    if "Use descriptive variable names" in fixed:
        explanations.append("Improved variable naming by replacing temporary variables with descriptive names")
    
    # Check for logic improvements
    if "Consider using direct boolean expression" in fixed:
        explanations.append("Simplified conditional logic by using direct boolean expressions")
    
    # Check for TODO comments
    if "# TODO:" in fixed:
        explanations.append("Added TODO comments to mark areas needing further implementation")
    
    # Check for added return statements
    original_returns = original.count("return ")
    fixed_returns = fixed.count("return ")
    if fixed_returns > original_returns:
        explanations.append("Added appropriate return statements to functions")
    
    # Check for added comments
    original_comments = original.count("#")
    fixed_comments = fixed.count("#")
    if fixed_comments > original_comments:
        explanations.append(f"Enhanced code documentation with {fixed_comments - original_comments} new comments")
    
    # Check for refactoring suggestions
    if "Refactored logic:" in fixed:
        explanations.append("Provided refactoring suggestions for better code structure")
    
    # If no specific changes detected, provide general explanation
    if not explanations:
        if len(fixed) > len(original):
            explanations.append("Enhanced code with additional improvements and documentation")
        elif len(fixed) == len(original):
            explanations.append("Applied code formatting and minor improvements")
        else:
            explanations.append("Optimized code by removing unnecessary elements")
    
    # Add summary
    explanations.append("Summary: Code has been analyzed and improved with AI-powered suggestions")
    
    return {"explanation": "\n".join(f"• {exp}" for exp in explanations)}