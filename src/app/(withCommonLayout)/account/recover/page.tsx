
import Link from 'next/link';
import React from 'react';

const page = () => {
    return (
      
            

      <div className='Container lg:mt-20 mt-30'>
         <div className='flex items-center justify-center flex-col gap-2'>
            <h2 className='text-2xl uppercase font-bold'>Reset your password</h2>
            <p className='text-gray-600'>We will send you an email to reset your password</p>
         </div>

         <div className='xl:px-80 lg:px-60 md:px-40 mt-8'>
            <form className='flex flex-col gap-4'>
                <input 
                className='px-4 py-2.5 border border-[#262626]/30 outline-none'
                type="email" placeholder='Email Address' />
                <input 
                className='hover:bg-[#AC0000] bg-[#262626] cursor-pointer duration-300 px-4 py-2.5 uppercase text-white font-semibold'
                type="submit" value="submit" />

                <div className='flex items-center justify-center flex-col'>
                    <Link href="/account/login" className='text-sm text-gray-500 underline hover:text-[#AC0000] duration-300 cursor-pointer'>Cancel</Link>
                </div>
            </form>
         </div>
      </div>
        
    );
};

export default page;