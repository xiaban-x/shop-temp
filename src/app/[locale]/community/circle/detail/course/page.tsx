"use client"
import CirclePeople from "@/components/community/circle/CirclePeople";
import Image from 'next/image'
import { usePathname, useRouter } from "next/navigation";
import React from "react";
interface courseScoreAndTimeClass {
    star: string,
    commentCount: number,
    time: string,
    chapterCount: number,
}
interface courseInfoClass {
    image: string,
    labels: string[],
    title: string,
    courseScoreAndTime: courseScoreAndTimeClass
    author: string,
    avatar: string,
    introduce: string,
    price?: number
}

export default function CoursePage() {
    //课程卡片数据
    const courseInfo: courseInfoClass[] = [
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序'
        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',
            price: 100
        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',

        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',

        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',

        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',

        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',

        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',

        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',

        },
        {
            image: '/images/community/circle/CourseCard.png',
            labels: ['录播', '图文'],
            title: 'ChatGPT规模化服务的经验',
            courseScoreAndTime: {
                star: '4.8',
                commentCount: 227,
                time: '2.3',
                chapterCount: 10,
            },
            author: '红霞',
            avatar: '/images/platform/model/Avatar.png',
            introduce: '深程序',

        },
    ]

    const router = useRouter()
    const pathName = usePathname();
    const path = pathName.split("/") as string[]
    const url = path.slice(0, 5).join("/")

    const toCourseDetail = (id: string) => {
        router.push(`${url}/course-detail/${id}`)
    }
    // 课程卡片
    const courseCard = (courseInfo: courseInfoClass) => {
        return (
            <div className={"bg-base-100 w-195px h-228px mb-46px mr-15px"} onClick={() => toCourseDetail('1')}>
                {/*顶部图片*/}
                <Image src={courseInfo.image} alt={"courseCard"} width={195} height={104} />
                <div className={"mt-10px ml-11px"}>
                    {/*标签*/}
                    <div className={"space-x-8px flex"}>
                        {
                            courseInfo.labels.map((item, index) => (
                                <span key={index}
                                    className={"w-25px h-10px rounded-[3px] flex justify-center items-center  text-12px font-light " +
                                        (item === '免费' ? ' bg-#F7FCFC text-#509983' : ' bg-#F7F7FC text-#507999')}>{item}</span>
                            ))
                        }
                    </div>
                    {/*标题*/}
                    <div className={"text-black text-14px font-semibold"}>{courseInfo.title}</div>
                    {/*课程简介*/}
                    {scoreAndTime(courseInfo.courseScoreAndTime)}
                    {/*头像和名字*/}
                    <div className={"flex items-center mb-5px fw-400 font-['Inter']"}>
                        <div className={"border border-primary rounded-full mr-8px"}>
                            <Image src={courseInfo.avatar} alt={"avatar"} width={20} height={20} />
                        </div>
                        <span className={"text-10px "}>{courseInfo.author}</span>
                        <span className={"text-10px ml-20px text-#858484"}>{courseInfo.introduce}</span>
                    </div>
                    {/*简介*/}
                </div>
                {/*购买按钮*/}
                {/*<div className={"flex justify-center items-center mt-20px mb-14px"}>*/}
                {/*    <div*/}
                {/*        className={"btn btn-sm flex justify-center items-center w-[140px] h-[46px] bg-rose-100 rounded-3xl text-2xl text-primary font-['PingFang+SC']"}*/}
                {/*        onClick={() =>{}}>*/}
                {/*        {courseInfo.price !== undefined ? "￥" + courseInfo.price : "已购买"}*/}
                {/*    </div>*/}
                {/*</div>*/}
            </div>
        )
    }
    //评分与时长
    const scoreAndTime = (courseScoreAndTime: courseScoreAndTimeClass) => {
        return (
            <div className={"flex items-start h-50px text-#B4B0A6 text-10px fw-600 space-x-10px"}>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_chapter w-11px h-10px mr-2px"}></span>
                    <span>{courseScoreAndTime.chapterCount}</span>
                </div>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_collection w-11px h-10.5px mr-2px"}></span>
                    <span>{courseScoreAndTime.star}</span>
                </div>
                <div className={"flex items-center"}>
                    <span className={"i-my-icons-course_comment w-11px h-11px mr-2px"}></span>
                    <span>{courseScoreAndTime.commentCount}</span>
                </div>
            </div>
        )
    }
    return (
        <div className={"flex w-full justify-between ml-20px"}>
            {/*主体*/}
            <div className={"bg-#f8f8f8 w-full mr-42px"}>
                {/*课程主体*/}
                <div className={"flex justify-between justify-center pt-21px pb-10px pl-10px w-full"}>
                    <div className="flex items-center">
                        <span className="font-500 text-sm text-#878787 lh-12px">圈子课程</span>
                        <span className="font-400 text-xs lh-12px text-#BABABA ml-9px">加入圈子可拥有全部课程</span>
                    </div>
                    <div className={"relative w-60px mr-14px"}>
                        <select name="dynamicSelect" id="dynamicSelect" title={"全部"} className={"w-60px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-primary border border-primary rounded-full custom-arrow"}>
                            <option value="all">全部</option>
                            <option value="other">部分</option>
                        </select>
                        <Image src={"/images/community/circle/Arrow.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"} />
                    </div>
                </div>
                <div className={"min-h-screen"}>
                    <div className={"flex flex-wrap w-full pl-7px"}>
                        {
                            courseInfo.map((item, index) => (
                                courseCard(item)
                            ))}
                    </div>
                </div>
            </div>
        </div>
    )
}