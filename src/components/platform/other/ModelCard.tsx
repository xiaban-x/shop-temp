"use client"
import Image from 'next/image';
import { useState } from 'react';
import {usePathname, useRouter} from "next/navigation";

const ModelCard = () => {
    const [showIcons, setShowIcons] = useState(false);
    const [showButton, setShowButton] = useState(false);
    const router = useRouter()
    const pathname = usePathname()
    const routerDetail = () => {
        console.log(pathname)
        router.push(pathname.slice(0,18)+'/detail')
    }
    return (
        <div className="relative">
            <div
                className="rounded-[20px] relative"
                onMouseEnter={() => {
                    setShowIcons(true);
                    setShowButton(true);
                }}
                onMouseLeave={() => {
                    setShowIcons(false);
                    setShowButton(false);
                }}
            >
                <Image src={"/images/platform/model/ProductPic.png"} alt={'pic'} width={265} height={211} />

                {/* 购买按钮 */}
                {showButton && (
                    <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
                        <div className="btn w-241px h-46px bg-primary text-white px-4 py-2 rounded" onClick={() => routerDetail()}>购买</div>
                    </div>
                )}

                {/* 图标 */}
                {showIcons && (
                    <div className="absolute top-3 right-3">
                        <div className="flex gap-2">
                            <button className="w-41px h-41px text-primary bg-base-100 hover:bg-primary rounded-8px p-1">
                                <span className={"w-28px h-28px i-my-icons-shopping_trolley"}></span>
                            </button>
                            <button className="w-41px h-41px text-primary bg-base-100 hover:bg-primary rounded-8px p-1">
                                <span className={"w-28px h-28px i-my-icons-like"}></span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/*头像和简介*/}
            <div className={"flex items-center mt-17px mb-14px"}>
                <Image src={"/images/platform/model/Avatar.png"} alt={'avatar'} width={33} height={33}></Image>
                <div className={"text-base-302 text-[12px] fw-400 ml-5px"}>3D汽车模型机器人模型</div>
            </div>
            <div
                className="overflow-hidden w-265px whitespace-nowrap truncate">3D汽车模型机器人模型,3D汽车模型机器人模型
            </div>

            <div className={"text-primary fw-600 mt-[-5px] mb-30px"}>
                <span className={"text-[14px]"}>¥</span>
                <span className={"text-[26px]"}>28</span>
            </div>
        </div>
    );
};

export default ModelCard;
