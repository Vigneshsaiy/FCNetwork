import pandas as pd
import io

def read_file(file):
    # file can be a path (str or Path) or an UploadFile-like object
    if hasattr(file, "file"):
        # file is UploadFile-like
        file.file.seek(0)
        contents = file.file.read()
        file.file.seek(0)
        return pd.read_excel(io.BytesIO(contents))
    else:
        # file is path string or Path
        # pandas can directly read from path
        return pd.read_excel(file)
