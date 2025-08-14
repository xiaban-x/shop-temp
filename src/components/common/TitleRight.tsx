"use client"
import {observer} from "mobx-react";
import Image from "next/image";
import LanguageSelector from "@/components/LanguageSelector";
import PersonalModal from "@/components/common/PersonalModal";
import React, {useEffect, useRef, useState} from "react";
import NavigationLink from "../NavigationLink";

interface text {
    login: string,
    register: string,
    seller: string,
    employer: string,
    pricing: string
}

const right = (text: text) => {
    return <div className={"flex justify-center items-center"}>
    <i className="i-tabler-world text-2xl m0"></i>
    {/*选择语言*/}
    <LanguageSelector></LanguageSelector>

    <NavigationLink href={"/becomeASeller"} className={"w-64px ml-27px mr-20px"}>{text.seller}</NavigationLink>
    <NavigationLink href={"/employer"} className={"w-64px"}>{text.employer}</NavigationLink>
        <span className={"w-44px h-44px p0 m0 bg-[#EEEEEE] rounded-full btn btn-sm btn-circle ml-39px"}>
        <Image
        src="/images/common/ShopCar.png"
        alt="shopCar"
        width={28} // 图片宽度
        height={28} // 图片高度
    />
        </span>
    </div>
}

const token = localStorage.getItem('token')?localStorage.getItem('token'):''
//游客模式
const notLogin = (text: text) => {
    return (
        <div className={"flex justify-center items-center ml-132px h-52px"}>
            {/*切换语言和俩个路由*/}
            {right(text)}

            <div className={"flex ml-23px"}>
                <NavigationLink href={"/login"}
                     className={`w-81px h-38px btn btn-xs text-base-100 bg-primary rounded-full mr-11px`}>{text.login}
                </NavigationLink>
                <NavigationLink  href={"/login/register"}
                     className={`w-81px h-38px btn btn-xs text-base-100 bg-#1A1A1A rounded-full border-1px border-#DoDoD0`}>{text.register}
                </NavigationLink>
            </div>
        </div>
    )
}
//登录状态
const isLogin = (text: text, isPersonalModalOpen: boolean, setIsPersonalModalOpen: any, modalRef:any,handleCloseModal:any) => {
    return (
        <div className={"flex justify-center items-center md:ml-173px h-full"}>
            <i className={"i-my-icons-title_diamond w-24px h-24px p0 m0"}></i>
            <span className={"ml-6px mr-24px"}>{text.pricing}</span>
            {/*切换语言和俩个路由*/}
            {right(text)}
            <div className={"relative ml-24px"}>
                <div className={"btn btn-md m0 p0 btn-circle w-45px h-45px"}>
                    <Image src={"/images/platform/model/Avatar.png"}
                           alt={"avatar"}
                           width={45} height={45}
                           onClick={() => setIsPersonalModalOpen(!isPersonalModalOpen)}
                    />
                </div>
                {isPersonalModalOpen && (
                    <div ref={modalRef}>
                        <PersonalModal onCloseModal={handleCloseModal}></PersonalModal>
                    </div>
                )}
            </div>
        </div>
    )
}
const TitleRight = (text: text) => {
    const [isPersonalModalOpen, setIsPersonalModalOpen] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);

    const handleClickOutside = (event: MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
            setIsPersonalModalOpen(false);
        }
    };

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            handleClickOutside(event);
        };

        // 添加事件监听器来捕获点击事件
        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            // 在组件卸载时移除事件监听器
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, []);
    const handleCloseModal = () => {
        setIsPersonalModalOpen(false);
    };
    return token?.length === 0 ? notLogin(text) : isLogin(text, isPersonalModalOpen, setIsPersonalModalOpen, modalRef, handleCloseModal);
}
export default observer(TitleRight)
