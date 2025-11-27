"use client";

import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';

const CommunityButton = () => {
    const router = useRouter();
    return (
        <Button onClick={() => router.push('/community')} size={"sm"} className='bg-[#ff0066]/60 hover:bg-[#ff0066] transition-all duration-200 ease-in-out rounded-[6px] font-sans font-medium'>
            Community
        </Button>
    )
}

export default CommunityButton;