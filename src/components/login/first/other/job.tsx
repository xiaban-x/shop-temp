"use client"
import React, {useState} from 'react';
import Image from 'next/image';

``

const Job: React.FC<any> = ({onNextHobby}) => {
    //job列表
    const jobData = [
        {name: '学生', img: '/images/login/student.png', width: 50, spanMt: '5px'},
        {name: '老师', img: '/images/login/teacher.png', width: 55, spanMt: '5px'},
        {name: '设计师', img: '/images/login/designer.png', width: 80, spanMt: '12px'},
        {name: '开发', img: '/images/login/exploit.png', width: 70, spanMt: '5px'},
        {name: '管理人员', img: '/images/login/manager.png', width: 70, spanMt: '5px'},
        {name: '其他', img: '/images/login/other.png', width: 60, spanMt: '0px'},

    ];

    // 按钮颜色变化
    const [selectedButton, setSelectedButton] = useState(null);
    const handleClick = (index: any) => {
        setSelectedButton(index);
    };

    //‘下一步’按钮跳转组件
    const handleNextClick = () => {
        onNextHobby();
    };

    return (<>

        <div className='flex flex-col bg-[#FFFFFF] w-500px h-full'>
            <div className="pl-80px">
                <div className="flex pt-80px">
                    <span className='text-40px text-[#000] font-bold flex-auto'>你的职业是什么呢</span>
                </div>
                <div>
                    <span className='text-14px text-[#666666] '>选择相应的职业更容易匹配到工作或者数字产品呀</span>
                </div>
                <div className="flex flex-wrap mt-10px mb-50px">
                    {jobData.map((job, index) => (
                        <button
                            key={index}
                            className={`flex items-center flex-col justify-center w-100px h-140px border-1 rounded-20px mr-3 mt-3
                        ${selectedButton === index ? 'border-[#FF5C38] bg-[#FFF3F0]' : 'text-[#999] hover:text-[#999] hover:bg-[#E1E1E1]'}`}
                            onClick={() => handleClick(index)}
                        >
                            <Image src={job.img} alt={job.name} width={job.width} height={0}/>
                            <span className={`text-[#999] mt-${job.spanMt}`}>{job.name}</span>
                        </button>
                    ))}
                </div>

                <button
                    className=" border-1 bg-[#FF5C38] p-18px mb-30px rounded-3 w-330px flex items-center justify-center text-[#FFFFFF]"
                    onClick={handleNextClick}>
                    <span>下一步</span>
                </button>

            </div>
        </div>
    </>)
}
export default Job
