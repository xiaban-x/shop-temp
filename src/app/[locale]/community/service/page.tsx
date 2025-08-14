"use client"
import {EntranceCard, entranceCardInfoClass} from "@/components/community/createCircle/EntranceCard";
import Image from "next/image";
import React from "react";

const Page = () => {
    //商城卡片数据
    const productInfo: entranceCardInfoClass[] = [
        {
            image: "/images/community/circle/CourseCard.png",
            labels: ["视觉", "产品","艺术","建筑","插图"],
            title: "图形与技术",
            introduce:
                "涵盖各类行业模型，如建筑，动物，车辆，生活用品等各类模型，地面，树木，街道，布料等众多材质贴图等等",
            text:"获取",
            numberOfPeople: 220,
            isCircle:false
        },
        {
            image: "/images/community/circle/CourseCard.png",
            labels: ["网站", "软件", "维护", "安全", "游戏"],
            title: "编程与技术",
            introduce: "涵盖各类行业模型，如建筑，动物，车辆，生活用品等各类模型，地面，树木，街道，布料等众多材质贴图等等",
            text:"获取",
            numberOfPeople: 1512101,
            isCircle:false
        },
        {
            image: "/images/community/circle/CourseCard.png",
            labels: ["市场营销", "引擎优化", "营销策略"],
            title: "数字营销",
            introduce:
                "涵盖各类行业模型，如建筑，动物，车辆，生活用品等各类模型，地面，树木，街道，布料等众多材质贴图等等",
            numberOfPeople: 14142870,
            text:"获取",
            isCircle:false
        },
        {
            image: "/images/community/circle/CourseCard.png",
            labels: ["内容写作", "文案写作", "文章翻译"],
            title: "写作与翻译",
            introduce: "涵盖各类行业模型，如建筑，动物，车辆，生活用品等各类模型，地面，树木，街道，布料等众多材质贴图等等",
            numberOfPeople: 84101140,
            text:"获取",
            isCircle:false
        },
        {
            image: "/images/community/circle/CourseCard.png",
            labels: ["3D", "免费", "动物", "金属", "发光"],
            title: "图形与技术",
            introduce: "涵盖各类行业模型，如建筑，动物，车辆，生活用品等各类模型，地面，树木，街道，布料等众多材质贴图等等",
            numberOfPeople: 84101140,
            text:"获取",
            isCircle:false
        }
    ];
    return(
        <div className={"w-full min-h-100vh flex justify-center mt-56px"}>
            <div className={"w-1320px"}>
                {/*顶部标题和选择*/}
                <div className={"flex items-center justify-between mb-5px"}>
                    {/*标题*/}
                    <div className={"text-#292929 fw-700"}>热门商品</div>
                    {/*选择*/}
                    <div className={"relative w-60px mr-30px"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"全部"} className={"w-60px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-primary border border-primary rounded-full custom-arrow"}>
                            <option value="all">全部</option>
                            <option value="free">免费</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"}/>
                    </div>
                </div>
                <div className={"flex flex-wrap"}>
                    {productInfo.map((item,index)=>(
                        <div key={index} className={"mb-30px mr-30px"}>{EntranceCard(item)}</div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Page
