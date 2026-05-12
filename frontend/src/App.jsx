import "./App.css";
import ChatBox from "./components/ChatBox";
import MicButton from "./components/MicButton";
import CorrectionBox from "./components/CorrectionBox";
import SpeakingAnimation from "./components/SpeakingAnimation";
import History from "./components/History";

function App() {
  return (
    <div className="container">

      <h1>AI English Speaking Trainer</h1>

      <SpeakingAnimation />

      <ChatBox />

      <MicButton />

      <CorrectionBox />

      <History />

    </div>
  );
}

export default App;