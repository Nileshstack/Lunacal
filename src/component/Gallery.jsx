"use client";
import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { HelpCircle, LayoutGrid } from "lucide-react";

export default function Gallery() {
  const baseImages = [
    {
      id: uuidv4(),
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: uuidv4(),
      url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: uuidv4(),
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60",
    },
  ];

  const [images, setImages] = useState(baseImages);
  const [index, setIndex] = useState(0);
  const [repeatIndex, setRepeatIndex] = useState(0);

  const addImage = () => {
    const nextImg = baseImages[repeatIndex];
    const newImage = { id: uuidv4(), url: nextImg.url };
    setImages((prev) => [...prev, newImage]);
    setRepeatIndex((prev) => (prev + 1) % baseImages.length);
  };

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(images.length - 3, i + 1));

  return (
    <div className="glass-card p-7 md:p-8 w-full mt-6 relative">
      <div className="absolute left-2 top-3 flex flex-col gap-25 text-[var(--text-secondary)]">
        <HelpCircle size={18} className="opacity-70" />
        <LayoutGrid size={18} className="opacity-70" />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--text-primary)] ml-8">
          Gallery
        </h3>

        <div className="flex items-center space-x-4">
          <button
            onClick={addImage}
            className="action-button text-xs px-5 py-2.5 rounded-full"
          >
            + ADD IMAGE
          </button>

          <div className="flex items-center space-x-3">
            <button
              onClick={prev}
              disabled={index === 0}
              className="action-button w-11 h-11 rounded-full flex items-center justify-center disabled:opacity-40"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              onClick={next}
              disabled={index >= images.length - 3}
              className="action-button w-11 h-11 rounded-full flex items-center justify-center disabled:opacity-40"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 18L15 12L9 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden mt-6 h-[170px]">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${index * (100 / 3)}%)`,
            width: `${(images.length / 3) * 100}%`,
          }}
        >
          {images.map((img) => (
            <div key={img.id} className="w-1/3 px-2 group overflow-visible">
              <div
                className="relative overflow-hidden rounded-button bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] transform transition-all duration-300 group-hover:-translate-y-3 group-hover:scale-105 group-hover:shadow-2xl group-hover:z-20"
                style={{ willChange: "transform" }}
              >
                <img
                  src={img.url}
                  alt="gallery"
                  className="w-full h-40 object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.12)] to-transparent opacity-40 group-hover:opacity-0 transition-opacity duration-300 rounded-button"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
