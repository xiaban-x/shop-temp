import Image from "next/image";
import { useState } from "react";

export const MakeComment = () => {

    const [coomment, setComment] = useState("")
    const handleClickComment = () => {
        console.log(coomment);
    }
    return (
        <div className={"bg-#FBFBFB ml-20px mt-9px pr-24px pt-6px"} onClick={() => handleClickComment()}>
            {/*填写评论*/}
            <div className={"flex items-center"}>
                {/*左侧头像*/}
                <div className={"w-40px h-40px border-3px border-primary rounded-full"}><Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={40} height={40}></Image></div>
                {/*右侧评论输入框*/}
                <div className={"w-full h-80px bg-#f6f6f6 border rounded-3px border-#D8D8D8 pt-7.2px pb-7.7px pl-16px pr-15px ml-10px"}>
                    <textarea value={coomment} onChange={(e) => {
                        setComment(e.target.value)
                    }} className={"w-690px h-35px border-transparent resize-none bg-#f6f6f6 text-sm outline-none"}
                        placeholder={"分享你的想法，清善言善行"} />
                    <div className={"flex justify-between"}>
                        {/*表情和图片*/}
                        <div>
                            <span className={"i-my-icons-course_detail_comment_emoji mr-16px"}></span>
                            <span className={"i-my-icons-course_detail_comment_pic"}></span>
                        </div>
                        {/*发表按钮*/}
                        <div className={"w-95px h-24px btn btn-xs btn-neutral rounded-full text-xs text-base-100 bg-primary"}>发表</div>
                    </div>
                </div>
            </div>
        </div>
    );
}