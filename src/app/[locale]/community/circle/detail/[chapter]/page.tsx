"use client"
import {usePathname, useRouter} from "next/navigation";
import React, {useEffect, useState} from "react";
import CircleTheMainInfoCard from "@/components/community/circle/CircleTheMainInfoCard";
import CircleTheMainRecommendCard from "@/components/community/circle/CircleTheMainRecommendCard";
import IconsGroup from "@/components/community/common/IconsGroup";
import Image from "next/image";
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
interface courseScoreAndTimeClass {
    star: string,
    commentCount: number,
    time: string,
    chapterCount: number,
}
//课程详情数据
const courseDetailInfo: courseDetailInfoClass = {
    title: "人工智能基础课",
    introduce: "本课程是人工智能领域入门课程，主要介绍人工智能的基本概念、发展历史、主要分支、主要算法、主要应用，以及人工智能的现状和未来",
    images: "/images/community/course/VideoPic.png",
    labels: ['图片','视频'],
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
            title: "人工智能基础课（一）111111111111111111",
            content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
            labels: ["图片","视频"],
            pubTime: "16小时前"
        },
        {
            id: 2,
            title: "人工智能基础课（二）",
            content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
            labels: ["图片","视频"],
            pubTime: "16小时前"
        },
        {
            id:3,
            title: "人工智能基础课（三）",
            content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
            labels: ["图片","视频"],
            pubTime: "16小时前"
        },
        {
            id:4,
            title: "人工智能基础课（四）",
            content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
            labels: ["图片","视频"],
            pubTime: "16小时前"
        },
        {
            id:5,
            title: "人工智能基础课（五）",
            content: "如下所示是本次升级适配里的示例代码总和，其实M3模式下降级，到M2效果真的是一个体力活类似上面UI的实不轻哈哈哈哈哈哈哈哈哈哈哈哈啊哈哈",
            labels: ["图片","视频"],
            pubTime: "16小时前"
        },
    ]

}
const Page = () => {
    let pathnameArr = usePathname().split("/")
    const chapter = Number(pathnameArr[pathnameArr.length - 1])
    const [courseChapter, setCourseChapter] = useState(chapter)
    const [commentSort, setCommentSort] = useState('hot')

    const comments:commentClass[] = [
        {
            id: 1,
            name: "Amy",
            content: "This is a comment",
            avatar: "/images/platform/model/Avatar.png",
            pubTime: "2023-04-11 13:30:00",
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
            name: "Amy2",
            content: "This is a comment",
            avatar: "/images/platform/model/Avatar.png",
            pubTime: "2023-04-11 12:30:00",
            likeCount: 200,
            isRingmaster: false,
            comments: []
        },
    ]
    const [sortedComment, setSortedComment] = useState(comments)
    // 初始渲染时对评论数组进行排序
    useEffect(() => {
        const sorted = [...comments].sort((a, b) => {
            const countA:number = a.likeCount;
            const countB:number = b.likeCount;
            return countB - countA;
        });
        setSortedComment(sorted) // 设置排序后的评论数组到状态
    }, []); // 仅在组件首次渲染时执行
    const router = useRouter()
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
    const commentCard = (comment:commentClass) => {
        return(
            <div key={comment.id} className={"flex"}>
                {/* 评论者头像 */}
                <div>
                    <div className={"w-40px h-40px border-3px border-primary rounded-full"}><Image src={comment.avatar} alt={`avatar-${comment.id}`} width={40} height={40} /></div>
                </div>
                {/* 评论内容 */}
                <div className={"ml-23px w-688px pr-43px"}>
                    {/*名字*/}
                    <div className={"fw-600 text-14px text-#A0A0A0 mb-3px"}>
                        <span className={"mr-10px"}>{comment.name}</span>
                        {comment.isRingmaster?<span className={"w-45px h-18px rounded-3px text-12px bg-#F5F1DD text-#DAB223"}>圈主</span>:<span></span>}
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
                        <div className={"bg-#F6F6F6 w-688px mt-10px mb-10px pt-15px pl-21px pb-6px pr-3.7px"}>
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
    // 左侧目录路由
    const changeChapter = (id:number) => {
        pathnameArr[pathnameArr.length-1] = String(id)
        const pathname =  pathnameArr.join("/")
        router.push(pathname)
    }
    //切换评论最新和最热
    const changeCommentSort = (v:string) => {
        setCommentSort(v)
        if (v === "hot"){
            const sorted = [...comments].sort((a, b) => {
                const countA:number = a.likeCount;
                const countB:number = b.likeCount;
                return countB - countA;
            });
            setSortedComment(sorted)
        }else if(v === "latest"){
            const sorted = [...comments].sort((a, b) => {
                const dateA = new Date(a.pubTime);
                const dateB = new Date(b.pubTime);
                return dateB.getTime() - dateA.getTime();
            });
            setSortedComment(sorted)
        }
    }

    // 目录卡片
    const ChapterCard = (chapterDetail:courseChapterClass) => {
        // console.log(chapterDetail)
        return(
            <div className={"w-820px bg-base-100 rounded-3px shadow pt-17px pl-9px pr-14px pb-11px"}>
                {/*章节标题*/}
                <div className={"flex justify-between mb-10px"}>
                    <div className={"font-semibold"}>{chapterDetail.title}</div>
                    {/*锁头todo*/}
                </div>
                {/*章节内容*/}
                <div className={"text-sm w-755px whitespace-nowrap truncate font-light text-#9c9c9c mb-10px"}>{chapterDetail.content}</div>
                {/*章节标签*/}
                <div className={"flex items-center space-x-9px mb-2px"}>
                    {chapterDetail.labels!== null ? (chapterDetail.labels?.map((item, index) => (
                        <span key={index}
                              className={"w-45px h-18px rounded-3px flex justify-center items-center bg-#F7FCFC text-#507999"}>{item}</span>
                    ))):<span className={"w-45px h-18px"}> </span>}
                </div>
                {/*发布时间*/}
                <div className={"text-xs text-#999 flex justify-end"}>{chapterDetail.pubTime}</div>
            </div>
        )
    }
    return(
      <div className={"flex mt-59px"}>
          {/*左侧目录*/}
          <div className={"w-192px mt-17px pl-5 pr-12px font-medium"}>
              <div className={"mb-18px"}>目录</div>
              {/*目录内容*/}
              {courseDetailInfo.courseChapter.map(item => (
                    <div key={item.id} className={"text-14px h-46px rounded-3px flex items-center pl-5px mb-5px " + `${courseChapter === item.id?"bg-#FFE6DA bg-opacity-40 text-primary":"text-#646464"}`}
                         onClick={() => changeChapter(item.id)}>
                        <div className={"w-5px h-5px rotate-45 " + `${courseChapter === item.id?"bg-primary":"bg-#646464"}`}></div>
                        <button className={"w-140px whitespace-nowrap truncate ml-2px"}>{item.title}</button>
                    </div>
              ))}
          </div>
          <div className={"w-full flex justify-between"}>
              {/*中间内容*/}
              <div>
                  {ChapterCard(courseDetailInfo.courseChapter.filter(item => item.id === courseChapter)[0])}
                  <div className={"w-820px mt-2px bg-base-100 rounded-3px shadow pt-46px pl-23px pr-27px pb-23px"}>
                      {/*主要内容*/}
                      <div> {courseDetailInfo.courseChapter.map(chapter => {
                          if (chapter.id === courseChapter) {
                              return (
                                  <div key={chapter.id}>
                                      {chapter.content}
                                  </div>
                              );
                          }
                          return null; // 如果未匹配，则返回null或其他占位符
                      })}</div>
                      {/*点赞收藏转发*/}
                      <div className={"flex justify-center space-x-100px text-14px mt-40px"}>
                          <div className={"flex flex-col items-center"}>
                              <div className={"btn btn-circle btn-sm bg-#FDFAFA w-60px h-60px flex items-center justify-center relative"}>
                                  {/*右上角数字*/}
                                  <div className={"absolute top--5px right--5px text-#797979"}>99</div>
                                  <span className={"w-30px h-28px i-my-icons-chapter_like_not"}></span>
                              </div>
                              <div className={"text-#322F2E"}>点赞</div>
                          </div>
                          <div className={"flex flex-col items-center"}>
                              <div className={"btn btn-circle btn-sm bg-#FDFAFA w-60px h-60px flex items-center justify-center relative"}>
                                  {/*右上角数字*/}
                                  <div className={"absolute top--5px right--5px text-#797979"}>222</div>
                                  <span className={"w-32px h-30px i-my-icons-chapter_star_not"}></span>
                              </div>
                              <div className={"text-#322F2E"}>收藏</div>
                          </div>
                          <div className={"flex flex-col items-center"}>
                              <div className={"btn btn-circle btn-sm bg-#FDFAFA w-60px h-60px flex items-center justify-center relative"}>
                                  {/*右上角数字*/}
                                  <div className={"absolute top--5px right--5px text-#797979"}>40</div>
                                  <span className={"w-18px h-18px i-my-icons-chapter_share_arrow absolute top-15px"}></span>
                                  <span className={"w-24px h-22px i-my-icons-chapter_share_body relative top-5px"}></span>
                              </div>
                              <div className={"text-#322F2E"}>转发</div>
                          </div>
                      </div>
                  </div>
                  {/*评论*/}
                  <div className={"bg-base-100  mt-2px pt-19px pl-21px"}>
                      {/*顶部选择*/}
                      <div className={"flex justify-between mr-27px mb-12px"}>
                          <div className={"fw-600"}>课程评论</div>
                          <div className={"text-14px"}>
                              <button className={commentSort === 'hot'?"text-primary fw-600":"text-#646464 fw-400"}
                                    onClick={()=> changeCommentSort("hot")}>最热</button>
                              <button className={"border-l-2px border-#646464 ml-5px pl-5px " + `${commentSort === 'latest'?"text-primary fw-600":"text-#646464 fw-400"}`}
                                    onClick={()=> changeCommentSort("latest")}>最新</button>
                          </div>
                      </div>
                      {/*填写评论*/}
                      <div className={"flex items-center"}>
                          {/*左侧头像*/}
                          <div className={"w-40px h-40px border-3px border-primary rounded-full"}><Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={40} height={40}></Image></div>
                          {/*右侧评论输入框*/}
                          <div className={"w-716px h-80px bg-#f6f6f6 border rounded-3px border-#D8D8D8 pt-7.2px pb-7.7px pl-16px pr-15px ml-15px"}>
                              <textarea className={"w-690px h-35px border-transparent resize-none bg-#f6f6f6 text-sm"} placeholder={"分享你的想法，清善言善行"}/>
                              <div className={"flex justify-between"}>
                                  {/*表情和图片*/}
                                  <div>
                                      <span className={"i-my-icons-course_detail_comment_emoji_primary mr-16px"}></span>
                                      <span className={"i-my-icons-course_detail_comment_pic_primary"}></span>
                                  </div>
                                  {/*发表按钮*/}
                                  <div className={"w-95px h-24px btn btn-xs btn-neutral rounded-full text-xs text-base-100 bg-primary"}>发表</div>
                              </div>
                          </div>
                      </div>
                      {/*评论列表*/}
                      <div className={"space-y-20px mt-20px"}>
                          {sortedComment.map((item)=>(
                              commentCard(item)
                          ))}
                      </div>
                      <div className={"mt-20px text-#C1C1C1 fw-600 flex justify-center"}>已经到底了</div>
                  </div>
              </div>
              {/*右边推荐*/}
              <div className={"mr-20px"}>
                  {/*圈主简介*/}
                  <CircleTheMainInfoCard></CircleTheMainInfoCard>
                  {/*圈主推荐*/}
                  <CircleTheMainRecommendCard></CircleTheMainRecommendCard>
                  {/*底部icons*/}
                  <IconsGroup></IconsGroup>
              </div>
          </div>
      </div>
    );
}

export default Page
