"use client"
import Image from "next/image";
import React from "react";
import {Message} from "@/app/[locale]/community/service/[list]/detail/chat/page";

const ChatFrame = (messages:Message[],setMessages:React.Dispatch<React.SetStateAction<Message[]>>,inputMessage:string,setInputMessage:React.Dispatch<React.SetStateAction<string>>) => {
    // const [messages, setMessages] = useState<Message[]>(messagesInfo); // 聊天消息
    const name = "天明"; // 发言人的名字
    // const handleReplyMessage = () => {
    //     if (inputMessage.trim() !== "") {
    //         const newMessage: Message = {
    //             content: inputMessage,
    //             sender: "other", // Assuming 'auth' for self-sent
    //         };
    //         setMessages([...messages, newMessage]);
    //         setInputMessage(""); // 清空输入框
    //     }
    // };
    const handleSendMessage = () => {
        if (inputMessage.trim() !== "") {
            const newMessage: Message = {
                name: name,
                content: inputMessage,
                sender: "user", // Assuming 'auth' for self-sent
            };
            setMessages([...messages, newMessage]);
            setInputMessage(""); // 清空输入框
        }
    };
    return(
        <div className="w-full h-full flex flex-col ">
            {/* 聊天室 */}
            <div className="flex-grow overflow-y-auto bg-#EBEDF0 h-full w-full pr-16px">
                {/* 聊天消息 */}
                <div className={"bg-base-100 h-full"}>
                    <div className="bg-base-100 text-sm px-30px pt-10px pb-20px">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex flex-1 mb-20px items-center ${
                                    message.sender === "user" ? "justify-end" : "text-start"
                                }`}
                            >
                                {/*如果不是当前用户发的，就展示左边的头像*/}
                                {message.sender !== "user" && (
                                    <Image
                                        src="/images/platform/model/Avatar.png"
                                        alt="avatar"
                                        width={50}
                                        height={50}
                                        className={`mr-20px`}
                                    />
                                )}
                                {/*如果是当前用户发的，名字和发言就end对齐，*/}
                                {/*如果不是当前用户发的，名字和发言就start对齐*/}
                                {/*如果是服务聊天交易中的修改价格后发送的简要信息则改用特定格式发送*/}
                                {
                                    message.price && message.image
                                        ?
                                        <div className={`flex flex-col ${message.sender !== "user"?"items-start":"items-end"}`}>
                                            <div>{message.name}</div>
                                            <div
                                                className={`${
                                                    message.sender === "user" ? "rounded-tl-lg" : "rounded-tr-lg"
                                                } w-260px flex flex-col px-11px pt-12px pb-8px rounded-bl-lg rounded-br-lg shadow`}
                                            >
                                                <div className={"w-238px h-84px relative"}>
                                                    <Image src={message.image!}
                                                           alt={"image"}
                                                           fill
                                                           objectFit="cover"
                                                           objectPosition="center"
                                                    ></Image>
                                                </div>
                                                <div className={"text-14px fw-500 truncate mt-5px mb-6px"}>{message.content}</div>
                                                <div className={"text-primary font-semibold"}>
                                                    <span className={"text-12px"}>￥</span>
                                                    <span>{message.price}</span>
                                                </div>
                                            </div>
                                        </div>
                                        :
                                        <div className={`flex flex-col ${message.sender !== "user"?"items-start":"items-end"}`}>
                                            <div>{message.name}</div>
                                            <div
                                                className={`${
                                                    message.sender === "user" ? "bg-primary text-#F6F6F6 rounded-tl-lg" : "bg-#EBEDF0 text-#504F4F rounded-tr-lg"
                                                } h-36px flex justify-center items-center pl-18px pr-15px rounded-bl-lg rounded-br-lg shadow`}
                                            >
                                                {message.content}
                                            </div>
                                        </div>
                                }
                                {/*如果是当前用户发的，头像就靠右*/}
                                {message.sender === "user" && (
                                    <Image
                                        src="/images/platform/model/Avatar.png"
                                        alt="#"
                                        width={50}
                                        height={50}
                                        className={`ml-21px`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* 用户输入框 */}
            {/*当聊天信息过长出现滚轮条时做的适配*/}
            <div className={"bg-#EBEDF0 w-full pr-16px"}>
                <div className="w-full px-30px pt-31px pb-17px bg-#F2F3F5 flex justify-center items-center relative pt-20px pb-11px">
                    <div
                        className={"w-full flex items-center border bg-#EAEDEF border-#D8D8D8 rounded-3px pt-8px pb-8px pl-15px pr-13px"}>
                        {/*加号*/}
                        <button className={"btn btn-xs p0 w-26px h-26px i-my-icons-chat_plus mr-12px"}></button>
                        <input
                            type="text"
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            placeholder="给群成员发消息"
                            className="flex flex-1 h-36px border-l border-#B8D2E4 bg-transparent outline-none pl-10px"
                        />
                        {/*emoji表情*/}
                        <button
                            className={"btn btn-xs p0 w-22.7px h-22.7px i-my-icons-chat_emoji mr-16px"}></button>
                        <button
                            onClick={handleSendMessage}
                            className="btn btn-xs btn-neutral bg-black rounded-30px w-80px h-26px text-white text-base font-extralight"
                        >
                            发送
                        </button>
                        {/* <button onClick={handleReplyMessage}>回复</button> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChatFrame
