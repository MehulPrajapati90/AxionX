import { Separator } from '@/components/ui/separator';
import React from 'react'

const Commmunity = () => {
    return (
        <div className='grid grid-cols-3'>
            <div className='col-span-2 px-2'>
                <h1 className='text-4xl font-sans font-semibold tracking-[-1px]flex items-center'># <span className='text-neutral-500 tracking-[-1px]'>Community</span></h1>
                <Separator  className='mt-10 bg-neutral-800'/>

                <div className=''>

                </div>

            </div>

            <div className='w-full min-h-auto'>
                <h1># Moderator</h1>
                <div className=''>

                </div>
            </div>

        </div>
    )
}

export default Commmunity;