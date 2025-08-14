import CirclePeople from "@/components/community/circle/CirclePeople";
import ChatFrame from "@/components/community/common/ChatFrame";
import React from "react";
import {Message} from "@/app/[locale]/community/service/[list]/detail/chat/page";


export const CircleChat = (isAtTop:boolean,messages:Message[],setMessages:React.Dispatch<React.SetStateAction<Message[]>>,inputMessage:string,setInputMessage:React.Dispatch<React.SetStateAction<string>>) => {

    return (
        <div className={"h-90vh w-full flex mt-10px pr-40px"}>
            <div className={"w-full h-full"}>
                <div className={"w-full h-full flex justify-between"}>
                    <div className={"w-full flex justify-center"}>
                        {ChatFrame(messages,setMessages,inputMessage,setInputMessage)}
                    </div>
                </div>
            </div>
        </div>
    );
};
