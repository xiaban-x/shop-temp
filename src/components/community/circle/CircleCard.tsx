"use client"
import NavigationLink from "@/components/NavigationLink";
import Image from "next/image";
import React, {useState} from "react";
import {usePathname} from "next/navigation";
import {CircleItem, GetCirclesResponse} from "@/app/api/circle/circle";

export const CircleCard = (data: CircleItem) => {
    const link = "/community/circle/detail?circleId="+data.id;
    const labels = ["录播","图文"];
    const clickBtn = () => {
        
    };
    const isImageUrl = (url:string) => {
        const imageFormats = ['.jpg', '.jpeg', '.png', '.gif', '.bmp']; // 常见图片格式的文件扩展名
        const lowerUrl = url.toLowerCase();
        return imageFormats.some(format => lowerUrl.includes(format));
    }
    return (
        <div className={"bg-base-100 w-300px shadow"}>
            {/*顶部图片*/}
            {isImageUrl(data.coverUrl)
                ?
                <Image
                    src={data.coverUrl}
                    alt={"courseCard"}
                    width={300}
                    height={160}
                />
                :
                <Image
                    src={""}
                    alt={"courseCard"}
                    width={300}
                    height={160}
                />}
            <div className={"mt-17px ml-17px w-[279px]"}>
                <NavigationLink href={link}>
                    {/*标签*/}
                    <div className={"space-x-9px flex"}>
                        {/*todo: 接口未给到标签，后续需要改为data.labels.....*/}
                        {labels.map((item, index) => (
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
                    <div className={"mt-14px font-bold"}>{data.name}</div>
                    {/*简介*/}
                    <div className={"text-sm h-68px font-light text-#8C8C8C"}>
                        {data.description}
                    </div>
                    {/*头像和名字*/}
                    <div className={"flex mt-27px mb-6px justify-between items-center"}>
                        <div className={"flex items-center"}>
                            {/*<Image*/}
                            {/*    src={data.avatar!}*/}
                            {/*    alt={"avatar"}*/}
                            {/*    width={24}*/}
                            {/*    height={24}*/}
                            {/*    className={"mr-9px"}*/}
                            {/*/>*/}
                            <span className={"text-xs text-zinc-800"}>
                              {data.user.username}
                          </span>
                        </div>
                        {/*简介*/}
                        <div className={"text-sm text-#999999 mr-[15px]"}>
                            {data.memberCount}位成员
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
                        false?"已加入":(
                            data.free 
                                ? 
                            "免费加入"
                                :
                            <span className={"text-sm text-slate-500 text-medium"}>
                                <span className={"fw-400 mr-6px"}>￥</span>
                                    {/*<span className={"text-xl"}>{data.price}</span>*/}
                                    <span className={"text-xl"}>100</span>
                                <span>/月</span>
                            </span>
                        )
                    }
                </div>
            </div>
        </div>
    );
};
