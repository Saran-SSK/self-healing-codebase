import subprocess
import os
from typing import Optional

def run_tests() -> str:
    """
    Run pytest using subprocess and capture output.
    
    Returns:
        Test output as string
    """
    try:
        # Get the project root directory (one level up from backend)
        project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        tests_dir = os.path.join(project_root, 'tests')
        
        # Run pytest on the tests directory from project root with PYTHONPATH
        env = {**os.environ, "PYTHONPATH": project_root}
        result = subprocess.run(
            ['pytest', 'tests/', '-v'],
            cwd=project_root,
            capture_output=True,
            text=True,
            timeout=30,  # 30 second timeout
            env=env
        )
        
        # Combine stdout and stderr for complete output
        output = result.stdout
        if result.stderr:
            output += "\nSTDERR:\n" + result.stderr
            
        # Add return code info
        output += f"\nReturn code: {result.returncode}"
        
        return output
        
    except subprocess.TimeoutExpired:
        return "Tests timed out after 30 seconds"
    except FileNotFoundError:
        return "pytest not found. Please ensure pytest is installed"
    except Exception as e:
        return f"Error running tests: {str(e)}"
