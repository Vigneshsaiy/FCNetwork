from pathlib import Path
import pandas as pd
from fastapi import UploadFile
from models.graph_cache import cache

UPLOAD_DIR = Path("upload")
UPLOAD_DIR.mkdir(exist_ok=True)

class Cache:
    last_uploaded_file = None
    dataset = None

cache = Cache()

from utils.file_manager import load_uploaded_files, save_uploaded_files

UPLOAD_DIR = Path("upload")
UPLOAD_DIR.mkdir(exist_ok=True)

def store_dataset(file: UploadFile):
    content = file.file.read()
    file.file.seek(0)

    file_location = UPLOAD_DIR / file.filename
    with open(file_location, "wb") as f:
        f.write(content)

    try:
        if file.filename.lower().endswith((".xlsx", ".xls")):
            df = pd.read_excel(file_location, engine='openpyxl')
        elif file.filename.lower().endswith(".csv"):
            df = pd.read_csv(file_location)
        else:
            return {"error": "Unsupported file type. Please upload .xlsx, .xls or .csv files only."}

        # Update cache
        cache.last_uploaded_file = file_location
        cache.dataset = df

        # Load existing list of files
        uploaded_files = load_uploaded_files()

        # Check if file already in list by path or name (avoid duplicates)
        file_entry = {"filename": file.filename, "filepath": str(file_location)}

        if file_entry not in uploaded_files:
            uploaded_files.append(file_entry)
            save_uploaded_files(uploaded_files)

        return {"message": "Dataset uploaded", "rows": len(df)}

    except Exception as e:
        return {"error": f"Failed to process file: {str(e)}"}


UPLOAD_DIR = Path("upload")
FIXED_PREVIEW_FILE = UPLOAD_DIR / "airlines_flights_data.csv"  # fixed file to preview

def preview(file_path):
    file_path = Path(file_path)

    if not file_path.exists():
        return {"error": f"Preview file '{file_path.name}' not found."}

    try:
        if file_path.suffix.lower() in [".xlsx", ".xls"]:
            df = pd.read_excel(file_path, engine='openpyxl')
        elif file_path.suffix.lower() == ".csv":
            df = pd.read_csv(file_path)
        else:
            return {"error": "Unsupported file type for preview"}

        # Return only first 10 rows as list of dicts
        return df.head(10).to_dict(orient="records")
    except Exception as e:
        return {"error": f"Failed to read file: {str(e)}"}
    
def get_files():
    try:
        files = load_uploaded_files()
        return {"files": files}
    except Exception as e:
        return {"error" : f"Failed"}

