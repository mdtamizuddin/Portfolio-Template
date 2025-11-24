"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProjectGallery({ images, alt }: { images: string[]; alt: string }) {
  if (!images?.length) return null;
  return (
    <div className="mt-8">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={16}
        slidesPerView={1}
        autoplay={{ delay: 3000 }}
        navigation
        pagination={{ clickable: true }}
        className="rounded-lg border border-zinc-200 dark:border-zinc-800"
      >
        {images.map((src) => (
          <SwiperSlide key={src}>
            <div className="relative aspect-video w-full overflow-hidden bg-white dark:bg-zinc-950">
              <Image src={src} alt={alt} fill className="object-contain p-6 dark:invert" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}


