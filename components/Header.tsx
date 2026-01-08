import Image from "next/image";

export default function Header() {
  return (
    <div className="flex justify-between">
      <div className="flex items-center gap-2.5">
        <Image
          src={"/images/logo-small.svg"}
          width={32}
          height={32}
          alt="Logo"
        />
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold">Typing Speed Test</h1>
          <p className="text-neutral-400 text-[12px] font-bold">
            Type as fast as you can in 60 seconds
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 text-[18px]">
        <Image
          src={"/images/icon-personal-best.svg"}
          width={20}
          height={18}
          alt="Personal Best"
        />
        <h4 className="text-neutral-400">
          Personal best: <span className="text-white">92 WPM</span>
        </h4>
      </div>
    </div>
  );
}
