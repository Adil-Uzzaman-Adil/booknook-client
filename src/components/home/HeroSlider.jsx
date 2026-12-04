"use client";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  { title: "Add a book. Borrow a book. Return a book.",
    text: "A tiny community library where every shelf is built by readers like you.",
    img: "/images/banner-1.jpg" },
  { title: "Your next favourite story is one click away",
    text: "Browse fiction, science, history and kids' books shared by the community.",
    img: "/images/banner-2.jpg" },
  { title: "Share what you have finished reading",
    text: "List your books, track the copies and let others enjoy them for a few days.",
    img: "/images/banner-3.jpg" },
];
export default function HeroSlider() {
  return (
    <Swiper modules={[Autoplay, Pagination, EffectFade]} effect="fade" loop
      autoplay={{ delay: 4500, disableOnInteraction: false }}
      pagination={{ clickable: true }} className="h-[70vh] min-h-[460px]">
      {slides.map((s) => (
        <SwiperSlide key={s.title}>
          <div className="relative h-full w-full bg-cover bg-center" style={{ backgroundImage: `url(${s.img})` }}>
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative mx-auto flex h-full max-w-7xl flex-col items-start justify-center gap-5 px-4 text-white">
              <h1 className="max-w-2xl text-4xl font-bold md:text-6xl">{s.title}</h1>
              <p className="max-w-xl text-lg opacity-90">{s.text}</p>
              <Link href="/books" className="btn btn-primary btn-lg">Browse Books</Link>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}