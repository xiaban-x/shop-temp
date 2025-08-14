import Image from 'next/image'
import React from "react";
import { usePathname, useRouter } from "next/navigation";

// 课程具体视频
// const CourseList = (courseChapter: courseChapterClass[]) => {
//     const [expandedIndex, setExpandedIndex] = useState(0);
//     const handleExpand = (index: number) => {
//         setExpandedIndex(index === expandedIndex ? -1 : index);
//     };
{/*    type HandleExpandFunction = (index: number) => void;*/ }
//     const [chapter] = (item: courseChapterClass, handleExpand: HandleExpandFunction, index: number) => {
//         return (
{/*            <div className={"pl-33px pr-30px pt-17px"}>*/ }
//                 <div className={"text-sm text-primary"}>{index === 2 ? '以下章节尚未购买，无法观看：' : ''}</div>
//                 <div className={"flex items-center" + (index > 1 ? 'text-#BABABA' : '')}>
//                     <div className={"text-lg font-semibold" + (index > 1 ? " text-#BBBBBB" : "")}>{item.title}</div>
//                     <div onClick={() => handleExpand(index)}>{index <= 1 && <span className={"w-77px h-30px ml-4px btn btn-sm border rounded-3xl bg-#ffebe7 text-primary text-sm"}>试听</span>}</div>
//                 </div>
//                 <div className={"text-#BBBBBB"}>
//                     {item.content}
//                 </div>
//             </div>
//         )
//     }
//     return (
//         <div>
//             {courseChapter.map((item: courseChapterClass, index: number) => (
//                 <div key={index} className={"pb-11px border-b border-#d3d3d3"}>
//                     <div>
//                         {expandedIndex === index ?
//                             [chapter](item, handleExpand, index)
//                             : [chapter](item, setExpandedIndex, index)
//                         }
//                     </div>
//                     {index <= 1 && (
//                         <div className="pl-33px pr-30px">
//                             {expandedIndex === index && (
//                                 <div className="mt-18px">
//                                     {/* 在这里放置视频播放器 */}
//                                     <Image src={item.videoUrl} alt={item.title} width={1024} height={366}/>
//                                     <Image src={"/images/community/course/ProgressBar.png"} alt={"progressBar"} width={1024} height={37}/>
//                                 </div>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             ))}
//         </div>
//     );
// };


// 2-1、课程详情
const CourseDetail = ({ setShowCourseToast, setShowCommentToast }: any) => {

    // const isJoin = circleStore.isJoin
    const isJoin = false;
    const router = useRouter()
    const pathname = usePathname()
    interface courseDetailInfoClass {
        title: string,
        introduce: string,
        images: string,
        labels: string[],
        scoreAndTime: courseScoreAndTimeClass,
        learningCount: number,
        price: number,
        courseChapter: courseChapterClass[]
    }

    interface courseChapterClass {
        id: number
        title: string,
        content: string,
        labels: string[],
        pubTime: string
    }
    interface commentClass {
        id: number,
        name: string,
        avatar: string,
        isRingmaster: boolean,
        content: string,
        likeCount: number,
        pubTime: string,
        comments: commentClass[]
    }
    interface courseScoreAndTimeClass {
        star: string,
        commentCount: number,
        time: string,
        chapterCount: number,
    }

    const comments: commentClass[] = [
        {
            id: 1,
            name: "Amy",
            content: "This is a comment",
            avatar: "/images/platform/model/Avatar.png",
            pubTime: "2023-04-11 12:30:00",
            likeCount: 100,
            isRingmaster: false,
            comments: [
                {
                    id: 3,
                    name: "lisa",
                    content: "This is a comment",
                    avatar: "/images/platform/model/Avatar.png",
                    pubTime: "2023-04-11 12:30:00",
                    likeCount: 100,
                    isRingmaster: true,
                    comments: []
                }
            ]
        },
        {
            id: 2,
            name: "Amy",
            content: "This is a comment",
            avatar: "/images/platform/model/Avatar.png",
            pubTime: "2023-04-11 12:30:00",
            likeCount: 100,
            isRingmaster: false,
            comments: []
        },
    ]
    const commentCard = (comment: commentClass) => {
        return (
            <div key={comment.id} className={"flex w-full"}>
                {/* 评论者头像 */}
                <div>
                    <div className={"w-40px h-40px border-3px border-primary rounded-full"}><Image src={comment.avatar} alt={`avatar-${comment.id}`} width={40} height={40} /></div>
                </div>
                {/* 评论内容 */}
                <div className={"ml-23px w-full pr-43px"}>
                    {/*名字*/}
                    <div className={"fw-600 text-14px text-#A0A0A0 mb-3px"}>
                        <span className={"mr-10px"}>{comment.name}</span>
                        {comment.isRingmaster ? <span className={"w-45px h-18px rounded-3px text-12px bg-#F5F1DD text-#DAB223"}>圈主</span> : <span></span>}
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
                        <div className={"bg-#F6F6F6 w-full mt-10px mb-10px pt-15px pl-21px pb-6px pr-3.7px"}>
                            {comment.comments.map((reply) => (
                                <div key={reply.id}>
                                    {commentCard(reply)}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    }
    //评分与时长
    const scoreAndTime = (courseScoreAndTime: courseScoreAndTimeClass) => {

        return (
            <div className={"flex items-start h-50px text-#B4B0A6 text-10px fw-600 space-x-15px"}>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_detail_chapter w-11px h-10px mr-5px"}></span>
                    <span>{courseScoreAndTime.chapterCount}</span>
                </div>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_detail_collection w-11px h-10.5px mr-5px"}></span>
                    <span>{courseScoreAndTime.star}</span>
                </div>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_detail_comment w-11px h-11px mr-5px"}></span>
                    <span>{courseScoreAndTime.commentCount}</span>
                </div>
            </div>
        )
    }
    //课程详情数据
    const courseDetailInfo: courseDetailInfoClass = {
        title: "人工智能基础课",
        introduce: "本课程是人工智能领域入门课程，主要介绍人工智能的基本概念、发展历史、主要分支、主要算法、主要应用，以及人工智能的现状和未来",
        images: "/images/community/course/VideoPic.png",
        labels: ['图片', '视频'],
        scoreAndTime: {
            star: '4.8',
            commentCount: 227,
            time: '2.3',
            chapterCount: 10,
        },
        learningCount: 20,
        price: 280,
        courseChapter: [
            {
                id: 1,
                title: "人工智能基础课（一）",
                content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
                labels: ["图片", "视频"],
                pubTime: "16小时前"
            },
            {
                id: 2,
                title: "人工智能基础课（二）",
                content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
                labels: ["图片", "视频"],
                pubTime: "16小时前"
            },
            {
                id: 3,
                title: "人工智能基础课（三）",
                content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
                labels: ["图片", "视频"],
                pubTime: "16小时前"
            },
            {
                id: 4,
                title: "人工智能基础课（四）",
                content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
                labels: ["图片", "视频"],
                pubTime: "16小时前"
            },
            {
                id: 5,
                title: "人工智能基础课（五）",
                content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
                labels: ["图片", "视频"],
                pubTime: "16小时前"
            },
        ]

    }
    const chapterCard = (chapterDetail: courseChapterClass) => {
        const handleClickChapter = (id: number) => {
            if (isJoin) {
                router.push(`${pathname}/${id}`)
            } else {
                setShowCourseToast(true)
                // 三秒后隐藏提醒框
                setTimeout(() => {
                    setShowCourseToast(false);
                }, 3000)
            }
        }

        return <div className={"w-full bg-base-100 pt-17px pl-9px pr-14px pb-11px"} onClick={() => handleClickChapter(chapterDetail.id)}>
            {/*章节标题*/}
            <div className={"flex justify-between mb-10px"}>
                <div className={"font-semibold"}>{chapterDetail.title}</div>
                {/*锁头todo*/}
            </div>
            {/*章节内容*/}
            <div className={"text-sm w-full whitespace-nowrap truncate font-light text-#9c9c9c mb-10px"}>{chapterDetail.content}</div>
            {/*章节标签*/}
            <div className={"flex items-center space-x-9px mb-2px"}>
                {chapterDetail.labels !== null ? (chapterDetail.labels?.map((item, index) => (
                    <span key={index}
                        className={"w-45px h-18px rounded-3px flex justify-center items-center bg-#F7FCFC text-#507999"}>{item}</span>
                ))) : <span className={"w-45px h-18px"}> </span>}
            </div>
            {/*发布时间*/}
            <div className={"text-xs text-#999 flex justify-end"}>{chapterDetail.pubTime}</div>
        </div>
    }
    const handleClickComment = () => {
        if (isJoin) {

        } else {
            setShowCommentToast(true)
            // 三秒后隐藏提醒框
            setTimeout(() => {
                setShowCommentToast(false);
            }, 3000)
        }
    }
    return (
        <div className={"flex justify-between h-auto mt-10px w-full"}>
            {/*主体*/}
            <div className={"w-full h-auto mb-60px mr-40px"}>
                {/*上部分课程概要*/}
                <div className={"bg-base-100 border rounded border-zinc-300"}>
                    {/*上半部分介绍*/}
                    <div className={"pt-21px pl-33px pr-30px"}>
                        {/*标题*/}
                        <div className={"flex font-semibold items-center mb-2px"}>
                            {/*<span className={"w-33px h-20px mr-13px i-my-icons-video"}></span>*/}
                            <span>{courseDetailInfo.title}</span>
                        </div>
                        {/*简介*/}
                        <div className={"text-sm font-light text-#9c9c9c mb-10px"}>{courseDetailInfo.introduce}</div>
                        <div className={"flex items-center space-x-9px mb-10px"}>
                            {courseDetailInfo.labels !== null ? (courseDetailInfo.labels?.map((item, index) => (
                                <span key={index}
                                    className={"w-45px h-18px rounded-3px flex justify-center items-center bg-#f7FCFC text-#507999"}>{item}</span>
                            ))) : <span> </span>}
                        </div>
                        {/*课程图片*/}
                        <Image src={courseDetailInfo.images} alt={"pic"} width={800} height={276}></Image>
                        <div className={"flex items-center justify-between mt-10px"}>
                            {/*课程数据概要*/}
                            <div className={"mt-35px"}>{scoreAndTime(courseDetailInfo.scoreAndTime)}</div>
                            {/*购买和收藏按钮*/}
                            <div className={"flex"}>
                                {isJoin ? <div className={"btn btn-sm text-primary w-90px h-32px mr-12px bg-transparent text-14px fw-500 border-primary border-2px"}>
                                    {/*<span className={"w-43px h-43px i-my-icons-collection"}></span>*/}
                                    收藏
                                </div> : <div className={"btn btn-sm text-#FFDCCC w-90px h-32px mr-12px bg-transparent text-14px fw-500 border-#FFDCCC border-2px"}>
                                    {/*<span className={"w-43px h-43px i-my-icons-collection"}></span>*/}
                                    收藏
                                </div>}
                                {/*图标*/}
                                {/*按钮*/}
                                <div className={"btn btn-sm w-150px h-32px bg-#FFDCCC"}>
                                    {/*<Image src={"/images/community/title/Title1.png"} alt={"title1"} width={38} height={38}></Image>*/}
                                    {/*<span className={"text-28px ml-13px mr-17px"}>{courseDetailInfo.price}</span>*/}
                                    {/*<span className={"text-22px"}>购买课程</span>*/}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*章节下滑提示部分*/}
                    <div className={"flex justify-center items-center text-10px text-#B4B0A6 fw-400"}>
                        <span className={"w-8px h-10px i-my-icons-course_detail_glide"}></span>
                        <span className={"ml-20px mr-10px"}>章</span>
                        <span>下滑</span>
                    </div>
                </div>
                {/*下部分课程具体章节*/}
                <div className={"mt-10px ml-20px space-y-10px"}>
                    {
                        courseDetailInfo.courseChapter.map((item) => (
                            chapterCard(item)
                        ))
                    }
                </div>
                {/*评论*/}
                <div className={"bg-#FBFBFB ml-20px mt-9px pl-20px pt-6px"} onClick={() => handleClickComment()}>
                    {/*填写评论*/}
                    <div className={"flex items-center w-full"}>
                        {/*左侧头像*/}
                        <div className={"w-40px h-40px border-3px border-primary rounded-full"}>
                            <Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={40} height={40}></Image>
                        </div>
                        {/*右侧评论输入框*/}
                        <div className={"w-full mr-43px h-80px bg-#f6f6f6 border rounded-3px border-#D8D8D8 pt-7.2px pb-7.7px pl-16px pr-15px ml-10px"}>
                            <textarea className={"w-full h-35px border-transparent resize-none bg-#f6f6f6 text-sm"} placeholder={"分享你的想法，清善言善行"} />
                            <div className={"flex justify-between"}>
                                {/*表情和图片*/}
                                <div>
                                    <span className={"i-my-icons-course_detail_comment_emoji mr-16px"}></span>
                                    <span className={"i-my-icons-course_detail_comment_pic"}></span>
                                </div>
                                {/*发表按钮*/}
                                <div className={"w-95px h-24px btn btn-xs btn-neutral rounded-full text-xs text-base-100 bg-#FFDCCC"}>发表</div>
                            </div>
                        </div>
                    </div>
                    {/*评论列表*/}
                    <div className={"space-y-20px mt-20px"}>
                        {comments.map((item) => (
                            commentCard(item)
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseDetail
