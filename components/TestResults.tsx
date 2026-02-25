"use client";
import Image from "next/image";
import { VscDebugRestart } from "react-icons/vsc";
import { useCallback, useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { selectRecord, setRecord } from "@/features/recordSlice";

export default function TestResults({
  gameOver,
  wpm,
  accuracy,
  characters,
  errors,
  restart,
}: {
  gameOver: boolean;
  wpm: number;
  accuracy: number;
  characters: number;
  errors: number;
  restart: () => void;
}) {
  const dispatch = useAppDispatch();
  const record = useAppSelector(selectRecord);

  type ConfettiOptions = Parameters<typeof confetti>[0] & {
    colors?: string[];
    scalar?: number;
  };

  const spreadConfetti = useCallback(() => {
    const count = 500;
    const defaults = {
      origin: { y: 0.4 },
      colors: ["#f4dc71", "#4cd67a", "#d64c5a", "#1a7dff"],
    };

    function fire(particleRatio: number, opts: ConfettiOptions) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 386, startVelocity: 55 });
    fire(0.2, { spread: 400 });
    fire(0.35, { spread: 440, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 460, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 460, startVelocity: 45 });
  }, []);

  const [result, setResult] = useState<"completed" | "newRecord" | "first">(
    "completed",
  );

  useEffect(() => {
    if (record === 0) {
      setResult("first");
      dispatch(setRecord(wpm));
      localStorage.setItem("record", wpm.toString());
    } else if (wpm > record) {
      setResult("newRecord");
      dispatch(setRecord(wpm));
      localStorage.setItem("record", wpm.toString());
      spreadConfetti();
    }
  }, [dispatch, record, wpm, spreadConfetti]);

  return (
    <div>
      {gameOver && (
        <div className="flex flex-col w-full items-center gap-6 sm:gap-8">
          {result === "newRecord" ? (
            <Image
              src={"/images/icon-new-pb.svg"}
              alt="new pb"
              width={80}
              height={80}
            />
          ) : (
            <div className="completed">
              <Image
                className="completed"
                src={"/images/icon-completed.svg"}
                alt="completed"
                width={64}
                height={64}
              />
            </div>
          )}
          <div className="flex flex-col text-center">
            <h3 className="font-bold text-[40px]">
              {result === "first"
                ? "Baseline Established!"
                : result === "newRecord"
                  ? "High Score Smashed!"
                  : "Test Complete!"}
            </h3>
            <p className="text-neutral-400 text-xl">
              {result === "first"
                ? "You’ve set the bar. Now the real challenge begins—time to beat it."
                : result === "newRecord"
                  ? "You’re getting faster. That was incredible typing."
                  : "Solid run. Keep pushing to beat your high score."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 py-4 sm:py-8 w-full md:w-fit">
            <div className="flex flex-col w-full md:w-40 py-4 px-6 border border-neutral-700 rounded-lg">
              <span className="text-neutral-400 text-xl">WPM:</span>
              <span className="text-2xl font-bold">{wpm}</span>
            </div>

            <div className="flex flex-col w-full md:w-40 py-4 px-6 border border-neutral-700 rounded-lg">
              <span className="text-neutral-400 text-xl">Accuracy:</span>
              <span
                className={`text-2xl font-bold ${accuracy === 100 ? "text-green-500" : "text-red-500"}`}
              >
                {accuracy}%
              </span>
            </div>

            <div className="flex flex-col w-full md:w-40 py-4 px-6 border border-neutral-700 rounded-lg">
              <span className="text-neutral-400 text-xl">Characters:</span>
              <div className="flex text-2xl font-bold text-neutral-400">
                <span className="text-green-500">{characters}</span>/
                <span className="text-red-500">{errors}</span>
              </div>
            </div>
          </div>

          <button
            className="flex gap-2.5 p-4 cursor-pointer rounded-xl bg-neutral-50 items-center"
            onClick={() => {
              restart();
            }}
          >
            <span className="text-neutral-900 font-semibold text-xl">
              Go Again
            </span>
            <VscDebugRestart className="text-neutral-900 text-2xl" />
          </button>
        </div>
      )}
    </div>
  );
}
