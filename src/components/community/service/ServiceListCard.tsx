"use client"
import Image from 'next/image';
import React, { useState } from 'react';
import {usePathname, useRouter} from "next/navigation";
import {ServiceInfoClass} from "@/app/[locale]/community/service/[list]/page";


const ServiceListCard = (serviceInfo:ServiceInfoClass) => {
    const [showIcons, setShowIcons] = useState(false);
    const router = useRouter()
    const pathname = usePathname()
    const routerDetail = () => {
        router.push(pathname.slice(0,18)+'/detail')
    }

    return (
        <div className="w-210px bg-base-100 relative shadow"
             onClick={() => {
                 if(pathname.includes("/detail/detail")) {
                    const pathnameFilter = pathname.split("/detail/")[0];
                    router.push(pathnameFilter + "/detail/detail?id=" + serviceInfo.id);
                    return;
                 }
                 router.push(pathname+"/detail?id=" + serviceInfo.id)
             }}>
            <div
                className="relative"
                onMouseEnter={() => {
                    setShowIcons(true);
                }}
                onMouseLeave={() => {
                    setShowIcons(false);
                }}
            >
                <Image src={serviceInfo.imagePath} alt={'Image'} width={210} height={104} />

                {/*/!* 购买按钮 *!/*/}
                {/*{showButton && (*/}
                {/*    <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">*/}
                {/*        <div className="btn w-241px h-46px bg-primary text-white px-4 py-2 rounded" onClick={() => routerDetail()}>购买</div>*/}
                {/*    </div>*/}
                {/*)}*/}

                {/* 图标 */}
                {showIcons && (
                    <div className="absolute top-8px right-10px">
                        <div className={"flex flex-col space-y-10px"}>
                            <button className="btn btn-xs btn-primary p0 w-24px h-24px border border-base-100 text-primary bg-transparent hover:bg-primary rounded-3px">
                                <span className={"w-15px h-15px i-my-icons-shopping_trolley_white"}></span>
                            </button>
                            <button className="btn btn-xs btn-primary p0 w-24px h-24px border border-base-100 text-primary bg-transparent hover:bg-primary rounded-3px">
                                <span className={"w-15px h-15px i-my-icons-like_white"}></span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
            <div className={"pt-10px pl-12px pb-16px pr-11px"}>
                {/*商品标签*/}
                <div className={"flex items-center space-x-9px"}>
                    {serviceInfo.labels!== null ? (serviceInfo.labels?.map((item, index) => (
                        <span key={index}
                              className={"w-39px h-17px rounded-3px flex justify-center text-12px items-center bg-#F7FCFC text-#507999"}>{item}</span>
                    ))):<span className={"w-39px h-17px"}> </span>}
                </div>
                {/*商品名字*/}
                <div
                    className="overflow-hidden text-14px w-200px whitespace-nowrap truncate mt-9px">{serviceInfo.name}
                </div>
                <div className={"flex items-center mt-2px"}>
                    {/*收藏数量*/}
                    <div className={"flex items-center "}>
                        <span className={"w-11px h-10.5px i-my-icons-course_collection"}></span>
                        <span className={"text-10px text-#B4B0A6 ml-3px"}>{serviceInfo.starCount}</span>
                    </div>
                    {/*熟练程度*/}
                    <div className={"flex items-center ml-12px"}>
                        <span className={"w-10.6px h-9px i-my-icons-proficiency"}></span>
                        <span className={"text-10px text-#B4B0A6 ml-3px"}>{serviceInfo.proficiency}</span>
                    </div>
                </div>
                {/*个人信息*/}
                <div className={"flex items-center mt-5px text-10px text-#090303"}>
                    <Image src={serviceInfo.avatar} alt={"avatar"} width={20} height={29} className={"mr-8px"}/>
                    <span>{serviceInfo.author}</span>
                </div>
                {
                    serviceInfo.price && <div className={"flex justify-center  mt-8px"}>
                        <button className={"btn btn-xs p0 btn-primary rounded-full w-107px h-34px text-base-100 fw-500"}>
                            <span className={"text-14px mr--5px mt-6px"}>¥</span>
                            <span className={"text-20px"}>{serviceInfo.price}起</span>
                        </button>
                    </div>
                }
            </div>
        </div>
    );
};

export default ServiceListCard;
