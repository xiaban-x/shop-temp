"use client"
import NavigationLink from "@/components/NavigationLink";
import Image from "next/image";
import React, {useState} from "react";
import {usePathname} from "next/navigation";

export interface entranceCardInfoClass {
    image: string;
    labels: string[];
    title: string;
    introduce: string;
    author?: string;
    avatar?: string;
    numberOfPeople: number;
    price?: number;
    //按钮的文字，主要是商城和服务卡片要用
    text?: string;
    isCircle: boolean;
}

export const EntranceCard = (data: entranceCardInfoClass) => {
    const [activeCourseDetail, setActiveCourseDetail] = useState(false);

    const pathname = usePathname();
    let link = "/community";
    if(pathname.includes("circle")){
        link = "/community/circle/detail"
    }else if(pathname.includes("mall")){
        link = "/community/mall/detail"
    }else if(pathname.includes("service")){
        link = "/community/service/detail"
    }
    const clickBtn = () => {
        setActiveCourseDetail(!activeCourseDetail);
    };
    return (
        <div className={"bg-base-100 w-300px shadow"}>
            {/*顶部图片*/}
            <Image
                src={data.image}
                alt={"courseCard"}
                width={300}
                height={160}
            />
            <div className={"mt-17px ml-17px w-[279px]"}>
                <NavigationLink href={link}>
                    {/*标签*/}
                    <div className={"space-x-9px flex"}>
                        {data.labels.map((item, index) => (
                            <span
                                key={index}
                                className={
                                    "flex justify-center items-center w-45px h-18px rounded-3px text-xs text-#507999 bg-#F7F7FC"
                                }
                            >
                  {item}
                </span>
                        ))}
                    </div>
                    {/*标题*/}
                    <div className={"mt-14px font-bold"}>{data.title}</div>
                    {/*简介*/}
                    <div className={"text-sm h-68px font-light text-#8C8C8C"}>
                        {data.introduce}
                    </div>
                    {/*头像和名字*/}
                    <div className={"flex mt-27px mb-6px justify-between items-center"}>
                        {data.isCircle ? <div className={"flex items-center"}>
                            <Image
                                src={data.avatar!}
                                alt={"avatar"}
                                width={24}
                                height={24}
                                className={"mr-9px"}
                            />
                            <span className={"text-xs text-zinc-800"}>
                              {data.author}
                          </span>
                        </div> : <div></div>}
                        {/*简介*/}
                        <div className={"text-sm text-#999999 mr-[15px]"}>
                            {data.numberOfPeople}
                            {data.isCircle ? "位成员" : "个商品"}
                        </div>
                    </div>
                </NavigationLink>
            </div>
            {/*购买按钮*/}
            <div
                className={
                    "bg-#F4F4FA flex justify-center items-center pt-14px pb-14px"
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
                            <span className={"text-sm text-slate-500 text-medium"}>
                <span className={"fw-400 mr-6px"}>￥</span>
                <span className={"text-xl"}>{data.price}</span>
                <span>/月</span>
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
