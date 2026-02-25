import Caret from "./Caret";

export default function RenderInputUser({
  userInput,
  text,
  className,
  playing,
}: {
  userInput: string;
  text: string;
  className?: string;
  playing: boolean;
}) {
  return (
    <div className={`${className} whitespace-pre-wrap wrap-break-word`}>
      {userInput.split("").map((char, index) => {
        if (text[index] === "\n") {
          return <br key={index} />;
        }
        if (char === text[index]) {
          return (
            <span key={index} className="text-green-500">
              {char}
            </span>
          );
        }
        if (text[index] === " ") {
          return (
            <span key={index} className="bg-red-500 rounded-sm opacity-50">
              {" "}
            </span>
          );
        }
        return (
          <span
            key={index}
            className="text-red-500 underline underline-offset-2 underline-red-500"
          >
            {text[index]}
          </span>
        );
      })}
      {playing && <Caret index={userInput.length} text={text} />}
    </div>
  );
}
