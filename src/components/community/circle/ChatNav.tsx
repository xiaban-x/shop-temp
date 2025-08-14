import {CircleChat} from "@/components/community/circle/CircleChat";
import React from "react";
import {Message} from "@/app/[locale]/community/service/[list]/detail/chat/page";

const ChatNav = (isAtTop:boolean,messages:Message[],setMessages:React.Dispatch<React.SetStateAction<Message[]>>,inputMessage:string,setInputMessage:React.Dispatch<React.SetStateAction<string>>) => {
    return(
        <div className={"w-full"}>
            {CircleChat(isAtTop,messages,setMessages,inputMessage,setInputMessage)}
        </div>
    )
}

export default ChatNav
