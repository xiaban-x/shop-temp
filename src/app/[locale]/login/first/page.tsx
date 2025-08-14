// "use client"
import Login from "@/components/login/first/page";
import React from 'react';
import Image from "next/image";

export default function Page() {

    return (<>

        <div className='bg-[#EDEDED] h-full'>
            <div className="h-100px flex items-center pl-200px pt-60px">
                <Image src="/images/login/logoNew.svg" width={50} height={50} alt="image" className={`w-88px`}/>
            </div>
            <div className={`flex items-center justify-center`}>
                <Login></Login>
            </div>
        </div>
    </>);
}
