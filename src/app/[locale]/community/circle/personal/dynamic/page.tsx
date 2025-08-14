"use client"

import { DynamicSimpleCard } from "@/components/community/personalCircle/dynamic/DynamicSimpleCard";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import EditorPage from "../../editor/page";
import { useGetDynamicPublishStatus } from "@/app/api/circle/personalCircel/Dynamic";

export interface DynamicProps {
    id: number;
    title: string;
    content: string;
    tags: string[];
    avatar: string;
    name: string;
    circlebName: string;
    time: string;
    isTop: boolean;
}

export default function PersonalDynamic() {

    const router = useRouter()
    const pathname = usePathname()
    let editUrl = "";
    const handlePublishDynamic = () => {
        // 拼接分完之后的前三个
        const path = pathname.split("/") as string[]
        const url = path.slice(0, 4).join("/")
        router.push(url + "/editor")
    };

    // 判断圈子是否有动态
    const [hasDynamic, setHasDynamic] = useState<boolean>(true); // [TODO] 从后端获取

    // 动态列表
    const [dynamicList, setDynamicList] = useState<DynamicProps[]>([
        {
            id: 1,
            title: "这是标题",
            content: "如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子啊，看出来跟踪默认 Ul的实不轻松，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实不轻…如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子啊，看出来跟踪默认 Ul的实不轻松，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实不轻…如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子啊，看出来跟踪默认 Ul的实不轻松，到M2效果真的是一个体力活类如下所示是本次升级适配里的示例代码总和，其实 M3 模式下降级，到M2效果真的是一个体力活类似上面三个典型的例子啊，看出来跟踪默认 Ul的实不轻松，到M2效果真的是一个体力活类似上面三个典型的例子，看出来跟踪默认 Ul的实不轻…似上面三个典型的例子，看出来跟踪默认 Ul的实不轻…",
            tags: ["标签1", "标签2"],
            avatar: "/images/community/circle/avtar_personal.png",
            name: "天明",
            circlebName: "圈子名",
            time: "2021-10-10",
            isTop: false,
        },
        {
            id: 2,
            title: "这是标题",
            content: "这是内容",
            tags: ["标签1", "标签2"],
            avatar: "/images/community/circle/avtar_personal.png",
            name: "天明",
            circlebName: "圈子名",
            time: "2021-10-10",
            isTop: false,
        },
        {
            id: 3,
            title: "这是标题",
            content: "这是内容",
            tags: ["标签1", "标签2"],
            avatar: "/images/community/circle/avtar_personal.png",
            name: "天明",
            circlebName: "圈子名",
            time: "2021-10-10",
            isTop: false,
        },
        {
            id: 4,
            title: "这是标题",
            content: "这是内容",
            tags: ["标签1", "标签2"],
            avatar: "/images/community/circle/avtar_personal.png",
            name: "天明",
            circlebName: "圈子名",
            time: "2021-10-10",
            isTop: false,
        },
    ]);


    const handleDynamicProp = (dynamicProp: DynamicProps) => {
        // 修改dynamicList对应的值
        const index = dynamicList.findIndex((item) => item.id === dynamicProp.id);
        const newDynamicList = [...dynamicList];
        newDynamicList[index] = dynamicProp;
        setDynamicList(newDynamicList);
    }

    useEffect(() => {
        if (dynamicList.length === 0) {
            setHasDynamic(false);
        }
    }, [dynamicList]);

    // 是否显示Toast
    const [showPublishSuccess, setShowPublishSuccess] = useState<boolean>(false)
    const { togglePublishStatus, getPublish } = useGetDynamicPublishStatus();
    useEffect(() => {
        setShowPublishSuccess(getPublish());
        setTimeout(() => {
            togglePublishStatus(false)
            setShowPublishSuccess(false)
        }, 2000)
    }, [showPublishSuccess, getPublish, togglePublishStatus])

    return (
        <div className="flex flex-col w-full mr-40px">
            <div className="text-zinc-500 text-xs font-semibold font-['Inter']">
                圈子通知
            </div>
            <div className="min-h-[60px] bg-white mt-9px flex flex-row items-center px-10px relative">
                <select
                    className="w-[77px] h-8 rounded-sm shadow-inner border border-orange-600 text-orange-600 text-xs font-medium 
        outline-none"
                >
                    <option value="1">圈子通知</option>
                    <option value="2">直播通知</option>
                </select>
                <div className="w-[2px] h-[46px] bg-stone-300 mx-11px" />
                <div className="flex flex-1 h-8 bg-#EBEDF0  rounded-sm shadow-inner border border-zinc-300 flex items-center">
                    <input
                        placeholder="编辑通知内容"
                        className="text-#292929 w-full text-xs font-medium font-['Inter'] bg-#EBEDF0 outline-none pl-10px"
                    />
                </div>
                <button className="w-[54.26px] h-8 rounded-sm shadow-inner border border-rose-200 ml-11px btn min-h-8 min-w-54.26px p-0 bg-white">
                    <div className="text-orange-300 text-xs font-medium font-['Inter']">
                        删除
                    </div>
                </button>
                <button className="w-[54.26px] h-8 rounded-sm shadow-inner border border-rose-200 ml-7.48px btn min-h-8 min-w-54.26px p-0 bg-white">
                    <div className="text-orange-300 text-xs font-medium font-['Inter']">
                        确定
                    </div>
                </button>
            </div>
            <div className="text-zinc-500 text-xs font-semibold mt-10px">
                圈子动态
            </div>
            <div className="min-h-[60px] bg-white rounded-[3px] shadow mt-10px flex flex-row items-center px-10px">
                <Image
                    src={"/images/community/circle/avtar_personal.png"}
                    alt={"nav"}
                    width={42}
                    height={42}
                    className="w-42px h-42px rounded-full"
                />
                <div className="text-#9C9C9C  text-sm font-medium font-['Inter'] ml-12px">
                    发表你的动态，文章等内容
                </div>
                <div className="flex flex-1 justify-end">
                    <div onClick={handlePublishDynamic} className="w-[116px] h-7 rounded-[3px] border border-orange-600 flex justify-center items-center btn min-h-7 min-w-116px bg-white">
                        <div className="w-[51px] h-[18px] text-orange-600 text-xs font-medium font-['Inter']">
                            发表动态
                        </div>
                    </div>
                </div>
            </div>
            {hasDynamic ? (
                // 遍历动态列表
                <div className="flex flex-col w-full items-center justify-center pb-10px">
                    {
                        dynamicList.map((dynamic, index) => (
                            <DynamicSimpleCard
                                key={index}
                                handleDynamicProp={(dynamicProp) => handleDynamicProp(dynamicProp)}
                                {...dynamic}
                            />
                        ))
                    }
                </div>
            ) : (
                <div className="flex flex-col w-full min-h-263px h-full items-center justify-center">
                    <Image
                        src={"/images/community/circle/box.png"}
                        alt={"nav"}
                        width={99}
                        height={87}
                        className="mt-104px"
                    />
                    <div className="text-#9D9D9D text-xs font-medium font-['Inter'] mt-24px">
                        暂无动态
                    </div>
                </div>
            )}
            {showPublishSuccess && (
                <div
                    className="fixed top-40% left-37% w-462px h-60px border-2px rounded-10px text-base-100 text-14px flex justify-center items-center"
                    style={{
                        background:
                            "linear-gradient(271deg, rgba(44, 37, 36, 0.90) 21.99%, rgba(83, 66, 62, 0.90) 82.24%)",
                        strokeWidth: "2px",
                        stroke: "rgba(225, 225, 225, 0.41)",
                    }}
                >
                    发布动态成功
                </div>
            )}
        </div >
    );
};
