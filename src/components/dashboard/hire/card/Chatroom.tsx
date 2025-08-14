"use client"

import Image from "next/image";
import {useState} from "react";

interface Message {
    content: string;
    // 1 为回复 0 为自己发送
    sender: "user" | "other";
}

export const Chatroom = () => {
    const [messages, setMessages] = useState<Message[]>([]); // 聊天消息
    const [inputMessage, setInputMessage] = useState(""); // 用户输入

    const handleSendMessage = () => {
        if (inputMessage.trim() !== "") {
            const newMessage: Message = {
                content: inputMessage,
                sender: "user", // Assuming 'auth' for self-sent
            };
            setMessages([...messages, newMessage]);
            setInputMessage(""); // 清空输入框
        }
    };

    const handleReplyMessage = () => {
        if (inputMessage.trim() !== "") {
            const newMessage: Message = {
                content: inputMessage,
                sender: "other", // Assuming 'auth' for self-sent
            };
            setMessages([...messages, newMessage]);
            setInputMessage(""); // 清空输入框
        }
    };

    return (
        <div className="flex flex-row h-445px  rounded-3px">
            <div className="flex flex-col w-858px h-full border-[#E1E1E1] border bg-#fff ">
                <div className="flex flex-row w-full p-16px items-center relative">
                    <Image
                        src="/images/dashboard/hire/Rectangle 2798.png"
                        alt="#"
                        width={50} // 图片宽度
                        height={50} // 图片高度
                    />
                    {/* 名称、时间 */}
                    <div className="ml-13px flex flex-col justify-center items-start">
                        <div className="text-[#292929] text-base font-normal">宋晓锋</div>
                        <div className="text-[#666666] text-xs font-normal">
                            05-12 14:20
                        </div>
                    </div>

                    <div
                        className="w-max px-20px h-36px border border-#D8D8D8 rounded-35px ml-39px text-center leading-9">
                        UI/UX设计师
                    </div>
                    <div
                        className="w-max px-20px h-36px border border-#D8D8D8 rounded-35px ml-7px text-center leading-9">
                        资深
                    </div>
                    <div
                        className="w-max px-20px h-36px border border-#D8D8D8 rounded-35px ml-7px flex justify-center items-center flex-row">
                        <div className="i-my-icons-earchblack"></div>
                        <div className=" leading-9">英语</div>
                    </div>
                    {/*<div className="w-max px-20px h-36px bg-[#EDEDED] rounded-35px ml-7px flex justify-center items-center flex-row">*/}
                    {/*  <div className="i-my-icons-locationblack"></div>*/}
                    {/*  <div className=" leading-9">英国</div>*/}
                    {/*</div>*/}
                    <div className={"flex items-center absolute right-120px"}>
                <span className={"relative"}>
                    <i className={"w-22.61px h-26px i-my-icons-resume_detail_outside"}/>
                    <i className={"w-16.61px h-20px i-my-icons-resume_detail_inside absolute left-3px top-2px"}/>
                </span>
                        <span className={"ml-8px"}>详细简历</span>
                    </div>
                </div>
                <div className="w-full border-t border-#E1E1E1"/>

                {/* 聊天室 */}
                <div className="flex flex-col w-full h-363px">
                    {/* 聊天消息 */}
                    <div className="h-294px pb-10px overflow-y-auto px-16px py-8px">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex flex-1 flex-row mt-7px items-center ${
                                    message.sender === "user" ? "justify-end" : "text-start"
                                }`}
                            >
                                {message.sender !== "user" && (
                                    <Image
                                        src="/images/dashboard/hire/Rectangle 2798.png"
                                        alt="#"
                                        width={50}
                                        height={50}
                                        className={`mr-9px`}
                                    />
                                )}
                                <div
                                    className={`${
                                        message.sender === "user" ? "bg-[#FFEEEA]" : "bg-[#EDEDED]"
                                    } w-max h-max px-18px py-8px rounded-35px`}
                                >
                                    {message.content}
                                </div>
                                {message.sender === "user" && (
                                    <Image
                                        src="/images/dashboard/hire/Rectangle 2798.png"
                                        alt="#"
                                        width={50}
                                        height={50}
                                        className={`ml-9px`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="w-full border-#E1E1E1 border-t border-dashed"/>

                    {/* 用户输入框 */}
                    <div className="w-full  flex  items-center h-74px relative pl-25px pt-20px pb-22px ">
                            <div
                                className={
                                    "w-707px h-42px flex items-center border bg-#EAEDEF border-#D8D8D8 rounded-3px pt-8px pb-8px pl-15px pr-13px"
                                }
                            >
                                {/*加号*/}
                                <button
                                    className={
                                        "btn btn-xs p0 w-26px h-26px i-my-icons-chat_plus mr-12px"
                                    }
                                ></button>
                                <input
                                    type="text"
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    placeholder="给群成员发消息"
                                    className="w-full h-36px border-l border-#B8D2E4 bg-transparent outline-none pl-10px"
                                />
                                {/*emoji表情*/}
                                <button
                                    className={
                                        "btn btn-xs p0 w-22.7px h-22.7px i-my-icons-chat_emoji mr-16px"
                                    }
                                ></button>
                                <button
                                    onClick={handleSendMessage}
                                    className="btn btn-xs btn-neutral bg-black rounded-30px w-80px h-26px text-white text-base font-extralight"
                                >
                                    发送
                                </button>
                            </div>
                        {/* <button onClick={handleReplyMessage}>回复</button> */}

                        <div className="flex flex-row absolute top--50px left-0 pl-25px pb-13px">
                            <button
                                className="w-114px h-36px bg-[#EDEDED] rounded-30px flex flex-row justify-center items-center">
                                <div className="i-my-icons-false2 w-12px h-12px"/>
                                <div className="text-[#292929] text-base font-extralight ml-14px">
                                    不符合
                                </div>
                            </button>
                            <button
                                className="w-144px h-36px bg-primary rounded-30px flex flex-row justify-center items-center ml-9px">
                                <i className="i-my-icons-hirewhite w-22px h-22px"/>
                                <div className="text-white text-base font-extralight ml-2px">
                                    购买该服务
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col px-20px text-#292929">
                <div className={"space-y-21px border border-#E1E1E1 bg-#fff rounded-3px px-21px pt-20px pb-25px w-286px h-283px"}>
                    <div>
                        <div>
                            <i className={"i-my-icons-service_name"}/>
                            <span className={"ml-7px text-#666666"}>服务名称</span>
                        </div>
                        <div className={"text-14px mt-11px"}>
                            我会做网站 ui 设计、仪表板、移动应用程序、UI UX 设计、UI UX 设计UI UX 设计、UI UX 设计
                        </div>
                    </div>
                    <div>
                        <div>
                            <i className={"i-my-icons-service_name"}/>
                            <span className={"ml-7px text-#666666"}>服务费用</span>
                        </div>
                        <div className={"text-14px mt-11px"}>
                            41,269.00元
                        </div>
                    </div>
                    <div>
                        <div>
                            <i className={"i-my-icons-service_name"}/>
                            <span className={"ml-7px text-#666666"}>服务状态</span>
                        </div>
                        <div className={"text-14px mt-11px text-#00934C"}>
                            工作中···
                        </div>
                    </div>
                </div>
                <div className={"btn btn-xs bg-transparent w-286px h-42px border border-#DBDBDB rounded-full fw-400 text-16px mt-15px"}>确认收货</div>
                <div className={"mt-9px text-12px fw-200 text-#666666"}>确认收货后，代表该雇佣服务结束，项目完美落地交接</div>
            </div>
        </div>
    );
};
