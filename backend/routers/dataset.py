from fastapi import APIRouter, UploadFile
import pandas as pd
from services.dataset_service import store_dataset, preview,get_files

router = APIRouter(prefix="/dataset")

@router.post("/upload")
async def upload_dataset(file: UploadFile):
    return store_dataset(file)

@router.get("/preview")
async def preview_dataset(file_path:str):
    return preview(file_path)

@router.get("/get")
async def get_uploaded_files():
    return get_files()