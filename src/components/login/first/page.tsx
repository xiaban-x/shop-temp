"use client"
import React, {useState} from 'react';
import Image from "next/image";
import Job from "./other/job";
import Hobby from "./other/hobby";
import Load from "./other/load";
import clsx from 'clsx';

const First = () => {

    // 切换组件
    const [currentStep, setCurrentStep] = useState('job'); // 'job', 'hobby', 'load'.
    //hobby
    const handleNextHobby = () => {
        setCurrentStep('hobby');
    };
    //load
    const handleNextLoad = () => {
        setCurrentStep('load');
    };

    return (<>
        <div>
            <div className='flex justify-center'>
                <div className="rounded-2 relative z-5">
                    <Image className='h-full object-cover rounded-l-5' src="/images/login/job.png" alt="pic" width={500}
                           height={682.55}/>
                    <div className="absolute inset-0 flex top-40px left-40px">
                        <span className="text-[#FFFFFF] text-30px font-semibold">职业和爱好</span>
                    </div>
                </div>
                <div className='relative overflow-hidden rounded-r-5 h-682px'>
                    <div
                        className={clsx(currentStep == 'hobby' ? 'animate-ease animate-fade-out-left' : (currentStep == 'load' ? 'hidden' : ''), 'h-full')}>
                        <Job onNextHobby={handleNextHobby}/>
                    </div>

                    <div
                        className={clsx(currentStep == 'hobby' ? 'animate-ease animate-fade-in-right absolute top-0' : (currentStep == 'load' ? 'animate-ease animate-fade-out-left' : ''), 'h-full')}>
                        <Hobby onNextLoad={handleNextLoad}/>
                    </div>

                    {currentStep == 'load' &&
                        <div className='animate-ease animate-fade-in-right absolute top-0 h-full'>
                            <Load/>
                        </div>}
                </div>
            </div>
        </div>

    </>)
}
export default First
