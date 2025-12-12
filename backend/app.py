from flask import Flask, request, jsonify
from deep_translator import GoogleTranslator
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # enable CORS

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "")

    reply = f"You asked: {user_message}. Here is some basic farming advice!"

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)



