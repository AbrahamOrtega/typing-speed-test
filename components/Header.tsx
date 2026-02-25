"use client";
import Image from "next/image";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { selectRecord, setRecord } from "@/features/recordSlice";

export default function Header() {
  const dispatch = useAppDispatch();
  const record = useAppSelector(selectRecord);

  useEffect(() => {
    const storedRecord = localStorage.getItem("record") ?? "0";
    dispatch(setRecord(parseInt(storedRecord)));
  }, [dispatch]);

  return (
    <div className="flex justify-between">
      <div className="flex items-center gap-2.5">
        <Image src="/images/logo-small.svg" width={32} height={32} alt="Logo" />
        <div className="sm:flex flex-col hidden">
          <h1 className="text-2xl font-bold">Typing Speed Test</h1>
          <p className="text-neutral-400 text-[12px] font-bold">
            Type as fast as you can in 60 seconds
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 text-[18px]">
        <Image
          src="/images/icon-personal-best.svg"
          width={20}
          height={18}
          alt="Personal Best"
        />
        <h4 className="flex text-neutral-400 gap-2">
          <span className="sm:flex hidden">Personal best:</span>
          <span className="sm:hidden flex">Best:</span>
          <span className="text-white">{record} WPM</span>
        </h4>
      </div>
    </div>
  );
}
