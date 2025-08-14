"use client"
import NavigationLink from "@/components/NavigationLink";
import Image from "next/image";
import React, {useState} from "react";
export interface CabinetCardClass{
    id: number,
    image: string;
    labels: string[];
    title: string;
    starCount: number;
    price: number;
    //按钮的文字，主要是商城和服务卡片要用
    text?: string;
    //是属于服务还是商品
    field: string;
}
export const CabinetCard = (data: CabinetCardClass) => {
    const [activeCourseDetail, setActiveCourseDetail] = useState(false);
    let link = "/community";
    if(data.field === "mall"){
        link = "/community/mall/detail/detail?" + data.id
    }else if(data.field === "service"){
        link = "/community/service/detail/detail?" + data.id
    }
    const clickBtn = () => {
        setActiveCourseDetail(!activeCourseDetail);
    };
    return (
        <div className={"bg-base-100 w-210px shadow"}>
            {/*顶部图片*/}
            <Image
                src={data.image}
                alt={"courseCard"}
                width={210}
                height={104}
            />
            <div className={"mt-17px ml-17px w-[279px]"}>
                <NavigationLink href={link}>
                    {/*标签*/}
                    <div className={"space-x-9px flex"}>
                        {data.labels.map((item, index) => (
                            <span
                                key={index}
                                className={
                                    "flex justify-center items-center w-39px h-17px rounded-3px text-xs text-#507999 bg-#F7F7FC"
                                }
                            >
                  {item}
                </span>
                        ))}
                    </div>
                    {/*简介*/}
                    <div className={"text-sm w-189px truncate"}>
                        {data.title}
                    </div>
                    {/*收藏数*/}
                    <div>
                        <span className={"i-my-icons-star"}></span>
                        <span className={"text-10px font-semibold text-#B4B0A6 ml-4px"}>{data.starCount}</span>
                    </div>
                </NavigationLink>
            </div>
            {/*购买按钮*/}
            <div
                className={
                    "flex justify-center items-center mt-35px pb-16px"
                }
            >
                <div
                    className={
                        "btn btn-sm flex justify-center items-center w-[122px] h-[34px] bg-slate-200 rounded-[17.50px] border border-slate-300 border-opacity-20"
                    }
                    onClick={() => clickBtn()}
                >
                    {
                        data.price ? (!activeCourseDetail ? (
                            <span className={"text-sm text-slate-500"}>
                                <span className={"fw-400 mr-2px"}>￥</span>
                                <span className={"text-xl"}>{data.price}</span>
                            </span>
                        ) : (
                            "已购买"
                        )) : <span className={"text-sm text-slate-500 text-medium"}>{data.text}</span>
                    }
                </div>
            </div>
        </div>
    );
};
