"use client"
import React, { useState } from 'react';

const Hobby: React.FC<any> = ({onNextLoad}) => {
    //job列表
    const jobData = [
        '绘画', '设计', '游戏', '二次元', '旅游', '美食', '书法', '理财', '汽车', '电影', '小说', '穿搭', '植物', '宠物', '音乐', '追星',
    ];

    // 按钮颜色变化
    const [clickedButtons, setClickedButtons] = useState(new Array(jobData.length).fill(false));

    const handleClick = (index: any) => {
        const newClickedButtons = [...clickedButtons];
        newClickedButtons[index] = !newClickedButtons[index];
        setClickedButtons(newClickedButtons);
    };

    //获取已点击的按钮
    const getClickedJobs = () => {
        return jobData.filter((_, index) => clickedButtons[index]);
    };

    //‘下一步’按钮跳转组件
    const handleNextClick = () => {
        onNextLoad();
      }; 

    return (<>

        <div className='flex flex-col bg-[#FFFFFF] w-500px h-full'>
            <div className="pl-80px">
                <div className="flex pt-80px">
                    <span className='text-35px text-[#000] font-bold flex-auto'>你的兴趣爱好是什么呢</span>
                </div>
                <div>
                    <span className='text-14px text-[#666666] '>选择相应的职业更容易匹配到工作或者数字产品呀</span>
                </div>

                <div className='flex flex-wrap mt-20px'>
                    {jobData.map((job, index) => (
                        <div key={index}>
                            <div
                                className={`w-81px h-38px border-1 font-500 rounded-10px mr-10px mb-10px border-[#E1E1E1] flex items-center justify-center 
                                ${clickedButtons[index] ? 'text-white bg-[#FF5C38]' : 'text-[#999] hover:text-[#999] hover:bg-[#E1E1E1]'}`}
                                onClick={() => handleClick(index)}
                            >
                                <span>{job}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {getClickedJobs().length > 0 && (
                    <div className='mt-4'>
                        <p className='text-[#333] font-bold mb-2'>已选:</p>
                        <div className='flex flex-wrap'>
                            {getClickedJobs().map((clickedJob, index) => (
                                <div key={index}  className={`w-81px h-38px border-1 font-500 rounded-10px mr-10px mb-10px border-[#E1E1E1] flex items-center justify-center text-[#000]`}>
                                    {clickedJob}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <button className=" border-1 bg-[#FF5C38] p-18px mb-30px rounded-3 w-330px flex items-center justify-center text-[#FFFFFF]"
                onClick={handleNextClick}>
                    <span>开始使用</span>
                </button>

            </div>
        </div>
    </>)
}
export default Hobby
