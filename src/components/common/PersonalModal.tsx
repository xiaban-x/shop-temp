"use client"
import React from 'react';
import Image from "next/image";
import {usePathname, useRouter} from "next/navigation";
interface PersonalModalProps {
    onCloseModal: () => void;
}
const PersonalModal = ({ onCloseModal }: PersonalModalProps) => {
    const pathname = usePathname()
    const router = useRouter()
    const handleCloseModal = () => {
        onCloseModal(); // 调用父组件传递的关闭函数
    };
    const routerPage = (key: string) => {
        let basePath = '/zh'
        if (pathname.includes('en')) {
            basePath = '/en'
        }
        if (!key.includes('dashboard')){
            basePath += '/platform'
        }
        console.log(basePath)
        handleCloseModal()
        router.push(basePath + key)
    }

    return (
        <div className="absolute top-15 right-1/2 transform bg-white rounded-10px" style={{boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.25)'}}>
            <div className={"w-221px"}>
                {/*头像介绍部分*/}
                <div className={"flex border-b-1px border-base-200 pb-20px p4"}>
                    <div>
                        <Image src={"/images/platform/model/Avatar.png"}
                               alt={"avatar"}
                               width={50} height={50}/>
                    </div>
                    {/*文字介绍部分*/}
                    <div className={"ml-13px"}>
                        <div>我的城市没有海</div>
                        <div className={"mt-9px text-primary text-12px fw-400"}>普通用户</div>
                    </div>
                </div>
                <div></div>
                {/*路由部分*/}
                <div className={"fw-500"}>
                    <div className={"btn btn-md bg-base-100 text-16px fw-500 w-full pl0 pr-40px"} onClick={() => routerPage('/dashboard')}>
                        <span className={"i-my-icons-home w-24px h-24px mr-20px"}></span>
                        <span>后台首页</span>
                    </div>
                    <div className={"btn btn-md bg-base-100 text-16px fw-500 w-full pl0 pr-40px"} onClick={() => routerPage('/personalInfo')}>
                        <span className={"i-my-icons-personal_info w-24px h-24px mr-20px"}></span>
                        <span>个人资料</span>
                    </div>
                    <div  className={"btn btn-md bg-base-100 text-16px fw-500 w-full pl0 pr-40px"} onClick={() => routerPage('/messageCenter')}>
                        <span className={"i-my-icons-message_center w-21px h-21px mr-20px"}></span>
                        <span>消息中心</span>
                    </div>
                    <div  className={"btn btn-md bg-base-100 text-16px fw-500 w-full pl0 pr-40px"} onClick={() => routerPage('/helpCenter')}>
                        <span className={"i-my-icons-help_center w-24px h-24px mr-20px"}></span>
                        <span>帮助中心</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalModal;
