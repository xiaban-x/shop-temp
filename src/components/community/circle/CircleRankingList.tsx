"use client"
import React, {useState} from "react";
import Image from "next/image";
interface  CircleRankingProps {
    title: string
}

const CircleRankingList = ({title}:CircleRankingProps) => {
    const [activeCircleTab, setActiveCircleTab] = useState('免费');

    interface circleDataClass {
        name: string,
        content: string,
        heat: number
    }

    // 圈子热搜卡片
    const hotListCard = (data: circleDataClass, index: number) => {
        let iconClass = "i-my-icons-inverted_triangle4"; // 默认为 hot4 类名
        let bgClass = "bg-#E6E6E6";
        if (index === 0) {
            iconClass = "i-my-icons-inverted_triangle1"; // 第一高热度的使用 hot1 类名
        } else if (index === 1) {
            iconClass = "i-my-icons-inverted_triangle2"; // 第二高热度的使用 hot2 类名
        } else if (index === 2) {
            iconClass = "i-my-icons-inverted_triangle3"; // 第三高热度的使用 hot3 类名
        }

        return (
            <div className={"flex mb-31px"} key={index}>
                {/*图标*/}
                <div className={"w-20px mt-3px h-23px relative flex flex-col mr-13px"}>
                    {/*下面考虑到位数不同的时候偏移量要有不同*/}
                    {index < 9?<span className={"pt-7px text-xs absolute top--20% left-35% z-5"}>{index + 1}</span>:<span className={"pt-7px text-xs absolute top--20% left-15% z-5"}>{index + 1}</span>}
                    <span className={"w-20px h-23px " + iconClass + " relative z-4"}></span>
                </div>
                {/*文字*/}
                <div>
                    <div className={"text-zinc-800 text-sm font-semibold font-['Inter']"}>{data.name}</div>
                    <div className={"text-#9C9C9C text-xs font-light font-['Inter']"}>{data.content}</div>
                </div>
            </div>
        );
    };

    const hotList = (circleData: circleDataClass[]) => {
        const sortedData = circleData.slice().sort((a, b) => b.heat - a.heat); // 根据热度排序

        return (
            <div className={"pt-23px"}>
                {sortedData.map((data, index) => (
                    <div key={index}>
                        {hotListCard(data, index)}
                    </div>
                ))}
            </div>
        );
    };
    const circleDataFree: circleDataClass[] = [
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 100
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 10
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 9
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 8
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 7
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 6
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 5
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 4
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 3
        },
        {
            name: "Java基础",
            content: "Java爱好者的共享社区",
            heat: 2
        },
    ]
    const circleDataPay: circleDataClass[] = [
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 100
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 10
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 9
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 8
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 7
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 6
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 5
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 4
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 3
        },
        {
            name: "Java基础付费",
            content: "Java爱好者的共享社区",
            heat: 2
        },
    ]
    const handleSelectChange = (e:any) => {
        setActiveCircleTab(e.target.value)
    }
    return(
        <div className={"w-300px mt-10px pt-10px pr-25px pl-20px"} style={{background:"linear-gradient(141deg, rgba(255, 255, 255, 0.59) 26.03%, rgba(255, 255, 255, 0.00) 60.24%)"}}>
            <div className={"flex justify-between items-end mt-10px mb-13px"}>
                <span className={"font-semibold"}>{title}</span>
                {/*<div>*/}
                {/*    <button className={activeCircleTab === '免费' ? 'fw-600' : 'fw-400 text-#666666'}*/}
                {/*            onClick={() => setActiveCircleTab('免费')}>免费*/}
                {/*    </button>*/}
                {/*    <button className={activeCircleTab === '付费' ? 'fw-600' : 'fw-400 text-#666666'}*/}
                {/*            onClick={() => setActiveCircleTab('付费')}>付费*/}
                {/*    </button>*/}
                {/*</div>*/}
                <div className={"relative"}>
                    <select name="circleSelect" id="circleSelect" onChange={handleSelectChange} className={"w-60px h-18px bg-transparent pl-10px flex text-xs justify-center items-center text-primary border border-primary rounded-full custom-arrow"}>
                        <option value="免费">免费</option>
                        <option value="付费">付费</option>
                    </select>
                    <Image src={"/images/community/circle/Arrow.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-30%"}/>
                </div>
            </div>
            <div>
                {activeCircleTab === '免费' ? hotList(circleDataFree) : hotList(circleDataPay)}
            </div>
        </div>
    )
}

export default CircleRankingList
