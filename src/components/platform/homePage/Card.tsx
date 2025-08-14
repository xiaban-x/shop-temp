import React from 'react';
import Image from 'next/image'
// 定义组件 props 的类型
interface CardProps {
    title: string;
    content: string;
    url: string;
    bgc: string;
}
const Card: React.FC<CardProps> = ({title,content,url,bgc}) => {
    return (
        <div style={{ backgroundColor: bgc }} className="w-265px h-280px rounded-[20px] mt-6 ml-6 pt-31px pl-31px pr-28px flex flex-col justify-between">
            <div>
                <div className="text-[18px] font-semibold">{title}</div>
                <div className="text-[14px] text-base-302">{content}</div>
            </div>
            <div className="flex justify-center items-center h-full">
                <Image width={128} height={161} src={url} alt="pic" className="w-4/7 object-contain" />
            </div>
        </div>
    );
};

export default Card;
