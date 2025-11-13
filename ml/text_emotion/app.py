from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any
import json
import os

from transformers import pipeline

app = FastAPI(title="Text Emotion Classifier", version="0.1.0")

class ClassifyRequest(BaseModel):
	text: str

class LabelScore(BaseModel):
	label: str
	score: float

class ClassifyResponse(BaseModel):
	labels: List[LabelScore]

CONFIG_PATH = os.path.join(os.path.dirname(__file__), 'config.json')
with open(CONFIG_PATH, 'r') as f:
	CONFIG = json.load(f)

_model_name = CONFIG.get('model_name', 'distilbert-base-uncased-finetuned-sst-2-english')
_top_k = int(CONFIG.get('top_k', 3))

_classifier = pipeline('text-classification', model=_model_name, top_k=_top_k, truncation=True)

@app.post('/classify', response_model=ClassifyResponse)
async def classify(payload: ClassifyRequest) -> Any:
	result = _classifier(payload.text, top_k=_top_k)
	# transformers may return list of dicts or list[list[dict]] depending on top_k usage
	items: List[Dict[str, Any]]
	if isinstance(result, list) and result and isinstance(result[0], dict):
		items = result  # type: ignore
	else:
		items = result[0]  # type: ignore
	# normalize labels (optional simple mapping)
	normalized = []
	for r in items[:_top_k]:
		lbl = r.get('label', '').lower()
		if lbl == 'neutral':
			lbl = 'calm'
		score = float(r.get('score', 0.0))
		normalized.append({ 'label': lbl, 'score': round(score, 4) })
	return { 'labels': normalized }

@app.get('/health')
async def health():
	return { 'status': 'ok', 'model': _model_name }



