"use client"

import PriceRangeSlider from "@/components/platform/other/PriceRangeSlider";
import {useState} from "react";

const ModelSelect = () => {
    const [selectedButton1, setSelectedButton1] = useState(0);
    const [selectedButton2, setSelectedButton2] = useState(0);
    const [selectedButton3, setSelectedButton3] = useState(0);

    const select = [
        {
            title: `分类`,
            content: ['人物','动物','汽车','建筑','人物','动物','汽车','建筑','人物','动物','汽车','建筑']
        },
        {
            title: `格式`,
            content: ['3DMax','C4D','OBJ','FBX','3DMax','C4D','OBJ','FBX']
        },
        {
            title: '价格',
            content: []
        },
        {
            title: `评分`,
            content: ['1.0-3.0','3.0-5.0','5.0-7.0','7.0以上']
        },
    ];

    const handleButton1Click = (btn:string,index:number) => {
        setSelectedButton1(index); // 设置当前选中的按钮
        console.log(btn);
    };
    const handleButton2Click = (btn:string,index:number) => {
        setSelectedButton2(index); // 设置当前选中的按钮
        console.log(btn);
    };
    const handleButton3Click = (btn:string,index:number) => {
        setSelectedButton3(index); // 设置当前选中的按钮
        console.log(btn);
    };

    return (
        <div className={"xl:w-1400px justify-center items-center"}>
            <div>
                <div className={"mb-12px fw-400"}>{select[0].title}</div>
                <div className={""}>
                    {select[0].content.map((btn, index) => (
                        <div
                            key={index}
                            className={`btn w-81px h-38px mr-9px text-base-302 fw-400 ${selectedButton1 === index ? 'bg-primary' : ''}`}
                            onClick={() => handleButton1Click(btn,index)}
                        >
                            {btn}
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <div className={"mb-12px mt-16px fw-400"}>{select[1].title}</div>
                <div className={"w-full"}>
                    {select[1].content.map((btn, index) => (
                        <div
                            key={index}
                            className={`btn w-81px h-38px mr-9px text-base-302 fw-400 ${selectedButton2 === index ? 'bg-primary' : ''}`}
                            onClick={() => handleButton2Click(btn,index)}
                        >
                            {btn}
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <div className={"mb-5px mt-16px fw-400"}>{select[2].title}</div>
                <div className={"w-1071px"}><PriceRangeSlider></PriceRangeSlider></div>
            </div>
            <div>
                <div className={"mb-12px mt-16px fw-400"}>{select[3].title}</div>
                <div className={"w-full flex"}>
                    {select[3].content.map((btn, index) => (
                        <div
                            key={index}
                            className={`btn w-81px h-38px mr-9px m0 p0 text-base-302 fw-400 ${selectedButton3 === index ? 'bg-primary' : ''}`}
                            onClick={() => handleButton3Click(btn,index)}
                        >
                            {btn}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default ModelSelect
