"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
    });
  }, []);

  const goToSurprise = () => {
    router.push("/surprise");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-yellow-100 flex flex-col items-center justify-center p-4 text-center">
      <div className="bg-white bg-opacity-70 shadow-lg rounded-3xl p-6 md:p-10 max-w-full w-[90vw] sm:w-[80vw] md:w-[500px] lg:w-[600px]">
        <div className="flex justify-between">
          <span className="inline-block animate-bounce mr-2">🎉</span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-pink-600 mb-4 break-words">
            สุขสันต์วันเกิดต้าวอ้วนของเค้า
          </h1>
          <span className="inline-block animate-bounce ml-2">🎉</span>
        </div>

        <p className="text-base sm:text-lg text-gray-700 mb-6">
          เค้ามีของขวัญพิเศษให้ด้วยนะ 💝
        </p>
        <button
          onClick={goToSurprise}
          className="text-6xl sm:text-7xl hover:scale-110 transition-transform duration-300 animate-pulse"
          aria-label="เปิดของขวัญ"
        >
          🎁
        </button>
        <p className="mt-4 text-pink-500 text-sm italic">กดเลยน้าาา</p>
      </div>
    </main>
  );
}
