"use client";

import { CourseProps } from "@/app/api/circle/personal/course/CourseProps";
import { CourseSimpleCard } from "@/components/community/personalCircle/course/CourseSimpleCard";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useNavigation } from "../../../../../../../utils/Router";
import { observer } from "mobx-react";
import Toast from "@/components/common/Toast";
import personalCircleCourseStore from "@/stores/circle/personalCircle/PersonalCircleCourseStore";

const PersonalCourse = () => {
    const { handlePush } = useNavigation();
    const [courseList, setCourseList] = useState<CourseProps[]>([
        {
            id: 1,
            imgUrl: "/images/community/circle/CourseCard.png",
            tags: ["免费", "免费dsadasd", "免费"],
            title: "这是标题",
            courseCount: 10,
            collectCount: 10,
            commentCount: 10,
            avatar: "/images/platform/model/Avatar.png",
            author: "天明",
            isTop: true,
        },
        {
            id: 2,
            imgUrl: "/images/community/circle/CourseCard.png",
            tags: ["免费"],
            title: "这是标题",
            courseCount: 10,
            collectCount: 10,
            commentCount: 10,
            avatar: "/images/community/circle/avtar_personal.png",
            author: "天明",
            isTop: false,
        },
        {
            id: 3,
            imgUrl: "/images/community/circle/CourseCard.png",
            tags: ["免费"],
            title: "这是标题",
            courseCount: 10,
            collectCount: 10,
            commentCount: 10,
            avatar: "/images/community/circle/avtar_personal.png",
            author: "天明",
            isTop: false,
        },
        {
            id: 4,
            imgUrl: "/images/community/circle/CourseCard.png",
            tags: ["免费"],
            title: "这是标题",
            courseCount: 10,
            collectCount: 10,
            commentCount: 10,
            avatar: "/images/community/circle/avtar_personal.png",
            author: "天明",
            isTop: false,
        },
        {
            id: 5,
            imgUrl: "/images/community/circle/CourseCard.png",
            tags: ["免费"],
            title: "这是标题",
            courseCount: 10,
            collectCount: 10,
            commentCount: 10,
            avatar: "/images/community/circle/avtar_personal.png",
            author: "天明",
            isTop: false,
        },
    ]);
    const [hasCourse, setHasCourse] = useState<boolean>(courseList.length > 0);

    useEffect(() => {
        setHasCourse(courseList.length > 0);
    }, [courseList]);

    const handleCourseProp = (props: CourseProps) => {
        let newCourseList: CourseProps[] = courseList.map((item) => {
            if (item.id === props.id) {
                return props;
            } else {
                return item;
            }
        });
        setCourseList(newCourseList);
    };

    const createCourseRef = useRef<HTMLDialogElement>(null);

    const [courseImageUrl, setCourseImgUrl] = useState<string>("");
    const [courseName, setCourseName] = useState("");
    const [courseDescription, setCourseDescription] = useState("");

    const handleFileUpload = (e: any): string => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            // 在这里执行上传文件后的逻辑，比如显示文件名或预览图
            console.log("选中的文件：", selectedFile);
        }
        // 上传逻辑返回一个url
        const url = "/images/community/circle/CirclePic.png";
        setCourseImgUrl(url);
        console.log(url);
        return url;
    };

    const [isSubmit, setIsSubmit] = useState<boolean>(false);
    useEffect(() => {
        if (courseName === "" || courseDescription === "") {
            setIsSubmit(false);
        } else {
            setIsSubmit(true);
        }
    }, [setIsSubmit, courseName, courseDescription]);

    const handleSubmit = (e: any) => {
        // 在这里处理表单提交逻辑，可以将数据发送到服务器或执行其他操作
        console.log("提交表单：", {
            courseImageUrl,
            courseName,
            courseDescription,
        });
        handlePush(
            0,
            4,
            `/courseEditor?courseImageUrl=${courseImageUrl}&courseName=${courseName}&courseDescription=${courseDescription}`
        );
    };

    const [showPublishSuccess, setShowPublishSuccess] =
        useState<boolean>(false);

    useEffect(() => {
        setShowPublishSuccess(personalCircleCourseStore.isPublishCourse);
        if (showPublishSuccess) {
            setTimeout(() => {
                personalCircleCourseStore.changePublishStatus(false);
                setShowPublishSuccess(false);
            }, 2000);
        }
    }, [showPublishSuccess, setShowPublishSuccess]);
    return (
        <>
            <div className="flex flex-col w-full mr-40px">
                <div className="text-zinc-500 text-xs font-semibold font-['Inter']">
                    圈子课程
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
                        创建圈子的相关课程
                    </div>
                    <div className="flex flex-1 justify-end">
                        <button
                            onClick={() => {
                                const modal = createCourseRef.current;
                                modal?.show();
                            }}
                            className="w-[116px] h-7 rounded-[3px] border border-orange-600 flex justify-center items-center btn min-h-7 min-w-116px bg-white"
                        >
                            <div className="w-[51px] h-[18px] text-orange-600 text-xs font-medium font-['Inter']">
                                创建课程
                            </div>
                        </button>
                    </div>
                </div>
                {hasCourse ? (
                    <div className="flex flex-row flex-wrap">
                        {courseList.map((item) => (
                            <div key={item.id} className="mt-10px mr-10px">
                                <CourseSimpleCard
                                    {...item}
                                    handleCourseProp={(courseProps) =>
                                        handleCourseProp(courseProps)
                                    }
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col w-full min-h-263px h-full items-center justify-center">
                        <Image
                            src={"/images/community/circle/box.png"}
                            alt={"nav"}
                            width={99}
                            height={87}
                            className="mt-198px"
                        />
                        <div className="text-#9D9D9D text-xs font-medium font-['Inter'] mt-24px">
                            暂无课程
                        </div>
                    </div>
                )}

                {showPublishSuccess && Toast("课程成功发布")}
            </div>
            <dialog ref={createCourseRef} className="modal">
                <div className="w-[444px] h-[512px] pl-23px pt-19px pr-20px bg-white rounded-[3px] shadow border border-gray-300 flex flex-col relative">
                    <div className="flex w-full flex-row">
                        <div className="text-zinc-800 text-base font-semibold font-['Inter']">
                            创建课程
                        </div>
                        <div className="i-my-icons-doubt w-12px h-12px"></div>
                        <div className="flex flex-1 justify-end">
                            <button
                                onClick={() => {
                                    const modal = createCourseRef.current;
                                    modal?.close();
                                }}
                                className="btn btn-sm btn-circle min-h-14px min-w-14px p-0 bg-white"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                    <div className="text-neutral-400 text-xs font-light font-['Inter']">
                        分享你的知识，技能，系统化的制定专业课程
                    </div>
                    <form className="flex flex-col w-full items-center mt-17px">
                        <div className="w-[300px] h-[350px] bg-zinc-100 rounded-[3px] shadow flex flex-col">
                            <label
                                htmlFor="courseImage"
                                className="w-full h-40 bg-stone-300 shadow flex flex-col justify-center items-center cursor-pointer"
                            >
                                <input
                                    type="file"
                                    id="courseImage"
                                    name="courseImage"
                                    className="hidden" // 隐藏原生的文件选择输入框
                                    onChange={(e) => handleFileUpload(e)}
                                />
                                <div className="i-my-icons-picture w-[100px] h-[49.04px] transform -translate-x-10px"></div>
                                <div className="text-#9C9C9C text-xs font-light font-['Inter'] mt-11.5px">
                                    点击上传封面
                                </div>
                            </label>
                            <div className="flex flex-col items-center">
                                <div className="flex flex-col mt-21px">
                                    <label
                                        htmlFor="courseName"
                                        className="text-zinc-800 text-xs font-medium font-['Inter']"
                                    >
                                        课程名称
                                    </label>
                                    <input
                                        type="text"
                                        id="courseName"
                                        name="courseName"
                                        value={courseName}
                                        onChange={(e) =>
                                            setCourseName(e.target.value)
                                        }
                                        className="w-[260px] h-8 bg-#F6F7F9 rounded-sm shadow-inner border border-zinc-300 mt-3px p-3px outline-none"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col mt-18px">
                                    <label
                                        htmlFor="courseDescription"
                                        className="text-zinc-800 text-xs font-medium font-['Inter']"
                                    >
                                        课程介绍
                                    </label>
                                    <textarea
                                        id="courseDescription"
                                        name="courseDescription"
                                        value={courseDescription}
                                        onChange={(e) =>
                                            setCourseDescription(e.target.value)
                                        }
                                        className="w-[260px] h-[71px] bg-#F6F7F9 rounded-sm shadow-inner border border-zinc-300 mt-2px outline-none p-3px overflow-auto resize-none"
                                        rows={4}
                                        required
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                        <div className="w-[444px] h-[0px] border border-gray-300 absolute left-0 bottom-50px"></div>
                        <div
                            onClick={handleSubmit}
                            className={`w-[95px] h-6 min-h-6 min-w-95px ${isSubmit ? "bg-primary" : "bg-rose-200"
                                } rounded-[18px] border border-#E3E3E3 
                            absolute right-20px bottom-16px text-center btn`}
                        >
                            <div className="text-white text-xs font-medium font-['Inter'] lh-5">
                                保存
                            </div>
                        </div>
                    </form>
                </div>
            </dialog>
        </>
    );
};

export default observer(PersonalCourse);
