"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const Load = () => {

    // 计时器
    const router = useRouter();
    const [seconds, setSeconds] = useState(3);

    useEffect(() => {
        const interval = setInterval(() => {
            if (seconds > 1) {
                setSeconds((prevSeconds) => prevSeconds - 1);
            } else {
                clearInterval(interval);
                // 在倒计时结束时跳转到指定路径
                if (typeof window !== 'undefined') {
                    router.push('../platform');
                }
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [seconds,router]);

    return (<>

        <div className='flex flex-col bg-[#FFFFFF] w-500px h-full'>
            <div className="pl-80px">
                <Image src='/images/login/load.png' alt='load' width={100} height={100} className='pt-200px' />
                <div className="flex pt-10px">
                    <span className='text-40px text-[#000] font-500 '>即将进入Meta</span>
                    <span className='text-[#FF5C38] pt-30px pl-10px'>{seconds}s</span>
                </div>
                <div>
                    <span className='text-14px text-[#666666] '>完整的数字商品解决方案与服务提供商在这里,</span>
                    <p></p>
                    <span className='text-14px text-[#666666] '>你可以得到更多</span>
                </div>
            </div>
        </div>
    </>)
}
export default Load
