import { useState } from "react";

function MicButton() {

  const [isListening, setIsListening] =
    useState(false);

  const startListening = () => {

    // Browser Speech Recognition
    const recognition =
      new window.webkitSpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = false;

    recognition.interimResults = false;

    // Start listening
    recognition.start();

    setIsListening(true);

    // When speech detected
    recognition.onresult = async (event) => {

      // User spoken text
      const transcript =
        event.results[0][0].transcript;

      console.log("User Said:", transcript);

      try {

        // Send text to Flask backend
        const response = await fetch(
          "http://127.0.0.1:5000/chat",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              message: transcript,
            }),
          }
        );

        // Convert response to JSON
        const data = await response.json();

        console.log(data);

        // Success response
        if (data.success) {

          alert(
            "You Said:\n" +
            data.user_text +
            "\n\nAI Reply:\n" +
            data.ai_reply
          );

          // AI Voice Reply
          const speech =
            new SpeechSynthesisUtterance(
              data.ai_reply
            );

          speech.lang = "en-US";

          speech.rate = 1;

          speech.pitch = 1;

          speech.volume = 1;

          speechSynthesis.speak(speech);

        } else {

          // Backend error
          alert(
            "Backend Error:\n" +
            data.error
          );

        }

      } catch (error) {

        console.log(error);

        alert("Server Connection Error");

      }

      setIsListening(false);

    };

    // Speech recognition error
    recognition.onerror = (event) => {

      console.log(event.error);

      alert(
        "Speech Recognition Error"
      );

      setIsListening(false);

    };
  };

  return (

    <button
      className="mic-btn"
      onClick={startListening}
    >

      {isListening
        ? "🎙 Listening..."
        : "🎤 Start Speaking"}

    </button>

  );
}

export default MicButton;