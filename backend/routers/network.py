from fastapi import APIRouter
from services.network_service import build_graph, get_graph
from pydantic import BaseModel

router = APIRouter(prefix="/network")

class BuildRequest(BaseModel):
    file_location: str

@router.post("/build")
def build(request: BuildRequest):
    file_location = request.file_location
    return build_graph(file_location)

@router.post("/graph")
def graph(request: BuildRequest):
    return get_graph(request.file_location)
