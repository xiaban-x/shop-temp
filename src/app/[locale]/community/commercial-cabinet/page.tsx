"use client"
import React from "react";
import CommercialCabinetHead from "@/components/community/personCenter/CommercialCabinetHead";
import Image from "next/image";
import {CabinetCard, CabinetCardClass} from "@/components/community/personCenter/CabinetCard";

const productInfo: CabinetCardClass[] = [
    {
        id: 1,
        image: "/images/community/circle/CourseCard.png",
        labels: ["树木","模型"],
        title: "圣诞树3D模型圣诞彩灯彩灯哈哈哈哈",
        starCount: 20,
        price: 12,
        text:"获取",
        field: "mall",
    },
    {
        id: 2,
        image: "/images/community/circle/CourseCard.png",
        labels: ["3D", "免费"],
        title: "圣诞树3D模型圣诞彩灯彩灯哈哈哈哈",
        starCount: 20,
        price: 12,
        text:"获取",
        field: "mall",
    },
    {
        id: 3,
        image: "/images/community/circle/CourseCard.png",
        labels: ["3D", "免费","动物"],
        title: "圣诞树3D模型圣诞彩灯彩灯哈哈哈哈",
        starCount: 20,
        price: 12,
        text:"获取",
        field: "mall",
    },
    {
        id: 4,
        image: "/images/community/circle/CourseCard.png",
        labels: ["3D", "免费"],
        title: "圣诞树3D模型圣诞彩灯彩灯哈哈哈哈",
        starCount: 20,
        price: 12,
        text:"获取",
        field: "mall",
    },
    {
        id: 5,
        image: "/images/community/circle/CourseCard.png",
        labels: ["3D", "免费","动物"],
        title: "圣诞树3D模型圣诞彩灯彩灯哈哈哈哈",
        starCount: 20,
        price: 12,
        text:"获取",
        field: "mall",
    },
];
    const Page = () => {
    return(
        <div className={"w-1180px ml-170px pb-30px"}>
            {/*头部简介*/}
            <CommercialCabinetHead />
            <div className={"pr-25px pl-21px pt-21px mt-1px bg-#F8F8F8"}>
                <div className={"flex items-center justify-between"}>
                    <div className={"text-#878787 text-xs font-semibold"}>Ta的商品橱柜</div>
                    {/*选择*/}
                    <div className={"relative w-81px fw-500"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"价格筛选"} className={"w-81px h-18px text-xs bg-transparent pl-15% flex justify-center items-center text-primary border border-primary rounded-full font-['PingFangSC'] custom-arrow"}>
                            <option value="all">价格筛选</option>
                            <option value="free">热度筛选</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-30%"}/>
                    </div>
                </div>
                {/*商品列表*/}
                <div className={"flex flex-wrap mt-10px min-h-490px"}>
                    {productInfo.map((item,index)=>(
                        <div key={index} className={"mb-20px " + `${(index+1)%5===0?"":"mr-21px"}`}>{CabinetCard(item)}</div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Page