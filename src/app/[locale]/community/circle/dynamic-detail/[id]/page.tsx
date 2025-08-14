"use client"

import { usePathname } from "next/navigation";
import { DynamicProps } from "../../personal/dynamic/page";
import Image from "next/image";
import CircleTheMainRecommendCard from "@/components/community/circle/CircleTheMainRecommendCard";
import { useState } from "react";
import { CommentCard, commentClass } from "@/components/community/comment/CommentCard";
import { MakeComment } from "@/components/community/comment/MakeComment";

export default function DynamicDetail() {
    const pathName = usePathname()
    const path = pathName.split("/");
    const id = path[path.length - 1];
    const dynamic: DynamicProps = {
        id: 1,
        title: "这是标题",
        content: "如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子啊，看出来跟踪默认 Ul的实不轻松，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实不轻…如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子啊，看出来跟踪默认 Ul的实不轻松，到M2效果真的是一个体力活类如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子啊，看出来跟踪默认 Ul的实不轻松，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实不轻…似上面三个典型的例子，看出来跟踪默认 Ul的实不轻…",
        tags: ["标签1", "标签2"],
        avatar: "/images/community/circle/avtar_personal.png",
        name: "天明",
        circlebName: "圈子名",
        time: "2021-10-10",
        isTop: false,
    }
    const authorInfo = () => {
        return (
            <div className={"w-300px bg-#F7F8F9  h-160px pt-13px pr-23px pb-42px pl-23px rounded shadow"}>
                <div className={"flex"}>
                    {/*头像*/}
                    <div className={"relative w-58px h-58px"}>
                        <Image src={"/images/community/recommend/AvatarTopLeftCorner.png"} alt={"pic"} width={17.68}
                            height={17.68} className={"absolute top-[-5px] left-[-5px]"}></Image>
                        <Image src={"/images/community/recommend/Avatar.png"} alt={"avatar"} width={58}
                            height={58} className={"border-primary rounded-4px"}></Image>
                    </div>
                    {/*文字部分*/}
                    <div className={"ml-23px"}>
                        <div className={"flex justify-between items-end w-171px border-b border-opacity-30"}>
                            <span className={"text-sm font-semibold"}>张天明</span>
                            <div className={"flex items-center"}>
                                <span className={"w-15px h-15px mr-2px i-my-icons-engineer"}></span>
                                <span className={"text-zinc-800 text-xs"}>软件工程师</span>
                            </div>
                        </div>
                        <div className={"text-#908787 text-xs"}>我心永恒~</div>
                        <div className={"flex space-x-7px mt-6px"}>
                            <Image src={"/images/community/recommend/Medal.png"} alt={"avatar"} width={19.58}
                                height={15.4}></Image>
                            <Image src={"/images/community/recommend/Medal.png"} alt={"avatar"} width={19.58}
                                height={15.4}></Image>
                            <Image src={"/images/community/recommend/Medal.png"} alt={"avatar"} width={19.58}
                                height={15.4}></Image>
                            <Image src={"/images/community/recommend/Medal.png"} alt={"avatar"} width={19.58}
                                height={15.4}></Image>
                        </div>
                    </div>
                </div>
                {/*简介*/}
                <div className={"text-#8D8D8D text-10px fw-400 mt-15px"}>
                    前微软资深软件工程师，10+年经验，曾担任《人工智能》主编具有丰富的教学经验，备受好评
                </div>
            </div>
        )
    }

    const comments: commentClass[] = [
        {
            id: 1,
            name: "Amy",
            content: "This is a comment",
            avatar: "/images/platform/model/Avatar.png",
            pubTime: "2023-04-11 12:30:00",
            likeCount: 100,
            isRingmaster: false,
            comments: [
                {
                    id: 3,
                    name: "lisa",
                    content: "This is a comment",
                    avatar: "/images/platform/model/Avatar.png",
                    pubTime: "2023-04-11 12:30:00",
                    likeCount: 100,
                    isRingmaster: true,
                    comments: []
                }
            ]
        },
        {
            id: 2,
            name: "Amy",
            content: "This is a comment",
            avatar: "/images/platform/model/Avatar.png",
            pubTime: "2023-04-11 12:30:00",
            likeCount: 100,
            isRingmaster: false,
            comments: []
        },
    ]
    return (
        <div className="w-full h-full flex mt-40px min-h-100vh">
            <div className="w-[164px] flex flex-col ml-5px mt-36px">
                <div className="text-black text-xl font-medium">目录</div>
                <div className="flex w-150px h-48px items-center bg-#FFE5D9">
                    <div className="w-[5px] h-[5px] origin-top-left rotate-45 bg-red-500 ml-8px" />
                    <div className=" text-orange-600 text-sm font-semibold ml-3px">应用程序的生命周期</div>
                </div>
                <div className="flex items-center mt-6px ml-33px">
                    <div className="w-[5px] h-[5px] bg-stone-500 rounded-full" />
                    <div className="text-stone-500 text-sm font-normal ml-3px">步骤一</div>

                </div>
                {/* <div className="flex items-center mt-6px ml-33px">
                    <div className="w-[5px] h-[5px] bg-stone-500 rounded-full" />
                    <div className="text-stone-500 text-sm font-normal ml-3px">步骤二</div>
                </div>
                <div className="flex w-150px h-48px items-center ml-8px">
                    <div className="w-[5px] h-[5px] origin-top-left rotate-45 bg-stone-500" />
                    <div className="w-[152px] text-stone-500 text-sm font-medium font-['Inter'] ml-3px">InheritedWidge应用</div>
                </div> */}
            </div>
            <div className="flex flex-col flex-1 h-full min-h-100vh bg-white mt-20px mr-19px ml-25px">
                <div className="w-full bg-white rounded-[3px] shadow pt-18px pb-10px px-23px">
                    <div className="text-zinc-800 text-base font-semibold font-['Inter']">AIDL如何分片传输大量Parcelable数据列表</div>
                    <div className="w-full text-#9C9C9C text-sm font-light font-['Inter'] mt-5px">看出来跟踪默认 UChatGPT·具有同类产品具备的一些特性，例如对话能力，能够在同一个会话期间内回答上下文相关的后续问题。然而， 其在短时间内引爆全球的原因在于，在网友们晒出的截图中，ChatGPT不仅能流畅地与用户话，甚至能写诗....</div>
                    <div className="flex mt-11px">
                        <div className="p-5px bg-slate-50 rounded-[1px]">
                            <div className="h-3.5 text-slate-500 text-[10px] font-normal text-center">图片</div>
                        </div>
                        <div className="flex flex-1 justify-end">
                            <div className=" h-[11.05px] text-#9C9C9C text-xs font-normal font-['Inter']">17小时前</div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col pt-46px px-24px">
                    <div className="flex">
                        <div className="w-[14.14px] h-[14.14px] rotate-45 bg-orange-600 bg-opacity-25 border border-red-500 transform translate-y-5px">
                            <div className="w-[4.95px] h-[15.56px] -rotate-45 text-orange-600 text-xs font-normal transform translate-x-3px -translate-y-1px ">1</div>
                        </div>
                        <div className="w-44 h-[21.60px] text-black text-base font-semibold ml-20px">应用程序的生命周期</div>
                    </div>
                    <div className="w-full h-20 text-neutral-600 text-sm font-normal font-#4D4B4B py-10px">
                        使用“WidgetsBindingObserver”来跟踪您的应用程序的生命周期。此观察器允许您在应用程序恢复、暂停或不活动时接收回调，这可以帮助您识别性能瓶颈并优化应用程序的行为。暂停或不活动时接收回调，这可以帮助您识别性能瓶颈并优化应用程序的行为。
                    </div>
                    <div className="flex">
                        <div className="w-[16px] h-[16px] bg-orange-600 bg-opacity-25 border border-red-500 rounded-full flex justify-center items-center">
                            <div className=" text-orange-600 text-xs font-normal">1</div>
                        </div>
                        <div className="lh-20px text-black text-sm font-normal ml-20px">步骤一</div>
                    </div>
                    <div className="w-full h-20 text-#4D4B4B text-sm font-normal py-10px">使用“RepaintBoundary”小部件来隔离导致性能问题的应用程序“RepaintBoundary”小部件可用于包装导致性能问题的小部件，以便应用程序的其余部分可以继续平稳运行。</div>
                    <div className="w-full flex justify-center">
                        <Image
                            src={"/images/community/circle/code.png"}
                            alt={"arrow"}
                            width={706}
                            height={295} />
                    </div>
                    <div className="w-full flex flex-row justify-center mt-26px space-x-100px">
                        <div className="flex flex-col w-[59.93px] relative items-center">
                            <div className="w-full h-[60px] bg-#FCFAFA rounded-full flex justify-center items-center">
                                <div className="i-my-icons-support_black w-30px h-28px"></div>
                            </div>
                            <div className="text-zinc-800 text-sm font-medium font-['Inter'] mt-6px">点赞</div>
                            <div className="absolute top-0 right-0 text-#787878  text-sm font-normal">99</div>
                        </div>
                        <div className="flex flex-col w-[59.93px] relative items-center">
                            <div className="w-full h-[60px] bg-#FCFAFA rounded-full flex justify-center items-center">
                                <div className="i-my-icons-collection w-30px h-28px"></div>
                            </div>
                            <div className="text-zinc-800 text-sm font-medium font-['Inter'] mt-6px">收藏</div>
                            <div className="absolute top-0 right-0 text-#787878  text-sm font-normal">99</div>
                        </div>
                        <div className="flex flex-col w-[59.93px] relative items-center">
                            <div className="w-full h-[60px] bg-#FCFAFA rounded-full relative">
                                <div className="i-my-icons-forward1 w-24px h-22px absolute top-24px left-19px"></div>
                                <div className="i-my-icons-forward2 w-18px h-18px absolute top-14px left-22px"></div>
                            </div>
                            <div className="text-zinc-800 text-sm font-medium font-['Inter'] mt-6px">转发</div>
                            <div className="absolute top-0 right-0 text-#787878  text-sm font-normal">99</div>
                        </div>
                    </div>
                    <div className="w-full h-[0px] border border-#E4E4E4  mt-21px"></div>

                </div>
                <div className="w-full flex mt-20px">
                    <div className="w-[231.28px] text-black text-base font-semibold font-['Inter'] ml-21px">动态评论 3</div>
                    <div className="flex flex-1 justify-end space-x-5px mr-27px">
                        <div className="text-orange-600 text-sm font-semibold font-['Inter']">最热</div>
                        <div className="w-0 h-5 border-1px border-stone-500"></div>
                        <div className="text-stone-500 text-sm font-normal font-['Inter']">最新</div>
                    </div>
                </div>
                <div className="mt-15px">
                    <MakeComment />
                </div>
                <div className="mt-50px">
                    <div className={"space-y-20px"}>
                        {comments.map((item) => (
                            <CommentCard key={item.id} {...item} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex flex-col mt-20px mr-5">
                {authorInfo()}
                <div className="min-h-100vh">
                    <CircleTheMainRecommendCard />
                </div>
            </div>
        </div>
    );

}