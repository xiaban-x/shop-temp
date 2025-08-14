"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import HeadIntroduce from "@/components/community/circle/HeadIntroduce";
import ChatNav from "@/components/community/circle/ChatNav";
import HeadIntroduceNotAtTop from "@/components/community/circle/HeadIntroduceNotAtTop";
import { Message } from "@/app/[locale]/community/service/[list]/detail/chat/page";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import CirclePeople from "@/components/community/circle/CirclePeople";
import CircleTheMainRecommendCard from "@/components/community/circle/CircleTheMainRecommendCard";
import CircleTheMainInfoCard from "@/components/community/circle/CircleTheMainInfoCard";
import IconsGroup from "@/components/community/common/IconsGroup";
const messagesDemo: Message[] = [
    {
        name: "Jobli",
        content: "你好，有什么可以帮助你的吗？",
        sender: "other"
    },
    {
        name: "Tomboy",
        content: "你好，有什么可以帮助你的吗？",
        sender: "other"
    }
]

export default function CircleDetailPageLayout({ children }: any) {
    // 当前圈子是否已加入
    const [isJoin, setIsJoin] = useState(false);

    const [activeNavTab, setActiveNavTab] = useState("动态");
    //判断当前页面是否位于最顶部
    const [isAtTop, setIsAtTop] = useState(true);
    //管理发送的信息，主要用来控制发送服务信息
    const [messages, setMessages] = useState(messagesDemo);
    //管理用户在圈子聊天界面输入框的状态
    const [inputMessage, setInputMessage] = useState(""); // 用户输入

    const handleScroll = () => {
        const scrollTop = window.pageYOffset;
        setIsAtTop(scrollTop === 0);
    };
    const handleNavTabChange = (tabName: string) => {
        setActiveNavTab(tabName);
    };
    //拿到路由里的query参数
    const searchParams = useSearchParams();
    const circleId = searchParams.get("circleId");
    // const renderContent = () => {
    //     switch (activeNavTab) {
    //         case "动态":
    //             return DynamicNav(circleId!);
    //         case "课程":
    //             return <CourseNav setActiveNavTab={handleNavTabChange} />;
    //         case "课程详情":
    //             return (
    //                 <CourseDetail
    //                     setShowCourseToast={handleClickCourse}
    //                     setShowCommentToast={handleClickComment}
    //                 />
    //             );
    //         case "素材":
    //             return (
    //                 <MaterialNav
    //                     setShowMaterialToast={setShowMaterialToast}
    //                     setShowMaterialSuccessToast={setShowMaterialSuccessToast}
    //                 />
    //             );
    //         case "聊天":
    //             return ChatNav(isAtTop, messages, setMessages, inputMessage, setInputMessage);
    //         default:
    //             return DynamicNav(circleId!);
    //     }
    // };

    const sideBar = (barName: string, index: number) => {

        return (barName != "聊天" ? (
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
        ) : (
            <div className={"flex"}>
                {activeNavTab === "聊天" ? (
                    <Image
                        src={"/images/community/title/SelectNav.png"}
                        alt={"nav"}
                        width={1}
                        height={48}
                    />
                ) : (
                    ""
                )}
                <button
                    className={
                        "pr-4.5vw h-48px w-10vw " +
                        (activeNavTab === "聊天"
                            ? "hover:text-primary text-primary font-semibold bg-#FFE5D9 bg-opacity-40 rounded-[3px] border-#292929"
                            : "bg-transparent hover:text-primary text-#646464")
                    }
                    onClick={() => setActiveNavTab("聊天")}
                    onMouseEnter={() => setIsChat(true)}
                    onMouseLeave={() => setIsChat(false)}
                >
                    <div className="w-full flex justify-center items-center pb-13px">
                        <span className="relative ">
                            聊天
                            <span className={`${isChat || activeNavTab === "聊天" ? "i-my-icons-lock_orange" : "i-my-icons-lock"} absolute w-13px h-13px -right-24px top-4px`}></span>
                            <div className={`${isChat || activeNavTab === "聊天" ? "text-primary" : "text-#9D9D9D"} absolute -bottom-12px w-150px text-start mt-1px left-0 h-12px text-xs font-400 lh-12px`}>加入圈子可与成员畅聊</div>
                        </span>

                    </div>
                </button>
                {activeNavTab === "聊天" ? (
                    <Image
                        src={"/images/community/title/SelectNav.png"}
                        alt={"nav"}
                        width={1}
                        height={48}
                    />
                ) : (
                    ""
                )}
            </div>
        ));
    };


    const sideBars = ["动态", "课程", "素材", "聊天"];
    const router = useRouter()
    const pathName = usePathname();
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
    const [isChat, setIsChat] = useState(false);

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        // return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className={"bg-#EBEDF0 flex"}>
            {/*左侧四个导航栏*/}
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
            {/*正文*/}
            <div className={"w-81.9vw ml-11.4vw"}>
                {/*头部*/}
                <div className={"w-full"}>
                    {isAtTop ? <HeadIntroduce /> : <HeadIntroduceNotAtTop />}
                </div>
                {/*主体*/}
                <div className={"w-full flex pt-20px"}>
                    {children}
                    {/*圈子成员*/}
                    <div className="mt-10px">
                        {activeNavTab == "课程详情" ?
                            (
                                <>
                                    {/*圈主简介*/}
                                    <CircleTheMainInfoCard></CircleTheMainInfoCard>
                                    {/*圈主推荐*/}
                                    <CircleTheMainRecommendCard></CircleTheMainRecommendCard>
                                    <IconsGroup></IconsGroup>
                                </>
                            ) : (
                                <CirclePeople></CirclePeople>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};
