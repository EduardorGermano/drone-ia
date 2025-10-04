from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
import numpy as np
from PIL import Image
import io
import os

app = FastAPI()

UPLOAD_FOLDER = "data"
MODEL_FOLDER = "models"

@app.post("/upload-image/")
def upload_image(file: UploadFile = File(...)):
    # Salva imagem
    file_location = os.path.join(UPLOAD_FOLDER, file.filename)
    with open(file_location, "wb") as f:
        f.write(file.file.read())
    return {"filename": file.filename, "message": "Imagem salva com sucesso."}

@app.post("/analyze-image/")
def analyze_image(file: UploadFile = File(...)):
    # Carrega imagem
    image_bytes = file.file.read()
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    np_image = np.array(image)
    # Simulação de análise IA
    result = {
        "detected_objects": ["Pessoa", "Carro"],
        "confidence": [0.95, 0.88],
        "message": "Análise simulada. Substitua pelo modelo real."
    }
    return JSONResponse(content=result)

@app.get("/health/")
def health():
    return {"status": "ok"}
