"use client";

import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';

const GetStartedButton = () => {
    const router = useRouter();
    return (
        <Button onClick={() => router.push('/dashboard')} size={"sm"} className='bg-white text-black hover:bg-[#f3f3f3] rounded-[6px] transition-all duration-200 ease-in-out font-sans font-medium border border-[#e6e6e6]'>
            Get Started
        </Button>
    )
}

export default GetStartedButton;