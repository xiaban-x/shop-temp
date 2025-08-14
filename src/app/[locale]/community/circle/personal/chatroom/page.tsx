"use client"

import { useState } from "react";
import Image from "next/image";

interface Message {
    name: string;
    content: string;
    // 1 为回复 0 为自己发送
    sender: "user" | "other";
}

const messagesDemo: Message[] = [
    {
        name: "Jobli",
        content: "你好，有什么可以帮助你的吗？",
        sender: "other",
    },
    {
        name: "Tomboy",
        content: "你好，有什么可以帮助你的吗？",
        sender: "other",
    },
];

export default function PersonalChat() {
    const [messages, setMessages] = useState<Message[]>(messagesDemo); // 聊天消息
    const [inputMessage, setInputMessage] = useState(""); // 用户输入

    const name = "天明"; // 发言人的名字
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

    return (
        <div className="w-full h-full flex justify-between mr-40px transform translate-y--25px">
            <div className="w-full h-67vh flex flex-col">
                {/* 聊天室 */}
                <div className="flex-grow overflow-y-auto bg-base-100 h-full w-full">
                    {/* 聊天消息 */}
                    <div className="text-sm px-30px pt-10px pb-20px">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex flex-1 mb-20px items-center ${message.sender === "user"
                                    ? "justify-end"
                                    : "text-start"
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
                                <div
                                    className={`flex flex-col ${message.sender !== "user"
                                        ? "items-start"
                                        : "items-end"
                                        }`}
                                >
                                    <div>{message.name}</div>
                                    <div
                                        className={`${message.sender === "user"
                                            ? "bg-primary text-#F6F6F6 rounded-tl-lg"
                                            : "bg-#EBEDF0 text-#504F4F rounded-tr-lg"
                                            } h-36px flex justify-center items-center pl-18px pr-15px rounded-bl-lg rounded-br-lg shadow`}
                                    >
                                        {message.content}
                                    </div>
                                </div>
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
                {/* 用户输入框 */}
                <div className="w-full bg-#F2F3F5 flex justify-center items-center h-74px relative pt-20px pb-11px">
                    <div
                        className={
                            "w-9/10 h-42px flex items-center border bg-#EAEDEF border-#D8D8D8 rounded-3px pt-8px pb-8px pl-15px pr-13px"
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
                </div>
            </div>
        </div>
    );
}
