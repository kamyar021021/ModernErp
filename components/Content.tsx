import { TextReveal } from "@/components/ui/text-reveal";
import { Beam } from '@/components/Beam'
import { BeamOneToSome } from '@/components/BeamOneToSome'

export function Content() {
    return (
        <>
            <div className="flex justify-between items-center">
                <Beam />
                <TextReveal className="text-white">
                    We always have our customers in mind. Your trust is what makes us who we are.
                </TextReveal>
            </div>
            <div className="flex justify-between items-center">
                <TextReveal className="text-white">
                    We always have our customers in mind. Your trust is what makes us who we are.
                </TextReveal>
                <BeamOneToSome />
            </div>
        </>
    );
}