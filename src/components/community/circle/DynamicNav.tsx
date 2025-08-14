import CirclePeople from "@/components/community/circle/CirclePeople";
import Image from 'next/image'
import React, { useState } from "react";


const DynamicNav = (circleId: string) => {
    // const getPostsFeedsData:GetPostsFeedsRequest = {
    //     page:1,
    //     cursor:0,
    //     limit:10,
    //     circleId:circleId
    // }
    // const {postsFeedsData,postsFeedsError,isPostsFeedsLoading} = useGetPostsFeeds(getPostsFeedsData);
    // console.log(postsFeedsData);


    // 获取所有免费动态
    const dynamicData = [{}]

    // 动态卡片
    const dynamicCard = () => {
        return (
            <div>
                <div className={"w-full h-213px bg-base-100 pt-22px pl-33px pr-40px"}>
                    {/*标题和时间*/}
                    <div className={"flex justify-between items-center"}>
                        <div>
                            <span
                                className="text-zinc-800 text-xl font-semibold mr-10px font-['PingFang+SC']">ChatGPT规模化服务的经验与教训 </span>
                            <span className={"i-my-icons-hot1"}></span>
                        </div>
                        <div>16小时前</div>
                    </div>
                    {/*内容*/}
                    <div
                        className={"w-755px text-#9c9c9c font-normal mt-10px mb-10px font-['PingFang+SC']"}>OpenAl发布ChatGPT，以很多人未曾预料的速度迅速走红。由干在ChatGPT中短时间内用户量的暴涨，导致ChatGPT服务器过载，迫使OpenAl停止新用户的注册。ChatGPT发布这一年，情景发生....
                    </div>
                    {/*标签*/}
                    <div
                        className="w-57px h-20px bg-#F7F7FC rounded-[3px] border flex justify-center items-center text-#507999 text-12px font-light">
                        <span>图片</span>
                    </div>
                    {/*头像信息*/}
                    <div className={"flex items-center mt-22px mb-19px"}>
                        <span className={"border border-primary rounded-full"}><Image
                            src={"/images/platform/model/Avatar.png"}
                            alt={"avatar"} width={32}
                            height={32}></Image></span>
                        <span className={"ml-11px mr-10px"}>李明</span>
                        <span className={"text-#9E9E9E text-lg"}>新智元</span>
                    </div>
                </div>
                {/*点赞评论转发*/}
                <div
                    className={"flex w-full h-32px bg-base-100 text-14px justify-between items-center border-t border-#DEDEDE"}>
                    <div className={"flex justify-center items-center flex-1"}>
                        <span className={"w-14px h-14px i-my-icons-circle_post_like mr-4px"}></span>
                        <span className={" text-#9d9d9d"}>1.0w</span>
                    </div>
                    <div className={"flex justify-center items-center flex-1"}>
                        <span className={"w-15px h-14px i-my-icons-collection mr-8px"}></span>
                        <span className={"ml-[-6px] text-#9d9d9d"}>1.5w</span>
                    </div>
                    <div className={"flex justify-center items-center flex-1"}>
                        <span className={"w-14px h-14px i-my-icons-circle_post_comment mr-4px"}></span>
                        <span className={" text-#9d9d9d"}>1.2w</span>
                    </div>
                </div>
            </div>
        )
    }

    // 判断是否显示
    const show = true

    return <div className={"flex justify-between ml-20px w-full"}>
        <div className="flex flex-col w-full pr-40px pt-20px">
            {show && (
                <div className="w-full flex bg-#29303AB3 h-52px rounded-4px justify-between">
                    <div className="text-#fff text-base lh-16px flex items-center pl-19px py-16px">
                        <div className="i-my-icons-white_bell w-12px h-12px"></div>
                        <div className="ml-13.51px">直播通知</div>
                        <div className="w-2px h-31px bg-#fff ml-20px"></div>
                        <div className="ml-9px">《开启智元》，直播每周六 18：00 准时开始，关注通知</div>
                    </div>
                    <div className="pr-28px py-11px">
                        <button className="min-w-0 min-h-0 w-105px h-31px p-0 flex items-center justify-center btn bg-#fff rounded-40px">
                            <div className="i-my-icons-bell w-10.68px h-11.92px"></div>
                            <div className="text-#242424 font-400 text-sm lh-17px ml-5.25px">开启通知</div>
                        </button>
                    </div>
                </div>
            )}
            <div className={`w-full flex flex-row items-center justify-between ${show && "mt-28px"}`}>
                <div className="flex items-center">
                    <span className="font-500 text-sm text-#878787 lh-12px">圈子动态</span>
                    <span className="font-600 text-xs lh-12px text-#BABABA ml-9px">加入圈子可查看全部付费内容</span>
                </div>
                <div className={"w-60px"}>
                    <select name="dynamicSelect" id="dynamicSelect" title={"全部"} className={"w-60px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-primary border border-primary rounded-full"}>
                        <option value="all">全部</option>
                        <option value="free">免费</option>
                    </select>
                    {/* <Image src={"/images/community/circle/Arrow.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"} /> */}
                </div>
            </div>
            <div className="flex w-full mt-10px">
                {dynamicData.length <= 0 ? (
                    <div className="flex flex-col w-full h-600px items-center justify-center">
                        <Image
                            src={"/images/community/circle/box.png"}
                            alt={"nav"}
                            width={99}
                            height={87}
                        />
                        <div className="text-#9D9D9D text-xs font-medium font-['Inter'] mt-24px">
                            暂无动态
                        </div>
                    </div>
                ) : (
                    <div className={"space-y-10px w-full"}>
                        <div className={"justify-center space-y-10px flex flex-col w-full"}>
                            {dynamicCard()}
                            {dynamicCard()}
                            {dynamicCard()}
                            {dynamicCard()}
                            {dynamicCard()}
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
}

export default DynamicNav
