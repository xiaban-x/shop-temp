"use client"
import Page1 from "@/components/login/register/page1";
import Page2 from "@/components/login/register/page2";
import Page3 from "@/components/login/register/page3";

import React, { useState } from 'react';

export default function Page() {

    // 切换组件
    const [currentStep, setCurrentStep] = useState('page1'); // 'job', 'hobby', 'load'.
    //hobby
    const handleNextHobby = () => {
        setCurrentStep('page2');
    };
    //load
    const handleNextLoad = () => {
        setCurrentStep('page3');
    };

    return (<>
        <div className='bg-[#EDEDED] h-full'>
            <div className={`flex items-center justify-center`}>
                {currentStep === 'page1' && <Page1 onNextPage={handleNextHobby} />}
                {currentStep === 'page2' && <Page2 onNextPage={handleNextLoad} />}
                {currentStep === 'page3' && <Page3 />}
            </div>
        </div>
    </>);
}
