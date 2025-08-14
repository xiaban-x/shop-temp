"use client"
import React, { useState, useEffect } from 'react';
import Image from "next/image";
import { useRouter } from 'next/navigation';
import {useSearchParams} from 'next/navigation'


const Register = () => {

    //判断是找回密码还是新账号注册
    const searchParams = useSearchParams()
    const search = searchParams.get('search')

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
                    router.push('./');
                }
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [seconds, router]);


    return (<>
        <div>
            <div className='flex justify-center'>
                <div className="rounded-l-20px">
                    <Image src="/images/login/register3.png" alt="pic" width={424} height={604} className="rounded-l-20px"/>
                </div>
                    <div className="pr-49px flex flex-col items-center bg-[#FFFFFF] w-440px rounded-r-20px">
                        <div className="flex mt-157px justify-center">
                            {search === 'register' &&
                                <span className='text-28px text-[#000] font-bold flex-auto'>非常好，注册成功！</span>
                            }
                            {search === 'password' &&
                                <span className='text-28px text-[#000] font-bold flex-auto'>非常好，重置成功！</span>
                            }
                        </div>
                        <div className={`mt-80px`}>
                            <div className={"flex justify-center items-center"}>
                                <span className='text-[#FF5C38]'>{seconds} s</span>
                                <span>后，自动返回登录页面</span>
                            </div>

                        </div>
                        <a className="border-1 bg-[#FF5C38] p-18px mb-30px rounded-5px w-285px h-40px flex items-center justify-center text-[#FFFFFF] mt-80px"
                            href="./">
                            <span>马上登录</span>
                        </a>
                    </div>
                </div>
        </div>

    </>)
}

export default Register
