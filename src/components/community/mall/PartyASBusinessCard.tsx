"use client"
import Image from "next/image";
import React from "react";
import {usePathname, useRouter} from "next/navigation";
import NavigationLink from "@/components/NavigationLink";

const PartyASBusinessCard = () => {
    const pathname = usePathname();
    const router = useRouter();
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
            {/*两个个按钮*/}
            <div className={"flex space-x-12px mt-10px"}>
                {
                    pathname.includes("mall")?<div className={"w-116px h-28px bg-#383B3F btn btn-xs btn-neutral rounded text-#EEF1F5 text-xs font-medium"}>
                        <span className={"i-my-icons-product_call_him"}></span>
                        <span>联系他</span>
                    </div>:<div className={"w-116px h-28px bg-primary btn btn-xs btn-primary rounded text-#EEF1F5 text-xs font-medium"}
                            onClick={()=>{
                                router.push(pathname+"/chat")
                            }}>
                        <span className={"i-my-icons-service_custom"}></span>
                        <span>找他服务</span>
                    </div>
                }
                <NavigationLink href={"/community/commercial-cabinet"}>
                    <div className={"w-116px h-28px bg-#383B3F btn btn-xs btn-neutral rounded text-#EEF1F5 text-xs font-medium"}>
                        <span className={"i-my-icons-product_shop"}></span>
                        <span>商品橱柜</span>
                    </div>
                </NavigationLink>
            </div>
        </div>
    )
}

export default PartyASBusinessCard
