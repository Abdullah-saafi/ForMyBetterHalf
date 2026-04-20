import { useEffect, useState } from "react";

const cryEmojis = ["😢", "😭", "😭😭", "😭😭😭", "💀"];
const cryTexts = [
  "Why...?",
  "Please don't 😭",
  "This hurts 💔",
  "Last chance...",
  "Okay as you wish 💀",
];

const yesTexts = [
  "Are you sure? 😊",
  "Really sure? 😍",
  "100% sure? 💕",
  "Final answer? ❤️",
  "You made me happy 🥰",
];

export default function RomanticPage() {
  const [screen, setScreen] = useState("landing");
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [noCount, setNoCount] = useState(0);
  const [yesCount, setYesCount] = useState(0);
  const [question, setQuestion] = useState("Will you be my better half?");
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);

  const [heartPos, setHeartPos] = useState({ x: 120, y: 70 });
  const [heartActive, setHeartActive] = useState(true);
  const [timer, setTimer] = useState(10);

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // TYPEWRITER
  useEffect(() => {
    async function run() {
      await type("Hi 👋", setText1, 80);
      await sleep(300);
      await type("Thank you for clicking ❤️", setText2, 40);
      await sleep(600);
      setScreen("intro");
    }
    run();
  }, []);

  async function type(text, setter, speed) {
    setter("");
    for (let ch of text) {
      setter((prev) => prev + ch);
      await sleep(speed);
    }
  }

  // TIMER
  useEffect(() => {
    if (screen !== "heart" || !heartActive) return;

    if (timer <= 0) {
      setHeartActive(false);
      return;
    }

    const t = setTimeout(() => setTimer(timer - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, screen, heartActive]);

  // SMOOTH HEART ESCAPE (lerp movement)
  function handleMouseMove(e) {
    if (!heartActive) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const dx = mx - heartPos.x;
    const dy = my - heartPos.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    // if cursor comes near → BIG ESCAPE
    if (distance < 120) {
      const newX = Math.random() * (rect.width - 40);
      const newY = Math.random() * (rect.height - 40);

      setHeartPos({
        x: newX,
        y: newY,
      });
    }
  }
  function handleNo() {
    const next = noCount + 1;
    setNoCount(next);
    setNoScale(1 + next * 0.2);
    setQuestion(cryTexts[Math.min(next - 1, 4)]);

    if (next >= 5) {
      setTimeout(() => setScreen("dead"), 800);
    }
  }

  function handleYes() {
    const next = yesCount + 1;
    setYesCount(next);
    setYesScale(1 + next * 0.2);
    setQuestion(yesTexts[Math.min(next - 1, 4)]);

    if (next >= 5) {
      setTimeout(() => setScreen("heartIntro"), 800);
    }
  }

  const emojiSize = 40 + (noCount + yesCount) * 10;

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-rose-900 text-white font-serif overflow-hidden">
      {/* LANDING */}
      {screen === "landing" && (
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-rose-400 animate-fadeIn">
            {text1}
          </h1>
          <p className="text-gray-400 italic">{text2}</p>
        </div>
      )}

      {/* INTRO */}
      {screen === "intro" && (
        <div className="text-center space-y-6 animate-fadeIn">
          <p className="text-xl text-gray-300">
            Actually I just want to ask you one question
          </p>
          <button
            onClick={() => setScreen("question")}
            className="px-8 py-3 bg-rose-600 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
          >
            Please ❤️
          </button>
        </div>
      )}

      {/* QUESTION */}
      {screen === "question" && (
        <div className="text-center space-y-6 animate-fadeIn">
          <h2 className="text-3xl text-rose-400">{question}</h2>

          <div
            style={{ fontSize: `${emojiSize}px` }}
            className="transition-all duration-300"
          >
            {(noCount > 0 && cryEmojis[Math.min(noCount - 1, 4)]) ||
              (yesCount > 0 && "🥰")}
          </div>

          <div className="flex gap-8 justify-center mt-4">
            <button
              onClick={handleYes}
              style={{ transform: `scale(${yesScale})` }}
              className="px-8 py-3 bg-green-500 rounded-full shadow-xl transition-all duration-300"
            >
              Yes ❤️
            </button>

            <button
              onClick={handleNo}
              style={{ transform: `scale(${noScale})` }}
              className="px-8 py-3 bg-gray-700 rounded-full transition-all duration-300"
            >
              No
            </button>
          </div>
        </div>
      )}

      {/* DEAD */}
      {screen === "dead" && (
        <div className="text-center space-y-4 animate-fadeIn">
          <div className="text-7xl">💀</div>
          <p className="text-gray-400">Okay... as you wish</p>
        </div>
      )}

      {/* HEART INTRO */}
      {screen === "heartIntro" && (
        <div className="text-center space-y-6 animate-fadeIn">
          <p className="text-lg text-gray-300">
            Now Click on next❤️ to make a connection{" "}
          </p>
          <button
            onClick={() => setScreen("heart")}
            className="text-6xl hover:scale-125 transition-all duration-300"
          >
            ❤️
          </button>
        </div>
      )}

      {/* HEART GAME */}
      {/* HEART GAME */}
      {screen === "heart" && (
        <div
          onMouseMove={handleMouseMove}
          className="fixed inset-0 w-full h-full"
        >
          <p className="absolute top-6 left-1/2 -translate-x-1/2 text-gray-400">
            {heartActive ? `Catch me in ${timer}s` : "Now you can click ❤️"}
          </p>

          <div
            onClick={() => !heartActive && setScreen("final")}
            style={{ left: heartPos.x, top: heartPos.y }}
            className={`absolute text-5xl transition-all duration-200 ${
              heartActive
                ? "pointer-events-none"
                : "cursor-pointer hover:scale-125"
            }`}
          >
            ❤️
          </div>
        </div>
      )}

      {/* FINAL */}
      {screen === "final" && (
        <div className="text-center space-y-4 animate-fadeIn">
          <div className="text-7xl animate-pulse">❤️</div>
          <h2 className="text-3xl text-rose-400">I love you ❤️</h2>
        </div>
      )}
    </div>
  );
}
