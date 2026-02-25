import Header from "@/components/Header";
import TypingSpeedTest from "@/components/TypingSpeedTest";

export default function Home() {
  return (
    <div className="flex flex-col p-4 sm:p-8 md:py-8 md:px-28 md:gap-16 gap-8">
      <Header />
      <TypingSpeedTest />
    </div>
  );
}
