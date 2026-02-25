"use client";
import { useEffect, useState, useRef } from "react";
import data from "../data.json";
import Image from "next/image";
import RenderInputUser from "./RenderInputUser";
import TestResults from "./TestResults";
import DifficultMode from "./DifficultMode";
type Difficulty = "easy" | "medium" | "hard";
type Mode = "timed" | "passage";

export default function TypingSpeedTest() {
  const [mode, setMode] = useState<Mode>("timed");
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [text, setText] = useState(() => {
    const list = data[difficulty];
    const randomIndex = Math.floor(Math.random() * list.length);
    return list[randomIndex].text;
  });
  const [time, setTime] = useState<number>(60);
  const [playing, setPlaying] = useState(false);
  const [input, setInput] = useState("");
  const [accuracy, setAccuracy] = useState(100);
  const [gameOver, setGameOver] = useState(false);
  const [errors, setErrors] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const randomText = (difficulty: Difficulty) => {
    const list = data[difficulty];
    if (!list || list.length === 0) {
      setText("");
      return;
    }
    const randomIndex = Math.floor(Math.random() * list.length);
    setText(list[randomIndex].text);
  };

  const startTest = () => {
    setInput("");
    randomText(difficulty);
    if (mode === "timed") {
      setTime(60);
    } else {
      setTime(0);
    }
    setPlaying(true);
  };

  const restart = () => {
    clearInterval(intervalRef.current!);
    intervalRef.current = null;
    setPlaying(false);
    setGameOver(false);
    setInput("");
    setAccuracy(100);
    setErrors(0);
    if (mode === "timed") {
      setTime(60);
    } else {
      setTime(0);
    }
    randomText(difficulty);
  };

  const endGame = () => {
    clearInterval(intervalRef.current!);
    intervalRef.current = null;
    setPlaying(false);
    setGameOver(true);
  };

  useEffect(() => {
    if (!playing) return;
    if (mode === "passage") {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          if (prev === 3600) {
            clearInterval(intervalRef.current!);
            intervalRef.current = null;
            setPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
      return;
    } else {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            intervalRef.current = null;
            setPlaying(false);
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      clearInterval(intervalRef.current!);
      intervalRef.current = null;
    };
  }, [playing, mode]);

  const changeDifficult = (difficulty: Difficulty) => {
    if (playing) return;
    setDifficulty(difficulty);
    randomText(difficulty);
  };

  const changeMode = (mode: Mode) => {
    if (playing) return;
    setMode(mode);
    if (mode === "timed") {
      setTime(60);
    } else {
      setTime(0);
    }
  };

  const calculateWpm = () => {
    if (mode === "passage")
      return Math.round(((input.length - errors) / 5) * (60 / time)) || 0;
    else
      return (
        Math.round(((input.length - errors) / 5) * (60 / (60 - time))) || 0
      );
  };

  useEffect(() => {
    if (!playing || !input) return;
    let incorrect = 0;
    input.split("").forEach((char, index) => {
      if (char !== text[index]) {
        incorrect++;
      }
    });
    setAccuracy(Math.round(100 - (incorrect * 100) / input.length));
    setErrors(incorrect);
    if (input.length === text.length) endGame();
  }, [playing, input, text]);

  return (
    <div>
      {!gameOver ? (
        <div className="flex flex-col">
          {/* Score and options */}
          <div className="flex flex-col xl:flex-row gap-4 xl:gap-0 justify-between items-start xl:items-center">
            <div className="flex gap-6 items-center">
              <p className="flex flex-col sm:flex-row text-center text-[20px] text-neutral-400">
                <span>WPM:</span>
                <span className="text-white text-2xl sm:ml-3 font-bold">
                  {calculateWpm()}
                </span>
              </p>
              <div className="flex w-0.5 h-14 sm:h-6 bg-neutral-700" />
              <p className="flex flex-col sm:flex-row text-center text-[20px] text-neutral-400">
                <span>Accuracy:</span>
                <span
                  className={`${accuracy === 100 && playing ? "text-green-500" : accuracy < 100 ? "text-red-500" : "text-white"} text-2xl sm:ml-3 font-bold`}
                >
                  {accuracy}%
                </span>
              </p>
              <div className="flex w-0.5 h-14 sm:h-6 bg-neutral-700" />
              <p className="flex flex-col sm:flex-row text-center text-[20px] text-neutral-400">
                <span>Time:</span>
                <span
                  className={`${time < 60 ? "text-yellow-400" : "text-white"}`}
                >
                  {parseInt(
                    (time / 60).toLocaleString("en-US", {
                      minimumIntegerDigits: 1,
                      useGrouping: false,
                    }),
                  )}
                  :
                  {(time % 60).toLocaleString("en-US", {
                    minimumIntegerDigits: 2,
                    useGrouping: false,
                  })}
                </span>
              </p>
            </div>

            {/* Dificult and Mode */}
            <DifficultMode
              difficulty={difficulty}
              changeDifficult={changeDifficult}
              mode={mode}
              changeMode={changeMode}
            />
          </div>

          <div className="flex w-full h-px mt-4 mb-8 bg-neutral-700" />

          <div className="flex relative">
            <div
              className={`relative text-[32px] sm:text-[40px] leading-relaxed tracking-[0.4px] break-all ${playing ? "blur-none" : "blur-sm"}`}
            >
              <RenderText text={text} />
              <RenderInputUser
                className="absolute inset-0"
                userInput={input}
                text={text}
                playing={playing}
              />
            </div>
            {!playing && !gameOver && (
              <div
                className="flex flex-col absolute z-10 w-full h-full gap-5 items-center justify-center"
                onClick={startTest}
              >
                <button className="rounded-lg bg-blue-600 px-6 py-4 text-[20px] text-white font-semibold">
                  Start Typing Test
                </button>
                <p className="text-[20px] text-white font-semibold">
                  Or click the text and start typing
                </p>
              </div>
            )}
          </div>

          {playing && (
            <div className="flex flex-col w-full items-center mt-16 border-t border-neutral-700 pt-8">
              <input
                onBlur={(e) => e.target.focus()}
                autoFocus
                className="w-0 h-0"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                className="flex p-4 gap-2.5 bg-neutral-800 rounded-xl"
                onClick={restart}
              >
                <span className="text-[20px] font-semibold">Restart Test</span>
                <Image
                  src={"/images/icon-restart.svg"}
                  width={20}
                  height={20}
                  alt="Restart"
                />
              </button>
            </div>
          )}
        </div>
      ) : (
        <TestResults
          gameOver={gameOver}
          wpm={calculateWpm()}
          accuracy={accuracy}
          characters={input.length - errors}
          errors={errors}
          restart={restart}
        />
      )}
    </div>
  );
}

const RenderText = ({ text }: { text: string }) => {
  return (
    <div className="text-neutral-400 whitespace-pre-wrap wrap-break-word">
      {text.split("").map((char, index) =>
        char === "\n" ? (
          <br key={index} />
        ) : (
          <span key={index}>{char}</span>
        )
      )}
    </div>
  );
};
