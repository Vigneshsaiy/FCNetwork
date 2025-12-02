import json
from pathlib import Path

FILE_LIST_PATH = Path("upload/uploaded_files.json")
RECENT_SEARCHES = Path("upload/recent_searches.json")

def load_uploaded_files():
    if not FILE_LIST_PATH.exists():
        return []
    with open(FILE_LIST_PATH, "r", encoding="utf-8") as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []

def save_uploaded_files(file_list):
    FILE_LIST_PATH.parent.mkdir(exist_ok=True)  # ensure dir exists
    with open(FILE_LIST_PATH, "w", encoding="utf-8") as f:
        json.dump(file_list, f, indent=2)

def load_recent_searches():
    if not RECENT_SEARCHES.exists(): return []
    try:
        return json.loads(RECENT_SEARCHES.read_text(encoding="utf-8"))
    except Exception:
        return []

def save_recent_searches(list_):
    RECENT_SEARCHES.write_text(json.dumps(list_, indent=2), encoding="utf-8")