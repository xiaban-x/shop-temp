import Image from "next/image";
import React from "react";

export interface DynamicCardClass{
    id:number,
    title: string,
    content: string,
    labels: string[],
    avatar: string,
    name: string,
    likes: number,
}

export const DynamicCard = (data:DynamicCardClass) => {
    return (
        <div
            className={"bg-base-100 w-820px rounded-4px border border-zinc-300 pl-33px pr-32px pt-20px pb-5px"}>
            {/*标题和热度*/}
            <div className={"flex items-center"}>
                <span className={"mr-9px text-lg font-semibold"}>{data.title}</span>
                <span className={"i-my-icons-hot1"}></span>
            </div>
            {/*内容*/}
            <div className={"mt-8px"}>
                <span className={"text-base text-#9C9C9C  font-normal"}>{data.content}</span>
                {/*标签*/}
                <div className={"w-full space-x-10px flex mt-8px"}><div className={"space-x-9px flex"}>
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
                </div>
            </div>
            {/*底部*/}
            <div className={"flex items-center mt-16px"}>
                <span className={"border border-primary rounded-full"}><Image src={data.avatar}
                                                                              alt={"avatar"} width={24}
                                                                              height={24}></Image></span>
                <span className={"ml-11px text-xs mr-27px"}>{data.name}</span>
                <span className={"text-xs text-#999999"}>已有{data.likes}让点赞推荐</span>
            </div>
        </div>
    )
}