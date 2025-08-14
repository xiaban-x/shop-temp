"use client"
import ChatFrame from "@/components/community/common/ChatFrame";
import React, {useState} from "react";
import Image from 'next/image'
import ModelModal from "@/components/platform/other/ModelModal";
interface ServiceChatInfoClass{
    id?:number,
    name?: string
    image: string,
    introduce: string,
    skill: string,
    price: number,
}
export interface Message {
    id?: number,
    name: string,
    content: string
    image?: string,
    price?: number,
    pubTime?: string,
    readOrNot?: boolean,
    sender: "user" | "other"
}
const messagesDemo:Message[] = [
    {
        id: 1,
        name: "Jobli",
        content: "你好，有什么可以帮助你的吗？",
        sender: "other"
    },
    {
        id: 2,
        name: "Tomboy",
        content: "你好，有什么可以帮助你的吗？",
        sender: "other"
    }
]
const serviceChat:ServiceChatInfoClass = {
    id: 1,
    name: "李明",
    image: "/images/community/service/ServiceChatImage.png",
    skill: "我会做网站 ui 设计、仪表板、移动应用程序、UI UX 设计、UI UX 设计",
    introduce: "一张艺术绘画，写实风格",
    price: 300
}
const Page = () => {
    //管理发送的信息，主要用来控制发送服务信息
    const [messages, setMessages] = useState(messagesDemo);
    //管理用户在圈子聊天界面输入框的状态
    const [inputMessage, setInputMessage] = useState(""); // 用户输入
    //管理修改价格视图的状态
    const [isModifyPriceModalOpen, setIsModifyPriceModalOpen] = useState(false);
    //管理聊天框的信息
    const [serviceChatInfo,setServiceChatInfo] = useState(serviceChat)
    //管理聊天框修改的临时信息
    const [editedServiceChat, setEditedServiceChat] = useState<ServiceChatInfoClass>(serviceChatInfo);

    const handleOpenIsModifyPriceModalOpen = () => {
        setIsModifyPriceModalOpen(true);
        // 处理加入购物车逻辑
    };
   
    const handleInputChange = (field: keyof ServiceChatInfoClass, value: string) => {
        setEditedServiceChat((prevServiceChat) => ({
            ...prevServiceChat,
            [field]: value,
        }));
    };
    
    const handleCancel = () => {
        setEditedServiceChat(serviceChatInfo);
        setIsModifyPriceModalOpen(false);
    };

    const handleConfirm = () => {
        if (/^\d+$/.test(editedServiceChat.price.toString())) {
            setServiceChatInfo(editedServiceChat);
            setIsModifyPriceModalOpen(false);
            sendServiceInfo(editedServiceChat)
            console.log(messages)
        } else {
            // 处理非数字的情况，例如给予用户提示
            alert('请输入有效的数字');
        }

    };
    
    //发送服务简要信息
    const sendServiceInfo = (data:ServiceChatInfoClass) => {
        const newMessage: Message = {
            name: data.name!,
            image: data.image,
            content: data.skill,
            price: data.price,
            sender: "user", // Assuming 'auth' for self-sent
        };
        setMessages([...messages, newMessage]);
    }
    return(
        <div className={"mt-57px h-92vh w-full flex justify-center"}>
            <div className={"h-92vh flex"}>
                {ChatFrame(messages,setMessages,inputMessage,setInputMessage)}
                <div className={"w-300px bg-base-100 relative px-14px pt-14px ml-40px"}>
                    <Image src={serviceChatInfo.image} alt={"pic"} width={170} height={113}></Image>
                    {/*显示两行文本后，此时文本再多，才变成省略号*/}
                    <div className="mt-19px h-48px overflow-hidden">
                        <div style={{
                            display: '-webkit-box',
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            WebkitLineClamp: 2,
                        }}>
                            {serviceChatInfo.skill}
                        </div>
                    </div>


                    <div className={"font-semibold mt-10px"}>
                        <span className={"text-12px"}>￥</span>
                        <span className={"text-22px"}>{serviceChatInfo.price}</span>
                    </div>
                    <div className={"mt-13px text-12px text-#999999"}>{serviceChatInfo.introduce}</div>
                    {/*俩个按钮*/}
                    <div className={" absolute bottom-34px w-272px flex justify-center"}>
                        <button className={"fw-500 rounded-3px btn btn-xs btn-neutral w-116px h-36px bg-#383B3F mr-11px"}
                            onClick={() => setIsModifyPriceModalOpen(true)}>修改价格</button>
                        <button className={"fw-500 rounded-3px btn btn-xs btn-primary w-116px h-36px bg-primary text-base-100"}
                            onClick={() => sendServiceInfo(serviceChatInfo)}>发送给Ta</button>
                    </div>
                </div>
            </div>
            <ModelModal isOpen={isModifyPriceModalOpen} handleClose={() => handleOpenIsModifyPriceModalOpen()}>
                {/* 加入购物车成功的内容 */}
                <div className={"rounded-5px w-797px h-456px pt-28px pl-16px relative"}>
                    <div className={"font-semibold mb-51px"}>修改服务价格</div>
                    {/*修改信息部分*/}
                    <div className={"w-765px text-14px space-y-38px"}>
                        <div className={"border-b-1px border-#D4D4D4 pb-12px"}>
                            <span className={"text-#999 pr-28px"}>服务名称：</span>
                            <input
                                type="text"
                                value={editedServiceChat.skill}
                                onChange={(e) => handleInputChange('skill', e.target.value)}
                                className={"w-600px focus:outline-none"}
                            />
                        </div>

                        <div className={"border-b-1px border-#D4D4D4 pb-12px"}>
                            <span className={"text-#999 pr-28px"}>服务价格：</span>
                            <input
                                type="text"
                                value={editedServiceChat.price.toString()} // assuming price is a string
                                onChange={(e) => handleInputChange('price', e.target.value)}
                                className={"w-600px focus:outline-none"}
                            />
                        </div>

                        <div className={"border-b-1px border-#D4D4D4 pb-12px"}>
                            <span className={"text-#999 pr-28px"}>备注：</span>
                            <input
                                type="text"
                                value={editedServiceChat.introduce}
                                onChange={(e) => handleInputChange('introduce', e.target.value)}
                                className={"w-600px focus:outline-none"}
                            />
                        </div>
                    </div>
                    <div className={"absolute bottom-40px right-40px"}>
                        <button className={"rounded-3px fw-400 border border-#999999 w-171px h-50px btn btn-sm bg-transparent mr-12px"}
                                onClick={() => handleCancel()}>
                            返回
                        </button>
                        <button className={"rounded-3px fw-400 text-base-100 w-171px h-50px btn btn-sm btn-primary"}
                                onClick={()=> handleConfirm()}>
                            发送给Ta
                        </button>
                    </div>
                </div>
            </ModelModal>
        </div>
    )
}

export default Page
