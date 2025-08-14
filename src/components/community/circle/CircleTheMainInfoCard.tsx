
import Image from "next/image";
import React from "react";
import NavigationLink from "@/components/NavigationLink";

const CircleTheMainInfoCard = () => {
    return(
        <div className={"w-300px bg-#F7F8F9  h-160px pt-13px pr-23px pb-12px pl-23px rounded shadow"}>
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
            {/*两个按钮*/}
            {/*<div className={"mt-26px flex items-center"}>*/}
            {/*    <div className={"btn btn-sm w-116px h-28px p0 bg-#383B3F mr-23px flex items-center text-base-100"}>*/}
            {/*        <span className={"w-17px h-17px i-my-icons-dynamic_state"}></span>*/}
            {/*        <span className={"pt-2px text-xs"}>发表动态</span>*/}
            {/*    </div>*/}
            {/*    <div className={"btn btn-sm w-116px h-28px bg-#383B3F p0 flex items-center text-base-100"}>*/}
            {/*        <span className={"w-12.5px h-12.5px i-my-icons-cabinet"}></span>*/}
            {/*        <span className={"pt-2px text-xs"}>商品橱柜</span>*/}
            {/*    </div>*/}
            {/*</div>*/}
            {/*三个按钮*/}
            <div className={"flex space-x-12px mt-10px"}>
                <NavigationLink href={"/community/personal-homepage/dynamic"} 
                                className={"w-76px h-26px btn btn-xs btn-neutral rounded text-#fff text-12px fw-500 hover:text-base-100"}>个人主页</NavigationLink>
                <NavigationLink href={"/community/personal-homepage"} 
                                className={"w-76px h-26px btn btn-xs btn-neutral rounded text-#fff text-12px fw-500 hover:text-base-100"}>发表动态</NavigationLink>
                <NavigationLink href={"/community/commercial-cabinet"}
                                className={"w-76px h-26px btn btn-xs  btn-neutral rounded text-#fff text-12px fw-500 hover:text-base-100"}>商品橱柜</NavigationLink>
            </div>
        </div>
    )
}

export default CircleTheMainInfoCard
