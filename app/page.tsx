import { Content } from '@/components/Content'
import {HeroSection} from '@/components/HeroSection'
import { Marquee3D } from '@/components/Marquee3D'
import { BentGrid } from '@/components/BentGrid'
import { VideoPart } from '@/components/VideoPart'

export default function HeroPage(){
  return(
    <>
    <HeroSection />
    <Content />
    <VideoPart />
    <Marquee3D />
    <BentGrid />
    </>
  )
}