import json
from typing import Dict

def predict_mood(features: Dict[str, float]) -> str:
    # Placeholder logic: choose mood based on simple heuristic
    energy = features.get('energy', 0.5)
    valence = features.get('valence', 0.5)
    if energy > 0.6 and valence > 0.6:
        return 'happy'
    if energy < 0.4 and valence < 0.4:
        return 'sad'
    return 'calm'

if __name__ == "__main__":
    sample = {"energy": 0.7, "valence": 0.8}
    print(json.dumps({"mood": predict_mood(sample)}))
