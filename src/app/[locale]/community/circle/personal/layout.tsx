"use client";

import { useEffect, useRef, useState } from "react";
import { PersonalCircleHeaderCard } from "@/components/community/personalCircle/HeaderCard";
import { SmallHeaderCard } from "@/components/community/personalCircle/SmallHeaderCard";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React from "react";

export default function PersonalCirclePageLayout({ children }: any) {
    const [activeNavTab, setActiveNavTab] = useState("动态");
    const router = useRouter()
    const pathName = usePathname();
    const sideBars = ["动态", "课程", "素材", "聊天"];
    const handleBarClick = (barName: string, index: number) => {
        setActiveNavTab(barName);
        // 拼接分完之后的前三个
        const path = pathName.split("/") as string[]
        const url = path.slice(0, 5).join("/")
        switch (index) {
            case 1:
                router.push(`${url}/dynamic`)
                break;
            case 2:
                router.push(`${url}/course`)
                break;
            case 3:
                router.push(`${url}/material`)
                break;
            case 4:
                router.push(`${url}/chatroom`)
                break;
        }
    };
    const sideBar = (barName: string, index: number) => {
        return (
            <div className="flex flex-row">
                {activeNavTab === barName && (
                    <Image
                        src={"/images/community/title/SelectNav.png"}
                        alt={"nav"}
                        width={1}
                        height={48}
                    />
                )}
                <button
                    className={
                        "pr-4.5vw h-48px w-10vw " +
                        (activeNavTab === barName
                            ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929"
                            : "bg-transparent hover:text-primary text-#646464")
                    }
                    onClick={() => handleBarClick(barName, index)}
                >
                    {barName}
                </button>
                {activeNavTab === barName && (
                    <Image
                        src={"/images/community/title/SelectNav.png"}
                        alt={"nav"}
                        width={1}
                        height={48}
                    />
                )}
            </div>
        );
    };

    const [isTop, setIsTop] = useState(false);
    const topModal = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        const handleScroll = () => {
            const rect = topModal.current?.getBoundingClientRect();
            if (rect) {
                console.log(rect.top);
                setIsTop(rect.top < 40);
            }
        };

        // 添加滚动事件监听
        window.addEventListener('scroll', handleScroll);

        // 在组件卸载时清除事件监听
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []); // 依赖项为空，确保仅在组件挂载和卸载时执行

    // 是是否展示右侧信息
    const [showRightInfo, setShowRightInfo] = useState(true);
    useEffect(() => {
        pathName.includes("course-detail") ? setShowRightInfo(false) : setShowRightInfo(true)
    }, [pathName]);
    // 创建指引
    const [showSetting, setShowSetting] = useState(true);
    const settingAndGuide = [
        "确认圈子名字，简介",
        "确认加入圈子模式和费用",
        "确认圈子名字，简介",
        "建议编辑内容后再发布",
        "建议先邀请初期成员",
    ];

    const CreateGuidelines = (content: string, showSetting: boolean) => {
        return (
            <div className="w-full h-[46px] flex flex-row items-center">
                <div className="w-[8.29px] h-[8.29px] rotate-[43.05deg] bg-#9d9d9d" />
                <div className="text-zinc-500 text-sm font-normal font-['Inter'] ml-6px">
                    {content}
                </div>
                {showSetting && (
                    <div className="flex flex-1 justify-end">
                        <button className="w-23px h-23px min-w-23px min-h-23px btn btn-circle bg-transparent">
                            <div className="i-my-icons-setting w-[13.65px] h-[12.90px]"></div>
                        </button>
                    </div>
                )}
            </div>
        );
    };

    const [showToast, setShowToast] = useState(false);
    const [toastContent, setToastContent] = useState("圈子已正式生效，用户可搜索和加入");
    const showToastFunc = (content: string) => {
        setShowToast(true);
        setToastContent(content);
        setTimeout(() => {
            setShowToast(false);
        }, 2000);
    }

    const mainBody = useRef<HTMLDivElement | null>(null);

    return (
        <div className="w-full h-full flex flex-row relative">
            <div className="absolute w-1px h-1px top-166px z-9999" ref={topModal}></div>
            <div
                className={
                    "flex w-10vw h-full mt-16px mr-20px fixed top-40px left-70px bg-#EBEDF0"
                }
            >
                <div className={"mb-16px flex flex-col w-10vw z-99999"}>
                    {sideBars.map((item, index) => (
                        <div key={index}>{sideBar(item, index + 1)}</div>
                    ))}
                </div>
            </div>
            <div className={"bg-#EBEDF0 flex flex-col flex-1 ml-11.4vw mr-20px"}>
                {/*正文*/}
                <div className={" flex flex-col relative"}>
                    {/*头部*/}
                    <div className={"w-full"}>
                        <div className=" h-240px">
                            <PersonalCircleHeaderCard showToastFunc={showToastFunc} />
                        </div>
                        {isTop && <div className="absolute w-full top-0px left-0px h-64px mr-20px">
                            <SmallHeaderCard />
                        </div>}
                    </div>
                    {/*主体*/}
                    <div ref={mainBody} className={`flex flex-row w-full`}>
                        <div className={`flex flex-1 ${showRightInfo ? "pt-30px" : "pt-11px"} ml-20px 
                        ${isTop && showRightInfo ? `h-930px overflow-y-auto mr-320px` : ""}`}>
                            {/* 将setShowRightInfo作为参数传给children */}
                            {children}
                        </div>
                        {/* 圈子成员 */}
                        {showRightInfo && <div className={`${isTop ? "fixed right-21px top-98px flex" : ""} 
                        w-[300px] h-[181px] bg-gradient-to-br from-gray-50 to-gray-200 rounded-[3px] mt-10px flex flex-col`}>
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] pt-10px pb-8px pl-20px">
                                圈子成员
                            </div>
                            <div className="w-[300px] h-[72px] bg-gray-50 flex flex-row items-center pl-20px py-17px">
                                <button className="w-42px h-42px btn btn-circle min-h-42px min-h-42px bg-white">
                                    <Image
                                        src={
                                            "/images/community/circle/avtar_personal.png"
                                        }
                                        alt={"nav"}
                                        width={42}
                                        height={42}
                                        className="w-42px h-42px rounded-full"
                                    />
                                </button>
                                <div className="flex flex-col ml-13px">
                                    <div className="flex flex-row">
                                        <div className="text-zinc-800 text-sm font-normal font-['Inter']">
                                            Tomboy
                                        </div>
                                        <div className="text-zinc-500 text-sm font-normal font-['Inter'] ml-11px">
                                            3D动画设计师
                                        </div>
                                        <div className="w-[45px] h-[18px] bg-orange-100 rounded-[3px] text-center ml-8px">
                                            <div className="text-yellow-500 text-xs font-normal line-height-18px">
                                                圈主
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-#9C9C9C text-xs font-light font-['Inter']">
                                        健身达人
                                    </div>
                                </div>
                            </div>
                            <div className="w-[300px] h-[72px] bg-gray-50 flex flex-row items-center pl-20px py-17px">
                                <button className="w-42px h-42px flex justify-center items-center border-1 border-primary rounded-full btn btn-circle min-h-42px min-h-42px bg-white">
                                    <div className="i-my-icons-invite w-27px h-27px mb-3px" />
                                </button>
                                <div className="flex flex-col ml-13px">
                                    <div className="text-zinc-800 text-sm font-normal font-['Inter']">
                                        邀请成员
                                    </div>
                                </div>
                            </div>

                            {/* 创建指引 */}
                            {showSetting && (
                                <div className="w-[300px] h-[267px] bg-gradient-to-b from-#FFFFFF96 to-#FFFFFF00  rounded-[3px] py-10px px-20px mt-17px">
                                    <div className="w-full flex flex-row">
                                        <div className="text-zinc-800 text-base font-semibold font-['Inter']">
                                            创建指引
                                        </div>
                                        <div className="w-20px h-20px flex items-center flex-1 justify-end">
                                            <button
                                                onClick={() =>
                                                    setShowSetting(false)
                                                }
                                                className="btn btn-circle min-h-28px min-w-28px max-w-28px max-h-28px mt-3px bg-transparent"
                                            >
                                                <div className="i-my-icons-normalerror w-20px h-20px" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="mt-8px">
                                        {settingAndGuide.map((guide, index) => (
                                            <div key={index}>
                                                {CreateGuidelines(
                                                    guide,
                                                    index < 3 ? true : false
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>}
                    </div>
                </div>
            </div>
            {/* toast */}
            {showToast && <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#53423E94] to-[#2C2524] 
            text-white text-center line-height-60px w-462px h-60px rounded-20px z-999999`}>
                {toastContent}
            </div>}
        </div>
    );
}
