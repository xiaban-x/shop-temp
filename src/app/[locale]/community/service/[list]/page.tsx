"use client"
import Image from "next/image";
import React, {useState} from "react";
import ProductCard from "@/components/community/mall/ProductCard";
import ServiceListCard from "@/components/community/service/ServiceListCard";

interface ClassifyInfoClass{
    id:number,
    name: string,
    labelsName: string,
    labels: string[]
}
export interface ServiceInfoClass{
    id:number,
    imagePath: string,
    labels: string[],
    name: string,
    starCount: number,
    proficiency: string,
    avatar: string,
    author: string,
    price?: number,
    isStar: boolean,
}
const Page = () => {
    const classifyInfo:ClassifyInfoClass[] = [
        {
            id: 1,
            name: "标志设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 2,
            name: "插画设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 3,
            name: "网站设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 4,
            name: "图标设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 5,
            name: "工业与产品设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 6,
            name: "传单设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 7,
            name: "宣传册设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 8,
            name: "海报设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 9,
            name: "书籍设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 10,
            name: "建筑景观设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 11,
            name: "卡通动漫设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
        {
            id: 12,
            name: "人物IP设计",
            labelsName: "模型分类",
            labels: ["人物","动物","石头植物","车辆","微生物","飞机/航空器","建筑","站台","家装","机械","电器","食品/饮料/药品","船艇","电商"]
        },
    ]
    const [activeNavTab, setActiveNavTab] = useState(classifyInfo[0].name)
    const [classify, setClassify] = useState<ClassifyInfoClass>(classifyInfo[0]);
    const [selectLabel, setSelectLabel] = useState<string>(classify.labels[0]);
    const productInfos:ServiceInfoClass[] = [
        {
            id:1,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:2,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:3,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:4,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:5,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:6,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:7,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:8,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:9,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
            price: 45,
            isStar: false
        },
        {
            id:10,
            imagePath: "/images/community/mall/ProductCardImage.png",
            labels: ["树木","模型"],
            name: "圣诞树3D模型圣诞彩灯彩灯彩灯彩灯",
            starCount: 20,
            proficiency: "专家",
            avatar: "/images/platform/model/Avatar.png",
            author: "刘亚兰",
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
                                    className={"flex pt-13px pl-22px pb-16px pr-10px items-start h-48px w-10vw " + (activeNavTab === item.name ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent fw-500 hover:text-primary text-#646464")}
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
                {/*筛选条件*/}
                <div className={"flex mt-19px space-x-10px"}>
                    <div className={"relative w-83px"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"熟练阶段"} className={"w-83px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-#999999 border border-#999999 rounded-full custom-arrow-999"}>
                            <option value="all">熟练阶段</option>
                            <option value="free">200-400</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow999.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"}/>
                    </div>
                    <div className={"relative w-83px"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"价格筛选"} className={"w-83px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-#999999 border border-#999999 rounded-full custom-arrow-999"}>
                            <option value="all">价格筛选</option>
                            <option value="free">200-400</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow999.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"}/>
                    </div>
                </div>
                {/*商品列表*/}
                <div className={"flex flex-wrap w-1130px mt-20px"}>
                    {productInfos.map((item,index)=>(
                        <div key={index} className={"mb-20px " + `${(index+1)%5===0?"":"mr-18px"}`}>
                            {ServiceListCard(item)}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Page
