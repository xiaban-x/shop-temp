"use client"

import Image from 'next/image'
import React, { useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import CircleTheMainRecommendCard from "@/components/community/circle/CircleTheMainRecommendCard";
import { CommentCard } from '@/components/community/comment/CommentCard';
import { MakeComment } from '@/components/community/comment/MakeComment';

const CourseDetailPage = ({ setShowCourseToast, setShowCommentToast }: any) => {

    const isJoin = true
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
    //评分与时长
    const scoreAndTime = (courseScoreAndTime: courseScoreAndTimeClass) => {

        return (
            <div className={"flex items-start h-50px text-#B4B0A6 text-10px fw-600 space-x-15px"}>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_detail_chapter w-14px h-11px mr-5px"}></span>
                    <span className="text-neutral-400 text-sm font-normal font-['Inter']">{courseScoreAndTime.chapterCount}章</span>
                </div>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_detail_collection w-15px h-14px mr-5px"}></span>
                    <span className="text-neutral-400 text-sm font-normal font-['Inter']">{courseScoreAndTime.star}</span>
                </div>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_detail_comment w-14px h-14px mr-5px"}></span>
                    <span className="text-neutral-400 text-sm font-normal font-['Inter']">{courseScoreAndTime.commentCount}</span>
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
    const chapterCard = (chapterDetail: courseChapterClass, index: number) => {
        const handleClickChapter = (id: number) => {
            const url = pathname.split("/").slice(0, 4).join("/")
            if (isJoin) {
                router.push(`${url}/dynamic-detail/${id}`)
            } else {
                setShowCourseToast(true)
                // 三秒后隐藏提醒框
                setTimeout(() => {
                    setShowCourseToast(false);
                }, 3000)
            }
        }

        return <div className={"w-full bg-base-100 pt-17px pl-9px pr-14px pb-10px"}>
            {/*章节标题*/}
            <div className={"flex mb-10px"}>
                <div className="w-[9px] h-[19px] text-black text-base font-semibold font-['Inter'] ml-14px">{index + 1}</div>
                <div className="w-0 h-7 border border-#E7E7E7 ml-13px"></div>
                <div className="text-black text-base font-semibold font-['Inter'] ml-10px">{chapterDetail.title}</div>
                <button onClick={() => {
                    const modal = deleteCommentRef.current
                    modal?.showModal()
                }} className='flex flex-1 justify-end'>
                    <div className='i-my-icons-delete_simple'></div>
                </button>
            </div>
            {/*章节内容*/}
            <div onClick={() => handleClickChapter(chapterDetail.id)} className='flex w-full flex-row'>
                <div className={"text-sm w-90% text-ellipsis overflow-hidden whitespace-nowrap font-light text-#9c9c9c mr-20px"}>
                    {chapterDetail.content}
                </div>
                <button className="btn min-w-50px p-0 bg-white min-h-8 w-[50px] h-8 rounded-[3px] border border-orange-600 
                text-orange-600 text-sm font-medium font-['Inter'] flex justify-center items-center flex-1">
                    编辑
                </button>
            </div>
            {/*章节标签*/}
            <div className={"flex items-center space-x-9px mb-2px mt-10px"}>
                {chapterDetail.labels !== null ? (chapterDetail.labels?.map((item, index) => (
                    <div key={index} className="w-[45px] h-[18px] bg-slate-50 rounded-[3px]">
                        <span
                            className={"w-45px h-18px rounded-3px flex justify-center items-center bg-#F7FCFC text-#507999"}>{item}</span>
                    </div>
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

    const authorInfo = () => {
        return (
            <div className={"w-300px bg-#F7F8F9  h-160px pt-13px pr-23px pb-42px pl-23px rounded shadow"}>
                <div className={"flex"}>
                    {/*头像*/}
                    <div className={"relative w-58px h-58px"}>
                        <Image src={"/images/community/recommend/AvatarTopLeftCorner.png"} alt={"pic"} width={17.68}
                            height={17.68} className={"absolute top-[-5px] left-[-5px]"}></Image>
                        <Image src={"/images/community/recommend/Avatar.png"} alt={"avatar"} width={58}
                            height={58} className={"border-primary rounded-4px"}></Image>
                    </div>
                    {/*文字部分*/}
                    <div className={"ml-23px"}>
                        <div className={"flex justify-between items-end w-171px border-b border-opacity-30"}>
                            <span className={"text-sm font-semibold"}>张天明</span>
                            <div className={"flex items-center"}>
                                <span className={"w-15px h-15px mr-2px i-my-icons-engineer"}></span>
                                <span className={"text-zinc-800 text-xs"}>软件工程师</span>
                            </div>
                        </div>
                        <div className={"text-#908787 text-xs"}>我心永恒~</div>
                        <div className={"flex space-x-7px mt-6px"}>
                            <Image src={"/images/community/recommend/Medal.png"} alt={"avatar"} width={19.58}
                                height={15.4}></Image>
                            <Image src={"/images/community/recommend/Medal.png"} alt={"avatar"} width={19.58}
                                height={15.4}></Image>
                            <Image src={"/images/community/recommend/Medal.png"} alt={"avatar"} width={19.58}
                                height={15.4}></Image>
                            <Image src={"/images/community/recommend/Medal.png"} alt={"avatar"} width={19.58}
                                height={15.4}></Image>
                        </div>
                    </div>
                </div>
                {/*简介*/}
                <div className={"text-#8D8D8D text-10px fw-400 mt-15px"}>
                    前微软资深软件工程师，10+年经验，曾担任《人工智能》主编具有丰富的教学经验，备受好评
                </div>
            </div>
        )
    }

    const deleteCommentRef = useRef<HTMLDialogElement>(null);
    const handleDelete = () => {
        const modal = deleteCommentRef.current
        modal?.close()
    }

    const showDialog = () => {
        const modal = deleteCommentRef.current
        modal?.showModal()
    }
    return (
        <>
            <div className={"w-full h-auto flex flex"}>
                {/*主体*/}
                <div className={" h-auto mb-60px mr-40px"}>
                    {/*上部分课程概要*/}
                    <div className={"bg-base-100 border rounded border-zinc-300"}>
                        {/*上半部分介绍*/}
                        <div className={"pt-21px pl-33px pr-30px"}>
                            {/*标题*/}
                            <div className={"flex font-semibold items-center mb-2px"}>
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
                            <Image
                                src={courseDetailInfo.images}
                                alt="pic"
                                width={0}
                                height={0}
                                layout="responsive"
                                className='w-full'
                            />

                            <div className={"flex items-center justify-between mt-10px"}>
                                {/*课程数据概要*/}
                                <div className={"mt-35px"}>{scoreAndTime(courseDetailInfo.scoreAndTime)}</div>
                                {/*购买和收藏按钮*/}
                                <div className={"flex"}>
                                    {isJoin
                                        ?
                                        <div className="w-[90px] h-8 rounded-[3px] border border-orange-600 flex justify-center items-center
                                    text-orange-600 text-sm font-medium font-['Inter'] btn min-w-90px min-h-8 p-0 bg-white">
                                            收藏
                                        </div>
                                        :
                                        <div className={"btn btn-sm text-#FFDCCC w-90px h-32px mr-12px bg-transparent text-14px fw-500 border-#FFDCCC border-2px"}>
                                            收藏
                                        </div>}
                                    {/*图标*/}
                                    {/*按钮*/}
                                    <div className="w-[90px] h-8 rounded-[3px] border border-orange-600 ml-15px flex items-center justify-center 
                                text-orange-600 text-sm font-medium font-['Inter']  btn min-w-90px min-h-8 p-0 bg-white">
                                        编辑课程
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*章节下滑提示部分*/}
                        <div className={"flex justify-center items-center text-10px text-#B4B0A6 fw-400 mb-6px"}>
                            <span className={"w-8px h-10px i-my-icons-course_detail_glide"}></span>
                            <span className={"ml-20px mr-10px"}>详细章节</span>
                            <span>下滑查阅</span>
                        </div>
                    </div>
                    <div className='flex flex-col ml-20px mt-23px'>
                        <div className='flex'>
                            <div className="text-zinc-500 text-xs font-semibold font-['Inter']">AI绘画基础入门教学</div>
                            <div className="text-zinc-500 text-xs font-semibold font-['Inter'] ml-61px">共{courseDetailInfo.courseChapter.length}章</div>
                        </div>
                        <div className="min-h-[60px] bg-white rounded-[3px] shadow mt-10px flex flex-row items-center px-10px">
                            <Image
                                src={"/images/community/circle/avtar_personal.png"}
                                alt={"nav"}
                                width={42}
                                height={42}
                                className="w-42px h-42px rounded-full"
                            />
                            <div className="text-#9C9C9C  text-sm font-medium font-['Inter'] ml-12px">
                                添加课程章节
                            </div>
                            <div className="flex flex-1 justify-end">
                                <button className="w-[116px] h-7 rounded-[3px] border border-orange-600 flex justify-center items-center btn min-h-7 min-w-116px bg-white">
                                    <div className="w-[51px] h-[18px] text-orange-600 text-xs font-medium font-['Inter']">
                                        添加章节
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                    {/*下部分课程具体章节*/}
                    <div className={"mt-10px ml-20px space-y-10px"}>
                        {
                            courseDetailInfo.courseChapter.map((item, index) => (
                                chapterCard(item, index)
                            ))
                        }
                    </div>
                    {/*评论*/}
                    <div className={"bg-#FBFBFB ml-20px mt-9px pl-20px pt-6px"} onClick={() => handleClickComment()}>
                        {/*填写评论*/}
                        <MakeComment />
                        {/*评论列表*/}
                        <div className={"space-y-20px mt-20px"}>
                            {comments.map((item: commentClass) => (
                                // <CommentCard key={item.id} showDialog={() => showDialog()}  {...item} />
                                <CommentCard key={item.id} {...item} />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex flex-col mr-5">
                    {authorInfo()}
                    <div className="min-h-100vh">
                        <CircleTheMainRecommendCard />
                    </div>
                </div>
            </div >
            <dialog ref={deleteCommentRef} className="modal">
                <div className=" w-[340px] h-[200px] bg-white rounded-[3px] shadow border border-gray-300 flex flex-col items-center">
                    <div className="w-[235px] text-center text-zinc-800 text-sm font-medium font-['Inter'] mt-52px">
                        是否删除该评论？
                    </div>
                    <div className="flex flex-row mt-57px">
                        <button onClick={() => {
                            const modal = deleteCommentRef.current
                            modal?.close()
                        }} className="w-[95px] h-6 rounded-[18px] border border-orange-600 flex justify-center items-center btn min-h-6 min-w-95px p-0 bg-white">
                            <div className="text-red-500 text-xs font-medium font-['Inter']">取消</div>
                        </button>
                        <button onClick={handleDelete} className="w-[95px] h-6 bg-orange-600 rounded-[18px] border border-orange-600 flex justify-center items-center ml-45px btn min-h-6 min-w-95px p-0">
                            <div className="text-white text-xs font-medium font-['Inter']">确定</div>
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    )
}

export default CourseDetailPage