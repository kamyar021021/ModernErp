import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { BlurFadeText } from "@/components/BlurFadeText";
import { Backlight } from "@/components/ui/backlight";

export function VideoPart() {
  return (
    <>
      <Backlight blur={20}>
        <div className="flex flex-col gap-10 justify-center items-center">
          <BlurFadeText />
          <div className="w-200 border-2 border-white">
            <HeroVideoDialog
              animationStyle="left-in-right-out"
              videoSrc="/videos/videopart.mp4"
              thumbnailSrc="https://startup-template-sage.vercel.app/hero-dark.png"
              thumbnailAlt="Hero Video"
            />
          </div>
        </div>
      </Backlight>
    </>
  );
}
