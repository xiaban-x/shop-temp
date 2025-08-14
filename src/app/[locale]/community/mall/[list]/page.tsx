"use client"
import Image from "next/image";
import React, {useState} from "react";
import ProductCard from "@/components/community/mall/ProductCard";

interface ClassifyInfoClass{
    id:number,
    name: string,
    labelsName: string,
    labels: string[]
}
export interface ProductInfoClass{
    id:number,
    imagePath: string,
    labels: string[],
    name: string,
    starCount: number,
    price: number,
    isStar: boolean,
}
const Page = () => {
    const classifyInfo:ClassifyInfoClass[] = [
        {
            id: 1,
            name: "免费3D模型",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 2,
            name: "3d Max模型",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 3,
            name: "Cinema模型",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 4,
            name: "Maya模型",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 5,
            name: "Obj模型",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 6,
            name: "Fbx模型",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
    ]
    const [activeNavTab, setActiveNavTab] = useState(classifyInfo[0].name)
    const [classify, setClassify] = useState<ClassifyInfoClass>(classifyInfo[0]);
    const [selectLabel, setSelectLabel] = useState<string>(classify.labels[0]);
    const productInfos:ProductInfoClass[] = [
        {
            id:1,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:2,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:3,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:4,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:5,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:6,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:7,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:8,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:9,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
        {
            id:10,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            price: 45,
            isStar: false
        },
    ]
    return(
        <div className={"flex w-full mt-56px"}>
            {/*左侧导航栏*/}
            <div className={"justify-between items-end w-150px h-full mt-16px fixed top-40px left-70px bg-#EBEDF0"}>
                <div className={"mb-16px w-full flex flex-col"}>
                    {
                        classifyInfo.map((item,index)=>(
                            <div key={index} className={"flex"}>
                                {activeNavTab === item.name ?
                                    <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1}
                                           height={48}/> : ''}
                                <button
                                    className={"flex pt-13px pl-22px pb-16px pr-30px items-start h-48px w-10vw " + (activeNavTab === item.name ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent fw-500 hover:text-primary text-#646464")}
                                    onClick={() => setActiveNavTab(item.name)}
                                >
                                    {item.name}
                                </button>
                                {activeNavTab === item.name ?
                                    <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1}
                                           height={48}/> : ''}
                            </div>
                        ))
                    }
                </div>
            </div>
            {/*正文*/}
            <div className={"w-1142px min-h-screen ml-13.2vw  bg-#F8F8F8 pl-12px pt-14px pr-11px pb-30px"}>
                {/*顶部标题和主下拉框*/}
                <div className={"flex items-center justify-between"}>
                    {/*标题*/}
                    <div className={"text-12px font-semibold text-#878787"}>{classify.name}</div>
                    {/*选择*/}
                    <div className={"relative w-60px"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"全部"} className={"w-60px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-primary border border-primary rounded-full custom-arrow"}>
                            <option value="all">全部</option>
                            <option value="free">免费</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"}/>
                    </div>
                </div>
                {/*分类标签*/}
                <div className={"flex space-x-10px mt-20px"}>
                    <div className={"text-#999 text-14px fw-500"}>{classify.labelsName}：</div>
                    <div className={"flex space-x-20px"}>{classify.labels.map((item,index)=>(
                        <button key={index} className={"text-14px fw-500 "+`${selectLabel===item?"text-primary":"text-#292929"}`} onClick={
                            () => setSelectLabel(item)
                        }>{item}</button>
                    ))}</div>
                </div>
                {/*筛选条件*/}
                <div className={"flex mt-19px space-x-10px"}>
                    <div className={"relative w-83px"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"价格筛选"} className={"w-83px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-#999999 border border-#999999 rounded-full custom-arrow-999"}>
                            <option value="all">价格筛选</option>
                            <option value="free">200-400</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow999.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"}/>
                    </div>
                    <div className={"relative w-83px"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"模型相关"} className={"w-83px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-#999999 border border-#999999 rounded-full custom-arrow-999"}>
                            <option value="all">模型相关</option>
                            <option value="free">其他相关</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow999.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"}/>
                    </div>
                    <div className={"relative w-83px"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"是否贴图"} className={"w-83px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-#999999 border border-#999999 rounded-full custom-arrow-999"}>
                            <option value="all">是否贴图</option>
                            <option value="all">是</option>
                            <option value="free">否</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow999.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"}/>
                    </div>
                </div>
                {/*商品列表*/}
                <div className={"flex flex-wrap w-1130px mt-20px"}>
                    {productInfos.map((item,index)=>(
                        <div key={index} className={"mb-20px " + `${(index+1)%5===0?"":"mr-18px"}`}>
                            {ProductCard(item)}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Page
