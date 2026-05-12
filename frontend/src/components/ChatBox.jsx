import Message from "./Message";

function ChatBox() {

  const messages = [
    {
      sender: "user",
      text: "Hello AI"
    },
    {
      sender: "ai",
      text: "Hello! How are you?"
    }
  ];

  return (
    <div className="chat-box">

      {messages.map((msg, index) => (
        <Message key={index} msg={msg} />
      ))}

    </div>
  );
}

export default ChatBox;