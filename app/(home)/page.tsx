import TextTemplate from "@/components/home/text-template";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MousePointer2Off } from "lucide-react";
import Link from "next/link";
import { onBoardUser } from "@/action/auth";
import Image from "next/image";
import CommunityButton from "@/components/dashboard/community-button";
import GetStartedButton from "@/components/dashboard/GetStarted-button";

const Home = async () => {
  const { user, success } = await onBoardUser();
  return (
    <section className='flex flex-col items-center w-full min-h-full mt-30'>
      <TextTemplate />
      <div className='w-full min-h-auto flex flex-col justify-center items-center pt-10 pb-2'>
        <h1 className='flex flex-col justify-center items-center'>
          <span className='text-5xl text-zinc-400 font-sans font-medium tracking-tight'>Share Smarter. Verify Faster.</span>
          <span className='text-[33px] text-zinc-500 font-normal font-sans tracking-tighter'>Meet AxionX — The Future of Trusted Products.</span>
        </h1>

        <p className='flex flex-col justify-center items-center text-zinc-500 font-normal font-sans py-3 text-[14px]'>
          <span className='tracking-[-0.3px] leading-4'>Scan it in one tap, verify BIS certifications instantly, and protect yourself from fake products.</span>
          <span className='tracking-[-0.3px]'>
            Join community who trust AxionX to keep their purchases safe and genuine.
          </span>
        </p>
      </div>

      {/* Button */}
      <div className='text-white flex justify-center items-center gap-3 text-[15px] tracking-tight'>
        <CommunityButton />
        <GetStartedButton />
      </div>

      {/* Preview */}
      <div className="w-full min-h-auto flex items-center gap-5 justify-center pt-15 text-[15px] overflow-hidden">
        <Image src={'hero.jpg'} unoptimized height={10} width={10} alt="Hero" className="w-[50%] min-h-full" />
      </div>

    </section>
  )
}

export default Home;