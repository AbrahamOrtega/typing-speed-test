export default function Caret({
  index,
  text,
}: {
  index: number;
  text: string;
}) {
  const char = text[index];
  const isNewline = char === "\n";
  const placeholder = char === undefined ? " " : char;

  return (
    <span
      className="inline-block text-transparent w-fit bg-neutral-50 rounded-sm align-baseline animate-[caret_0.8s_ease-in-out_infinite]"
      style={{ lineHeight: "100%" }}
      aria-hidden="true"
    >
      {isNewline ? " " : placeholder}
    </span>
  );
}
