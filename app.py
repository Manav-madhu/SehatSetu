from flask import Flask, request
from twilio.twiml.voice_response import VoiceResponse, Gather
import google.generativeai as genai
import os

app = Flask(__name__)

# Gemini setup
genai.configure(api_key="AIzaSyB7JdOLtb4aPnGnezWX2Z841Yzqg3TvvSg")
model = genai.GenerativeModel("gemini-3-flash-preview")

@app.route("/voice", methods=["POST"])
def voice():
    resp = VoiceResponse()

    gather = Gather(
        input="speech",
        action="http://hook.manavmadhu.space/process",
        method="POST",
        speech_timeout="auto",
        language="en-US"
    )

    gather.say(
        "Hi! I'm your AI assistant. What would you like to talk about?",
        voice="alice"
    )

    resp.append(gather)

    # If no input
    resp.say("I didn’t hear anything. Goodbye!", voice="alice")
    return str(resp)

@app.route("/process", methods=["POST"])
def process():
    user_text = request.form.get("SpeechResult", "")
    print(user_text)
    resp = VoiceResponse()

    if not user_text:
        resp.say("Sorry, I didn't catch that. Please try again.", voice="alice")
        resp.redirect("http://hook.manavmadhu.space/voice")
        return str(resp)

    try:
        gemini_reply = model.generate_content(f"""
You are a virtual doctor. Your task is to read the patient's description of symptoms provided in `user_text` and respond appropriately. Follow these rules:

1. Always try to give helpful advice for mild or moderate symptoms.
2. If the symptoms could indicate a severe or potentially dangerous condition (e.g., chest pain, difficulty breathing, severe bleeding, high fever, sudden weakness, loss of consciousness), you must tell the user to consult a real doctor immediately.
3. Your response should be clear, concise, and in plain language the patient can understand.
4. Never provide prescription medications or emergency medical procedures.
5. Example:
   - Input: "I have a mild headache and a little fever"
   - Output: "It sounds like a mild issue. Rest, drink fluids, and monitor your symptoms. If things worsen, please consult a doctor."
   - Input: "I am having chest pain and trouble breathing"
   - Output: "This could be serious. Please consult a doctor immediately."

Patient's symptoms: "{user_text}"
""").text
        print(gemini_reply)
    except Exception as e:
        print(e)
        gemini_reply = "Sorry, something went wrong."

    resp.say(gemini_reply, voice="alice")

    # Keep the conversation going
    gather = Gather(
        input="speech",
        action="http://hook.manavmadhu.space/process",
        method="POST",
        speech_timeout="auto"
    )
    gather.say("Anything else?", voice="alice")
    resp.append(gather)

    resp.say("Goodbye!", voice="alice")
    return str(resp)

if __name__ == "__main__":
    app.run(host='0.0.0.0',port=5000)

