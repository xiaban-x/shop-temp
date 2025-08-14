import Image from "next/image";

export interface commentClass {
    id: number,
    name: string,
    avatar: string,
    isRingmaster: boolean,
    content: string,
    likeCount: number,
    pubTime: string,
    comments: commentClass[]
}
export const CommentCard = (comment: commentClass) => {
        
    return (
        <div key={comment.id} className={"flex ml-20px"}>
            {/* 评论者头像 */}
            <div>
                <div className={"w-40px h-40px border-3px border-primary rounded-full"}>
                    <Image src={comment.avatar} alt={`avatar-${comment.id}`} width={40} height={40} /></div>
            </div>
            {/* 评论内容 */}
            <div className={"ml-23px w-full pr-23px"}>
                {/*名字*/}
                <div className={"fw-600 text-14px text-#A0A0A0 mb-3px flex flex-row"}>
                    <span className={"mr-10px"}>{comment.name}</span>
                    {comment.isRingmaster ? <span className={"w-45px h-18px rounded-3px text-12px bg-#F5F1DD text-#DAB223"}>圈主</span> : <span></span>}
                    <button className="flex flex-1 justify-end">
                        <div className="i-my-icons-close w-12px h-12px"></div>
                    </button>
                </div>
                {/*内容*/}
                <div className={"text-#515050 fw-600"}>{comment.content}</div>
                {/*发布时间及点赞评论图标*/}
                <div className={"flex justify-between items-center"}>
                    {/*时间*/}
                    <div className={"text-#BDB8B8 text-14px"}>{comment.pubTime}</div>
                    <div className={"flex text-#BDB8B8"}>
                        <div className={"flex mr-52px"}>
                            <span className={"w-20px h-20px mr-3px i-my-icons-circle_post_like"}></span>
                            <span>2</span>
                        </div>
                        <div className={"flex"}>
                            <span className={"w-20px h-20px mr-5px i-my-icons-circle_post_comment"}></span>
                            <span>2</span>
                        </div>
                    </div>
                </div>
                {/* 如果有回复评论，递归调用 commentCard */}
                {comment.comments && comment.comments.length > 0 && (
                    <div className={"bg-#F6F6F6 w-full mt-10px mb-10px pt-15px  pb-6px pr-3.7px"}>
                        {comment.comments.map((reply: commentClass) => (
                            <div key={reply.id}>
                                <CommentCard {...reply} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}