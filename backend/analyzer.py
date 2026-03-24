import ast
from typing import List

def analyze_code(code: str) -> List[str]:
    """
    Analyze Python code using AST to detect common issues.
    
    Args:
        code: Python source code as string
        
    Returns:
        List of issue descriptions as strings
    """
    issues = []
    
    try:
        tree = ast.parse(code)
    except SyntaxError as e:
        return [f"Syntax error: {e}"]
    
    for node in ast.walk(tree):
        # Check for empty functions
        if isinstance(node, ast.FunctionDef):
            # Check if function body is empty (only contains pass or docstring)
            if len(node.body) == 1:
                if isinstance(node.body[0], ast.Pass):
                    issues.append(f"Function '{node.name}' at line {node.lineno} is empty (contains only 'pass')")
                elif isinstance(node.body[0], ast.Expr) and isinstance(node.body[0].value, ast.Str):
                    issues.append(f"Function '{node.name}' at line {node.lineno} is empty (contains only docstring)")
            elif len(node.body) == 0:
                issues.append(f"Function '{node.name}' at line {node.lineno} is completely empty")
            
            # Check for functions with too many arguments
            args_count = len(node.args.args)
            if args_count > 5:
                issues.append(f"Function '{node.name}' at line {node.lineno} has too many arguments ({args_count} > 5)")
    
    return issues