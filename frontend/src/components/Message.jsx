function Message({ msg }) {

  return (
    <div
      className={
        msg.sender === "user"
          ? "user-message"
          : "ai-message"
      }
    >
      {msg.text}
    </div>
  );
}

export default Message;