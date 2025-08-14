import IconsGroup from "@/components/community/common/IconsGroup";
import React from "react";
import Image from "next/image";

interface peopleInfoClass {
    avatar: string,
    name: string,
    identity: string,
    introduce: string,
    isRingmaster: boolean
}
const CirclePeople = () => {
    const peopleInfo: peopleInfoClass[] = [
        {
            avatar: '/images/platform/model/Avatar.png',
            name: 'Lisa J',
            identity: '教师',
            introduce: '爱分享的丽萨',
            isRingmaster: true
        },
        {
            avatar: '/images/platform/model/Avatar.png',
            name: 'Lisa J',
            identity: '教师',
            introduce: '爱分享的丽萨',
            isRingmaster: false
        },
        {
            avatar: '/images/platform/model/Avatar.png',
            name: 'Lisa J',
            identity: '教师',
            introduce: '爱分享的丽萨',
            isRingmaster: false
        },
        {
            avatar: '/images/platform/model/Avatar.png',
            name: 'Lisa J',
            identity: '教师',
            introduce: '爱分享的丽萨',
            isRingmaster: false
        },
        {
            avatar: '/images/platform/model/Avatar.png',
            name: 'Lisa J',
            identity: '教师',
            introduce: '爱分享的丽萨',
            isRingmaster: false
        },
        {
            avatar: '/images/platform/model/Avatar.png',
            name: 'Lisa J',
            identity: '教师',
            introduce: '爱分享的丽萨',
            isRingmaster: false
        },
    ]
    const circlePeopleCard = (peopleInfo: peopleInfoClass) => {
        return (
            <div className={"flex items-center pl-20px pt-15px pb-15px bg-#F7F8F9"}>
                <div className={"border-2px border-primary rounded-full"}>
                    <Image src={peopleInfo.avatar} alt={"avatar"} width={42} height={42}></Image>
                </div>
                <div className={"ml-13px text-14px"}>
                    <div className={"flex"}>
                        <span>{peopleInfo.name} </span>
                        <span className={"text-#858484 ml-11px mr-15px"}>{peopleInfo.identity}</span>
                        {peopleInfo.isRingmaster?<span className={"w-45px h-18px flex justify-center items-center bg-#F5F1DD rounded-3px text-#DAB223 text-12px fw-400"}>圈主</span>:<span></span>}
                    </div>
                    <div className={"text-12px text-#9D9D9D"}>
                        {peopleInfo.introduce}
                    </div>
                </div>
            </div>
        )
    }
    // 圈子成员
    const circlePeopleCardList = () => {
        return (
            <div className={"w-300px bg-gradient-to-br from-#f7f8f9 to-#f0f1f4 pt-10px"}>
                <div className={"font-semibold pl-20px"}>圈子成员</div>
                {/*搜索栏*/}
                {/* <div className={"flex mt-19px mb-28px"}>*/}
                {/*     <div className={"w-321px h-53px bg-stone-50 rounded-sm shadow-inner border border-gray-200 flex items-center"}>*/}
                {/*        <span className={"w-26px h-26px i-my-icons-gray_search ml-24px mr-7px"}></span>*/}
                {/*        <input type="text" placeholder={"搜索"} className={"w-290px h-33px bg-stone-50 text-lg font-['PingFang+SC']"}/>*/}
                {/*    </div>*/}
                {/*    <div className={"w-[135px] h-[53px] bg-zinc-800 rounded-sm border border-slate-500 flex justify-center items-center"}>*/}
                {/*        <span className={"w-30px h-30px mr-24px i-my-icons-group"}></span>*/}
                {/*        <span className="text-white text-[22px] font-light font-['PingFang+SC']">群聊</span>*/}
                {/*    </div>*/}
                {/*</div>*/}
                {/*活跃人数*/}
                <div className={"mt-8px border-b border-#E1E1E1 flex text-14px font-light items-center bg-#F7F8F9 pl-21px pb-9px pt-9px"}>
                    <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={24} height={24} className={"border border-primary rounded-full relative z-5"}></Image>
                    <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={24} height={24} className={"border border-primary rounded-full relative z-4 right-8px"}></Image>
                    <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={24} height={24} className={"border border-primary rounded-full relative z-3 right-16px"}></Image>
                    <div className={"text-#9D9D9D"}>
                        <span>等20人活跃</span>
                    </div>
                </div>
                {/*圈子成员列表*/}
                <div className={"bg-#F7F8F9"}>
                    {peopleInfo.map((item, index) => (
                        <div key={index}>
                            {circlePeopleCard(item)}
                        </div>
                    ))}
                </div>
            </div>
        )
    }
    return(
        <div>
            {circlePeopleCardList()}
            <IconsGroup></IconsGroup>
        </div>
    )
}

export default CirclePeople
