from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from together import Together
import os

# Load env
load_dotenv()

# Flask app
app = Flask(__name__)

# Enable CORS
CORS(app)

# Together AI Client
client = Together(
    api_key=os.getenv("TOGETHER_API_KEY")
)

# Home Route
@app.route("/")
def home():
    return "Together AI Backend Running"


# Chat Route
@app.route("/chat", methods=["POST"])
def chat():

    try:

        # Receive frontend data
        data = request.json

        user_text = data["message"]

        # AI Prompt
        prompt = f"""
        You are a friendly English speaking teacher.

        Your tasks:
        1. Correct grammar mistakes
        2. Reply positively
        3. Talk naturally
        4. Keep answers short and simple

        User sentence:
        {user_text}
        """

        # AI Response
        response = client.chat.completions.create(

            model="meta-llama/Llama-3.3-70B-Instruct-Turbo-Free",

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        ai_reply = (
            response
            .choices[0]
            .message
            .content
        )

        # Return response
        return jsonify({

            "success": True,

            "user_text": user_text,

            "ai_reply": ai_reply

        })

    except Exception as e:

        return jsonify({

            "success": False,

            "error": str(e)

        })


# Run app
if __name__ == "__main__":
    app.run(debug=True)