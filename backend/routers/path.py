from fastapi import APIRouter
from services.network_service import find_shortest_path

router = APIRouter(prefix="/route")

@router.get("/")
def find(file_location:str,source: str, destination: str):
    return find_shortest_path(file_location,source, destination)
