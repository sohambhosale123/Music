# Text Emotion Microservice (FastAPI)

## Setup

```
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --host 0.0.0.0 --port 8000
```

Health:

```
curl http://localhost:8000/health
```

Classify:

```
curl -X POST http://localhost:8000/classify \
  -H 'Content-Type: application/json' \
  -d '{"text":"Feeling calm and focused today"}'
```

## Config
- `config.json` holds the Hugging Face model name and `top_k`.

## Docker

```
docker build -t text-emotion:latest .
docker run -p 8000:8000 text-emotion:latest
```

## Call from Python

```
python infer_example.py
```

## Call from Node (fetch)

```js
// node >=18 has global fetch
const res = await fetch('http://localhost:8000/classify', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'happy and energetic for travel' })
});
const data = await res.json();
console.log(data);
```

```js
// If using node-fetch
import fetch from 'node-fetch';
```



