import { useEffect, useState, useRef } from "react";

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
  const [lastAction, setLastAction] = useState(null); // "yes" | "no"
  const [screen, setScreen] = useState("landing");
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [noCount, setNoCount] = useState(0);
  const [yesCount, setYesCount] = useState(0);
  const [question, setQuestion] = useState(
    "Will you be my better half? PLEASE",
  );
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);

  const [heartPos, setHeartPos] = useState({ x: 120, y: 70 });
  const [heartActive, setHeartActive] = useState(true);
  const [timer, setTimer] = useState(10);

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // TYPEWRITER

  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return; // 🚫 stop multiple runs
    hasRun.current = true;

    async function run() {
      await type("Assalam-o-alaikum 👋", setText1, 80);
      await sleep(500);
      await type(
        "Jazak Allah for giving me a chance to express my feelings ❤️",
        setText2,
        40,
      );
      await sleep(1500);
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
    setLastAction("no"); // ✅ track action
    setNoScale(1 + next * 0.2);
    setQuestion(cryTexts[Math.min(next - 1, 4)]);

    if (next >= 5) {
      setTimeout(() => setScreen("dead"), 800);
    }
  }

  function handleYes() {
    const next = yesCount + 1;
    setYesCount(next);
    setLastAction("yes"); // ✅ track action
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
          <p className="text-4xl text-gray-300">
            Actually I just want to ask you one question
          </p>
          <button
            onClick={() => setScreen("question")}
            className="px-8 py-3 bg-rose-600 rounded-full shadow-lg hover:scale-110 transition-all duration-300 text-2xl"
          >
            Please Click and lemme ask
          </button>
        </div>
      )}

      {/* QUESTION */}
      {screen === "question" && (
        <div className="text-center space-y-6 animate-fadeIn">
          <h2 className="text-5xl text-rose-400">{question}</h2>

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
          <div className="text-4xl">💀</div>
          <p className="text-gray-400 text-4xl">
            Okay... But i will wait my dead if you chnage your ming just
            reffresh i am here
          </p>
        </div>
      )}

      {/* HEART INTRO */}
      {screen === "heartIntro" && (
        <div className="text-center space-y-6 animate-fadeIn">
          <p className=" text-gray-300 text-4xl">
            Now Click on my heart to make a connection it will SHow next{" "}
          </p>
          <button
            onClick={() => setScreen("heart")}
            className="text-6xl hover:scale-125 transition-all duration-300"
          >
            Come jaaaana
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
          <p className="absolute top-6 left-1/2 -translate-x-1/2 text-gray-400 text-5xl">
            {heartActive
              ? `Catch me jaaana ${timer}s`
              : "acha acha karlen click ❤️"}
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
          <h2 className="text-6xl text-rose-400">
            Soo soory for past two days <br /> ho saky to maaf kar dyna
          </h2>
        </div>
      )}
    </div>
  );
}
