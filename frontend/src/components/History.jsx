function History() {

  const history = [
    "Introduction Conversation",
    "Restaurant Conversation",
    "Interview Practice"
  ];

  return (
    <div className="history">

      <h3>History</h3>

      {history.map((item, index) => (
        <p key={index}>{item}</p>
      ))}

    </div>
  );
}

export default History;