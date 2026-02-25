import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function DifficultMode({
  difficulty,
  changeDifficult,
  mode,
  changeMode,
}: {
  difficulty: string;
  changeDifficult: (difficulty: "easy" | "medium" | "hard") => void;
  mode: string;
  changeMode: (mode: "timed" | "passage") => void;
}) {
  const [hardDownOpen, setHardDownOpen] = useState(false);
  const [modeDownOpen, setModeDownOpen] = useState(false);

  return (
    <div className="flex flex-col w-full sm:w-fit">
      {/* Desktop */}
      <div className="gap-4 items-center hidden sm:flex">
        <div className="flex gap-1.5 items-center">
          <p className="text-[20px] text-neutral-400">Difficulty:</p>

          <div className="flex gap-1.5 items-center">
            <button
              className={`confButton ${
                difficulty === "easy" ? "activeButton" : "inactiveButton"
              }`}
              onClick={() => changeDifficult("easy")}
            >
              Easy
            </button>
            <button
              className={`confButton ${
                difficulty === "medium" ? "activeButton" : "inactiveButton"
              }`}
              onClick={() => changeDifficult("medium")}
            >
              Medium
            </button>
            <button
              className={`confButton ${
                difficulty === "hard" ? "activeButton" : "inactiveButton"
              }`}
              onClick={() => changeDifficult("hard")}
            >
              Hard
            </button>
          </div>
        </div>

        <div className="flex w-0.5 h-6 bg-neutral-700" />

        <div className="flex gap-1.5 items-center">
          <p className="text-[20px] text-neutral-400">Mode:</p>

          <div className="flex gap-1.5 items-center">
            <button
              className={`confButton ${
                mode === "timed" ? "activeButton" : "inactiveButton"
              }`}
              onClick={() => changeMode("timed")}
            >
              Timed (60s)
            </button>
            <button
              className={`confButton ${
                mode === "passage" ? "activeButton" : "inactiveButton"
              }`}
              onClick={() => changeMode("passage")}
            >
              Passage
            </button>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex w-full sm:hidden gap-2.5">
        <button
          className="flex relative w-full py-1.5 gap-2.5 rounded-lg border-2 border-neutral-500 justify-center items-center"
          onClick={() => setHardDownOpen(!hardDownOpen)}
        >
          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          <FaChevronDown />
          <div
            className={`flex flex-col w-full z-20 absolute top-0 translate-y-12 rounded-lg bg-neutral-800 ${hardDownOpen ? "flex" : "hidden"}`}
          >
            <div
              className="flex px-2.5 py-2 gap-3 items-center"
              onClick={() => {
                changeDifficult("easy");
                setHardDownOpen(false);
              }}
            >
              {difficulty === "easy" ? (
                <div className="w-4 h-4 p-[5px] bg-blue-500 rounded-full">
                  <div className="w-full h-full bg-black rounded-full" />
                </div>
              ) : (
                <div className="w-3.5 h-3.5 border-2 border-white rounded-full  " />
              )}
              <span>Easy</span>
            </div>
            <div className="flex w-full bg-neutral-700 h-0.5" />
            <div
              className="flex px-2.5 py-2 gap-3 items-center"
              onClick={() => {
                changeDifficult("medium");
                setHardDownOpen(false);
              }}
            >
              {difficulty === "medium" ? (
                <div className="w-4 h-4 p-[5px] bg-blue-500 rounded-full">
                  <div className="w-full h-full bg-black rounded-full" />
                </div>
              ) : (
                <div className="w-3.5 h-3.5 border-2 border-white rounded-full  " />
              )}
              <span>Medium</span>
            </div>
            <div className="flex w-full bg-neutral-700 h-0.5" />
            <div
              className="flex px-2.5 py-2 gap-3 items-center"
              onClick={() => {
                changeDifficult("hard");
                setHardDownOpen(false);
              }}
            >
              {difficulty === "hard" ? (
                <div className="w-4 h-4 p-[5px] bg-blue-500 rounded-full">
                  <div className="w-full h-full bg-black rounded-full" />
                </div>
              ) : (
                <div className="w-3.5 h-3.5 border-2 border-white rounded-full  " />
              )}
              <span>Hard</span>
            </div>
          </div>
        </button>
        <button
          className="flex relative w-full py-1.5 gap-2.5 rounded-lg border-2 border-neutral-500 justify-center items-center"
          onClick={() => setModeDownOpen(!modeDownOpen)}
        >
          {`${mode === "timed" ? "Timed (60s)" : "Passage"}`}
          <FaChevronDown />
          <div
            className={`flex flex-col w-full z-20 absolute top-0 translate-y-12 rounded-lg bg-neutral-800 ${modeDownOpen ? "flex" : "hidden"}`}
          >
            <div
              className="flex px-2.5 py-2 gap-3 items-center"
              onClick={() => {
                changeMode("timed");
                setModeDownOpen(false);
              }}
            >
              {mode === "timed" ? (
                <div className="w-4 h-4 p-[5px] bg-blue-500 rounded-full">
                  <div className="w-full h-full bg-black rounded-full" />
                </div>
              ) : (
                <div className="w-3.5 h-3.5 border-2 border-white rounded-full  " />
              )}
              <span>Timed (60s)</span>
            </div>
            <div className="flex w-full bg-neutral-700 h-0.5" />
            <div
              className="flex px-2.5 py-2 gap-3 items-center"
              onClick={() => {
                changeMode("passage");
                setModeDownOpen(false);
              }}
            >
              {mode === "passage" ? (
                <div className="w-4 h-4 p-[5px] bg-blue-500 rounded-full">
                  <div className="w-full h-full bg-black rounded-full" />
                </div>
              ) : (
                <div className="w-3.5 h-3.5 border-2 border-white rounded-full  " />
              )}
              <span>Passage</span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
