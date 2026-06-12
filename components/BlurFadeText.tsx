import { BlurFade } from '@/components/ui/blur-fade'

export function BlurFadeText() {
    return (
        <section id="header" className='px-12 flex gap-2'>
            <BlurFade delay={0.25} duration={1} offset={50} direction='down' inView blur='10px'>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-white">
                See Our ERP💕
                </h2>
            </BlurFade>
        </section>
    )
}