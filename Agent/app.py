
from flask import Flask, request, jsonify
from flask_cors import CORS
from AgentKnowledgeBase import ask

app = Flask(__name__)
CORS(app)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    question = data.get("question", "")

    if not question.strip():
        return jsonify({"answer": "Please enter a question."})

    answer = ask(question)

    return jsonify({"answer": answer})


if __name__ == "__main__":
    app.run(port=5000, debug=True)
