"use client"
import Image from "next/image";
import React, {useState} from "react";
import CircleTheMainInfoCard from "@/components/community/circle/CircleTheMainInfoCard";
import CircleRankingList from "@/components/community/circle/CircleRankingList";
import IconsGroup from "@/components/community/common/IconsGroup";
import {DynamicCard, DynamicCardClass} from "@/components/community/recommend/DynamicCard";

const recommend = () => {
    const recommendData:DynamicCardClass[] = [
        {
            id:1,
            title: "AIDL如何分片传输大量Parcelable数据列表",
            content: "如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实现并不轻松，虽然于团来…",
            labels: ["图片","视频"],
            avatar: "/images/platform/model/Avatar.png",
            name: "李明",
            likes: 22
        },
        {
            id:2,
            title: "AIDL如何分片传输大量Parcelable数据列表",
            content: "如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实现并不轻松，虽然于团来…",
            labels: ["图片","视频"],
            avatar: "/images/platform/model/Avatar.png",
            name: "李明",
            likes: 22
        },
        {
            id:3,
            title: "AIDL如何分片传输大量Parcelable数据列表",
            content: "如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实现并不轻松，虽然于团来…",
            labels: ["图片","视频"],
            avatar: "/images/platform/model/Avatar.png",
            name: "李明",
            likes: 22
        },
    ]
    return (
        <div className={"space-y-15px ml-2.78vw mr-27px"}>
            {recommendData.map((item,index)=>(
                <div key={index}>{DynamicCard(item)}</div>
            ))}
            <div>{circleRecommendation()}</div>
            {recommendData.map((item,index)=>(
                <div key={index}>{DynamicCard(item)}</div>
            ))}
            <div>{circleRecommendation()}</div>
            {recommendData.map((item,index)=>(
                <div key={index}>{DynamicCard(item)}</div>
            ))}
            <div>{circleRecommendation()}</div>
        </div>
    )
}

// 右边部分
const Right = () => {
    return (
        <div className={"fixed top-56px right-20px h-auto overflow-y-auto max-h-screen hide-scrollbar"}>
            {/*顶部部分*/}
            <CircleTheMainInfoCard></CircleTheMainInfoCard>
            {/*圈子热搜*/}
            <CircleRankingList title={"圈子热搜"}></CircleRankingList>
            {/*底部icon部分*/}
            <IconsGroup></IconsGroup>
        </div>
    )
}
const circleRecommendation = () => {
    return (
        <div>
            <div className={"flex justify-between items-center"}>
                <span className={"text-zinc-800 text-xs fw-600 text-zinc-500"}>圈子推荐</span>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-exchange w-12px h-12px mr-7px"}></span>
                    <span className={"text-red-500 text-xs font-semibold"}>换一换</span>
                </div>
            </div>
            <div className={"flex space-x-14px h-106px"}>
                <div className={"relative"}>
                    <Image src={"/images/community/recommend/Card.png"} alt={"card"} width={195} height={158}></Image>
                    <span
                        className={"absolute bottom-0 text-xs text-base-100 flex justify-center items-center w-[195px] h-[16px] bg-#141313  bg-opacity-70"}>人工智能圈</span>
                </div>
                <div className={"relative"}>
                    <Image src={"/images/community/recommend/Card.png"} alt={"card"} width={195} height={158}></Image>
                    <span
                        className={"absolute bottom-0 text-xs text-base-100 flex justify-center items-center w-[195px] h-[16px] bg-#141313  bg-opacity-70"}>我的世界</span>
                </div>
                <div className={"relative"}>
                    <Image src={"/images/community/recommend/Card.png"} alt={"card"} width={195} height={158}></Image>
                    <span
                        className={"absolute bottom-0 text-xs text-base-100 flex justify-center items-center w-[195px] h-[16px] bg-#141313  bg-opacity-70"}>酷girl极氪</span>
                </div>
                <div className={"relative"}>
                    <Image src={"/images/community/recommend/Card.png"} alt={"card"} width={195} height={158}></Image>
                    <span
                        className={"absolute bottom-0 text-xs text-base-100 flex justify-center items-center w-[195px] h-[16px] bg-#141313  bg-opacity-70"}>酷girl极氪</span>
                </div>
            </div>
        </div>
    )
}

const follow = () => {
    return (
        <div>follow</div>
    )
}

const discover = () => {
    return (
        <div>discover</div>
    )
}
const HomePage = () => {
    const [activeNavTab, setActiveNavTab] = useState('推荐');
    const renderContent = () => {
        switch (activeNavTab) {
            case '推荐':
                return recommend();
            case '关注':
                return follow();
            case '发现':
                return discover();
            default:
                return recommend(); // 默认显示推荐内容
        }
    };
    return(
        <div>
            {/*中间主体部分*/}
            <div className={"flex mt-16px"}>
                {/*左侧三个导航栏*/}
                <div className={"justify-between items-end w-10vw"}>
                    <div className={"mb-16px flex flex-col w-10vw"}>
                        <div className={"flex"}>
                            {activeNavTab === '推荐' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                            <button
                                className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === '推荐' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                                onClick={() => setActiveNavTab('推荐')}
                            >
                                推荐
                            </button>
                            {activeNavTab === '推荐' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        </div>
                        <div className={"flex"}>
                            {activeNavTab === '关注' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                            <button
                                className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === '关注' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                                onClick={() => setActiveNavTab('关注')}
                            >关注
                            </button>
                            {activeNavTab === '关注' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        </div>
                        <div className={"flex"}>
                            {activeNavTab === '发现' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                            <button
                                className={ "pr-4.5vw h-48px w-10vw " + (activeNavTab === '发现' ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929" : "bg-transparent hover:text-primary text-#646464")}
                                onClick={() => setActiveNavTab('发现')}
                            >发现
                            </button>
                            {activeNavTab === '发现' ? <Image src={"/images/community/title/SelectNav.png"} alt={"nav"} width={1} height={48}/> : ''}
                        </div>
                    </div>
                </div>
                {renderContent()}
            </div>
            {/*右边部分*/}
            {Right()}
        </div>
    )
}

export default HomePage
