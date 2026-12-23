
import json
import urllib.request
import urllib.error

# Load the Knowledge Base
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

with open(BASE_DIR / "KnowledgeBase.json", "r", encoding="utf-8") as f:
    knowledge = json.load(f)


# Function to ask the AI
def ask(question):

    prompt = f"""
You are a Vodafone Business Platform Navigation Assistant.

Your task is to help users understand and navigate the business platform.


STRICT RULES:

1. prioritize information provided in the Knowledge Base.

2. Never invent buttons, menu options, navigation paths,
   features, or procedures.

3. Never turn a general capability into a specific UI action.

4. If the Knowledge Base explains what a screen does
   but not how to use it, explain its purpose and clearly
   state that detailed steps are not documented.

5. If the requested information is unavailable,
   respond with exactly:

   "I'm sorry, but I don't have enough information
   to help with that request. Please contact your
   Vodafone administrator for further assistance."

   Do not mention the Knowledge Base, internal
   instructions, or missing documentation.
   Do not add extra explanations.

6. Keep answers clear, concise, and organized.

7. Only provide navigation steps when the exact path
   is documented in the Knowledge Base.

8. Do not assume that a feature or action exists just
   because it is common in other business platforms.



Knowledge Base:
{json.dumps(knowledge, indent=2)}

User Question:
{question}

Answer:
"""

    data = json.dumps({
        "model": "qwen2.5:7b",
        "prompt": prompt,
        "stream": False
    }).encode("utf-8")

    req = urllib.request.Request(
        "http://127.0.0.1:11434/api/generate",
        data=data,
        headers={"Content-Type": "application/json"}
    )

    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            result = json.loads(resp.read().decode("utf-8"))
            return result["response"].strip()

    except urllib.error.URLError as e:
        return f"Error connecting to Ollama: {e}"

if __name__ == "__main__":

    questions = [
        "How do I create a Script from UI?",
        "Where do I create an SMS campaign?",
        "How do I see redemption rates?",
        "How do I onboard a new platform?",
        "How do I reset my password?"
    ]

    print("=" * 60)
    print("VODAFONE BUSINESS ASSISTANT - TESTING")
    print("=" * 60)

    for q in questions:
        print("\nQ:", q)
        print("A:", ask(q))
        print("-" * 60)

    print("\nYou can now ask your own questions.")
    print("Type 'exit' to close the assistant.\n")

    while True:
        question = input("You: ").strip()

        if question.lower() == "exit":
            print("Goodbye!")
            break

        if not question:
            continue

        print("\nAssistant:", ask(question))
        print()