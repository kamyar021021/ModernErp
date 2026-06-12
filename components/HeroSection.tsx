"use client";

import { Globe } from "@/components/ui/globe";
import { TextAnimate } from '@/components/ui/text-animate'
import { NoiseTexture } from "@/components/ui/noise-texture"

export function HeroSection() {
  return (
    <div className="relative h-screen w-full bottom-10">
      {/* کانتینر با موقعیت مطلق و ابعاد مشخص */}
      <div className="absolute right-0 top-20 h-150 w-200">
        {/* با ارسال className، موقعیت absolute پیش‌فرض Globe را لغو می‌کنیم */}
        <Globe className="relative h-full w-full" />
      </div>
      <div className="flex flex-col gap-5 items-start justify-center px-50 h-screen">
        <TextAnimate animation="blurInUp" by="character" duration={1.5} className="text-white text-8xl">SadraERP</TextAnimate>
        <TextAnimate animation="slideRight" by="line" duration={1.5} delay={2} className="text-white text-3xl">Use And Enjoy</TextAnimate>
        <button className="cursor-pointer rounded-2xl border px-7 py-1 text-white transition-all duration-300 ease-in-out hover:border-white/80 hover:bg-white hover:text-black hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.6)]">
          Join Us
        </button>
      </div>
    </div>
  );
}