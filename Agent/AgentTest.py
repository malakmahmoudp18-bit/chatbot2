import requests

response = requests.post(
    "http://127.0.0.1:11434/api/generate",
    json={
        "model": "qwen2.5:7b",
        "prompt": "Explain what an AI agent is in 3 bullet points.",
        "stream": False
    }
)

print(response.json()["response"])