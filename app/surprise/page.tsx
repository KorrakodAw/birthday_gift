"use client";

import { useEffect, useRef, useState } from "react";

const images: string[] = [
  "/birthday1.JPG",
  "/birthday2.JPG",
  "/birthday3.JPG",
  "/birthday5.JPG",
  "/birthday6.JPG",
  "/birthday7.JPG",
  "/birthday8.JPG",
  "/birthday9.JPG",
  "/birthday12.JPG",
];
const intervalTime = 5000; // 5 seconds

export default function SurprisePage() {
  const [current, setCurrent] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const next = () => setCurrent((prev) => (prev + 1) % images.length);
    const interval = setInterval(next, intervalTime);

    audioRef.current?.play().catch(() => {
      console.warn("Autoplay may be blocked by the browser.");
    });

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 via-pink-100 to-pink-200 flex flex-col items-center justify-center p-6 text-center">
      <div className="flex justify-center items-center mb-6">
        <span className="inline-block animate-bounce mr-2">💖</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-pink-700 drop-shadow-md animate-pulse">
          Happy Birthday to the love of my life!
        </h1>
        <span className="inline-block animate-bounce ml-2">💖</span>
      </div>

      <div className="w-full max-w-md h-[320px] relative overflow-hidden rounded-3xl shadow-2xl mb-10 ring-4 ring-pink-300 bg-white">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Birthday ${i + 1}`}
            className={`
              absolute top-0 left-0 w-full h-full object-cover rounded-3xl
              transition-opacity duration-1000
              ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"}
            `}
            loading="lazy"
            draggable={false}
          />
        ))}
      </div>

      <p className="max-w-xl text-lg sm:text-xl text-pink-800 font-medium leading-relaxed px-4 sm:px-0 select-none">
        วันนี้คือวันที่โลกได้รับของขวัญแสนล้ำค่า เพราะเธอได้เกิดมา
        และวันนี้คือวันที่เค้าโชคดีที่สุด… เพราะเค้าได้รักเธอ
        ขอบคุณที่เป็นคนที่น่ารัก อบอุ่น และเป็นแสงสว่างในทุกวันของฉัน
        ขอให้ปีนี้ของเธอเต็มไปด้วยรอยยิ้ม ความสุข
        และความสำเร็จทุกอย่างที่เธอฝันไว้ รักเธอที่สุดในโลก 💝✨
      </p>

      <audio ref={audioRef} autoPlay className="hidden">
        <source src="/my_present.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </main>
  );
}
