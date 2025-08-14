"use client";
import { useEffect, useRef, useState } from "react";
import useNavigation from "../../../../../../utils/Router";
import Image from "next/image";
import React from "react";
import Toast from "@/components/common/Toast";
import { set } from "mobx";
import ChangeImage from "@/components/common/ChangeImage";
import personalCircleCourseStore from "@/stores/circle/personalCircle/PersonalCircleCourseStore";

interface CourseProps {
    courseName: string;
    courseIntroduction: string;
    courseImage: string;
    chaptersId: number[];
}

interface ChapterProps {
    id: number;
    title: string;
    content: string;
    labels: string[];
    createTime: string;
}

export default function CourseEditor() {
    const { router, pathname, handlePush } = useNavigation();

    const [title, setTitle] = useState<string>("");
    const [introduction, setIntroduction] = useState<string>("");
    const [courseImage, setCourseImage] = useState<string>("");

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const courseImageUrl = urlParams.get("courseImageUrl");
        const courseName = urlParams.get("courseName");
        const courseDescription = urlParams.get("courseDescription");
        console.log(courseImageUrl, courseName, courseDescription);
        // 这里可以使用获取到的参数进行后续逻辑处理
        setTitle(courseName ? courseName : "");
        setIntroduction(courseDescription ? courseDescription : "");
        setCourseImage(courseImageUrl ? courseImageUrl : "");
    }, []);

    const [courseBanner, setCourseBanner] = useState<string>("");
    const [chaters, setChaters] = useState<ChapterProps[]>([
        {
            id: 1,
            title: "第一章 课程介绍",
            content: "课程介绍",
            labels: ["课程介绍", "第一章"],
            createTime: "2022-01-01",
        },
        {
            id: 2,
            title: "第二章 课程介绍",
            content:
                "课程介绍9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999",
            labels: ["课程介绍", "第二章"],
            createTime: "2022-01-01",
        },
    ]);

    const [createChapter, setCreateChapter] = useState<boolean>(false);
    const [emptyTitle, setEmptyTitle] = useState<boolean>(false);
    const [emptyIntroduction, setEmptyIntroduction] = useState<boolean>(false);

    const handleFileUpload = (e: any) => {
        if (title.trim() === "") {
            console.log(title);
            setEmptyTitle(true);
            return;
        }
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            // 在这里执行上传文件后的逻辑，比如显示文件名或预览图
            console.log("选中的文件：", selectedFile);
        }

        // todo：上传文件到服务器返回url
        const imageUrl = "/images/community/circle/CirclePic.png";
        setCourseBanner(imageUrl);
    };

    useEffect(() => {
        if (emptyTitle) {
            setTimeout(() => {
                setEmptyTitle(false);
            }, 2000);
        }
    }, [emptyTitle, setEmptyTitle]);

    useEffect(() => {
        if (emptyIntroduction) {
            setTimeout(() => {
                setEmptyIntroduction(false);
            }, 2000);
        }
    }, [emptyIntroduction, setEmptyIntroduction]);

    const ChapterSimpleCard = (props: ChapterProps) => {
        return (
            <div
                className="w-full h-auto flex flex-col flex-shrink"
                style={{ boxShadow: "0px 1px 1px rgba(157, 157, 157, 0.25)" }}
            >
                <div className="flex w-full justify-between mt-13.6px">
                    <div className="flex items-center">
                        <div className="flex w-2.25 h-4.75 flex-col justify-center shrink-0 text-[#000] font-Inter text-4 font-not-italic font-600 lh-normal">
                            {props.id}
                        </div>
                        <div className="w-0.25 h-7 bg-[#E7E7E7] ml-13px"></div>
                        <div className="text-[#000] font-Inter text-4 font-not-italic font-600 lh-normal ml-10px">
                            {props.title}
                        </div>
                    </div>
                    <div className="flex items-center btn p-0 min-h-14px w-20px h-20px rounded-full bg-#fff">
                        <div className="i-my-icons-delete_simple w-14px h-14px"></div>
                    </div>
                </div>
                <div className="flex w-full justify-between mt-10px pr-2px">
                    <div className="text-[#9D9D9D] text-3.5 font-not-italic font-300 lh-normal mt-9px truncate">
                        {props.content}
                    </div>
                    <button
                        onClick={() => {
                            handlePush(0, 4, "/editor");
                        }}
                        className="btn min-w-50px min-h-32px p-0 w-50px h-32px border-1 border-primary text-center bg-#fff text-primary text-3.5 font-not-italic font-500 lh-normal"
                    >
                        编辑
                    </button>
                </div>
                <div className="flex flex-row mt-3px">
                    {props.labels.map((item, index) => (
                        <div
                            key={index}
                            className="h-[18px] px-10px bg-slate-50 rounded-[3px] text-center bg-#F7F7FC mr-9px"
                        >
                            <div className="text-slate-500 text-xs font-normal font-['PingFang SC'] line-height-18px">
                                {item}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex items-center justify-end shrink-0 text-[#999] text-3 font-not-italic font-400 lh-normal mb-10.8px">
                    {props.createTime}
                </div>
            </div>
        );
    };

    const courseIntroduceImageRef = useRef<HTMLDialogElement>(null);
    const courseImageRef = useRef<HTMLDialogElement>(null);
    const handleSubmitCourseImage = () => {
        personalCircleCourseStore.changeCourseImageStatus(true);
        courseImageRef.current?.close();
    };

    const handleSubmitCourseBanner = () => {
        // 子传父获取新图片
        personalCircleCourseStore.changeBannerStatus(true);
        courseIntroduceImageRef.current?.close();
    };

    const showAddChapterModal = useRef<HTMLDialogElement>(null);
    const handleToAdd = () => {
        handlePush(0, 4, "/editor");
    };
    const showSavemodal = useRef<HTMLDialogElement>(null);
    const handleToSave = () => {
        handlePush(0, 4, "/personal/course");
    };

    const props: CourseProps = {
        courseName: title,
        courseIntroduction: introduction,
        courseImage: courseImage,
        chaptersId: [1, 2],
    };

    const handlePublishCourse = () => {
        if (title.trim() === "") {
            setEmptyTitle(true);
            return;
        } else if (introduction.trim() === "") {
            setEmptyIntroduction(true);
            return;
        } else if (chaters.length > 0) {
            showAddChapterModal.current?.show();
            return;
        }
        console.log(props);
        personalCircleCourseStore.changePublishStatus(true);
        console.log(personalCircleCourseStore.isPublishCourse);

        handlePush(0, 4, "/personal/course");
    };

    return (
        <>
            <div className="w-full h-screen mt-20px pl-192px flex">
                <div className="flex flex-col bg-#fff flex-1 h-full overflow-hidden">
                    <div className="flex flex-col shadow pt-20px mb-2px bg-#fff  shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]">
                        <input
                            type="text"
                            value={title}
                            placeholder="课程标题"
                            onChange={(event) => setTitle(event.target.value)}
                            className="font-600 text-#000 lh-24px text-xl outline-none pl-20px pb-9.5px"
                        />
                        <div className="bg-#C8C4C4 h-1px w-406px"></div>
                        <textarea
                            placeholder="导语（0/200）"
                            value={introduction}
                            onChange={(event) =>
                                setIntroduction(event.target.value)
                            }
                            className="text-#B5B5B5 text-400 text-sm lh-17px pt-20px pb-5px outline-none pl-20px"
                        />
                    </div>
                    <div className="w-full bg-#fff flex flex-col justify-center cursor-pointer mt-13px pl-8px pr-12px">
                        <label
                            htmlFor="courseImage"
                            className={`w-full h-90 ${
                                courseBanner.trim() === ""
                                    ? "bg-#d9d9d9 cursor-pointer"
                                    : "bg-#ff"
                            } flex flex-col justify-center items-center`}
                        >
                            {courseBanner.trim() === "" ? (
                                <div>
                                    <input
                                        type="file"
                                        id="courseImage"
                                        className="hidden" // 隐藏原生的文件选择输入框
                                        onChange={(e) => handleFileUpload(e)}
                                    />
                                    <div className="i-my-icons-picture w-[100px] h-[49.04px] transform -translate-x-10px"></div>
                                    <div className="text-#9C9C9C text-xs font-light font-['Inter'] mt-11.5px">
                                        点击上传封面
                                    </div>
                                </div>
                            ) : (
                                <div className="w-full h-full relative">
                                    <Image
                                        src={courseBanner}
                                        alt={"nav"}
                                        width={0}
                                        height={0}
                                        className="w-full h-full"
                                        sizes={"100vw"}
                                    />
                                    <button
                                        onClick={() => {
                                            const modal =
                                                courseIntroduceImageRef.current;
                                            modal?.show();
                                        }}
                                        className="absolute bottom-7px right-8px btn bg-transparent p-0 min-w-90px min-h-32px w-90px h-32px border-#fffefe justify-center items-center text-[#FFF] text-3.5 font-not-italic font-500 lh-32px shrink-0"
                                    >
                                        更换图片
                                    </button>
                                </div>
                            )}
                        </label>
                        <div className="text-[#878787] text-3 font-not-italic font-600 lh-normal mt-20px">
                            章节目录 共 {chaters.length} 章
                        </div>
                        <div
                            className="min-h-[60px] bg-white rounded-[3px] mt-10px flex flex-row items-center px-10px"
                            style={{
                                boxShadow:
                                    "0px 1px 1px rgba(157, 157, 157, 0.25)",
                            }}
                        >
                            <Image
                                src={
                                    "/images/community/circle/avtar_personal.png"
                                }
                                alt={"nav"}
                                width={42}
                                height={42}
                                className="w-42px h-42px rounded-full"
                            />
                            <div className="text-#9C9C9C  text-sm font-medium font-['Inter'] ml-12px">
                                添加课程章节
                            </div>
                            <div className="flex flex-1 justify-end">
                                <button
                                    onClick={() => {
                                        handlePush(0, 4, "/editor");
                                    }}
                                    className="w-[116px] h-7 rounded-[3px] border border-orange-600 flex justify-center items-center btn min-h-7 min-w-116px bg-white"
                                >
                                    <div className="w-[51px] h-[18px] text-orange-600 text-xs font-medium font-['Inter']">
                                        添加章节
                                    </div>
                                </button>
                            </div>
                        </div>
                        {chaters.length > 0 ? (
                            chaters.map((chater, index) => (
                                <div className="w-full" key={index}>
                                    <ChapterSimpleCard {...chater} />
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col w-full min-h-263px items-center justify-center mt-44px">
                                <Image
                                    src={"/images/community/circle/box.png"}
                                    alt={"nav"}
                                    width={99}
                                    height={87}
                                />
                                <div className="text-#9D9D9D text-xs font-medium font-['Inter'] mt-24px">
                                    暂无章节
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col w-321px h-full">
                    <div className="w-320px h-full flex-col pl-15px">
                        <div className="flex ml-8px mt-13px">
                            <button
                                onClick={() => {
                                    const modal = showSavemodal.current;
                                    modal?.show();
                                }}
                                className="btn min-h-32px h-32px min-w-77px w-77px p-0 text-center lh-32px border-primary text-primary font-500 rounded-2px"
                            >
                                退出编辑
                            </button>
                            <button
                                onClick={handlePublishCourse}
                                className="ml-10px btn h-32px min-h-32px min-w-200px w-200px p-0 text-center lh-32px bg-primary text-#fff font-600 text-sm rounded-2px"
                            >
                                发布
                            </button>
                        </div>
                        <div className="-fulkl h-1px bg-#D6DDE4 mt-18.5px"></div>
                        <div className="w-full h-160px flex mt-8px">
                            <Image
                                src={courseImage}
                                alt={"CourseImage"}
                                width={300}
                                height={160}
                            />
                        </div>
                        <div className="flex justify-end">
                            <button
                                onClick={() => {
                                    const modal = courseImageRef.current;
                                    modal?.show();
                                }}
                                className="bg-none min-h-32px min-w-90px h-32px w-90px p-0 flex items-center justify-center border-primary border-1px rounded-1 mt-10px text-[#FF5101] text-3.5 font-not-italic font-500 lh-normal"
                            >
                                修改封面
                            </button>
                        </div>
                        <div className="-fulkl h-1px bg-#D6DDE4 mt-18.5px"></div>
                        <form className="flex flex-col pl-6px pt-16px">
                            <div className="font-600 text-base lg-19px">
                                课程属性设置
                            </div>
                            <div className="font-600 text-sm lh-17px mt-22px text-#767C7C">
                                发表到：
                            </div>
                            <div className="w-full flex items-center mt-18px">
                                {/* 下拉框绑定label */}
                                <select
                                    id="targetId"
                                    name="targetId"
                                    className="w-287px h-35px border-1px border-#D9D9D9 rounded-3px mt-18px pl-22px pr-11px outline-none font-600 text-sm lh-17px text-#767C7C"
                                >
                                    <option value="1">圈子1</option>
                                    <option value="2">圈子2</option>
                                    <option value="3">圈子3</option>
                                </select>
                                <label htmlFor="targetId" />
                            </div>
                            <div className="font-600 text-sm lh-17px mt-43px text-#767C7C">
                                可见范围：
                            </div>
                            <div className="flex w-22 h-8.309 flex-col justify-center shrink-0 text-[#000] text-3.5 font-not-italic font-400 lh-normal my-10px">
                                圈子成员
                            </div>
                            <div className="text-[#ABABAB] text-xs font-not-italic font-500 lh-normal">
                                仅付费成员可查看具体章节，普通成员可浏览封面和简介
                            </div>
                        </form>
                    </div>
                </div>
                {createChapter && Toast("新的章节已生成")}
                {emptyTitle && Toast("无法发布，课程标题还未添加")}
                {emptyIntroduction && Toast("无法发布，课程简介未添加")}
                {createChapter && Toast("新的章节已生成")}
            </div>
            <dialog ref={courseIntroduceImageRef} className="modal">
                <div className="w-[518px] h-auto pl-23px pt-19px pr-20px bg-white rounded-[3px] shadow border border-gray-300 flex flex-col relative">
                    <div className="flex w-full flex-row">
                        <div className="text-zinc-800 text-base font-semibold font-['Inter']">
                            课程宣传图
                        </div>
                        <div className="flex flex-1 justify-end">
                            <button
                                onClick={() => {
                                    const modal =
                                        courseIntroduceImageRef.current;
                                    modal?.close();
                                }}
                                className="btn btn-sm btn-circle min-h-14px min-w-14px p-0 bg-white"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                    <div className="text-neutral-400 text-xs font-light font-['Inter']">
                        编辑课程宣传图，审核通过后显示
                    </div>
                    <div className="w-full h-0.25 bg-[#D6DDE4]"></div>
                    <div className="w-full mt-25px h-auto">
                        {ChangeImage(courseBanner, setCourseBanner)}
                    </div>
                    <div className="w-full h-0.25 bg-[#D6DDE4] mt-25px"></div>
                    <div className="flex w-full justify-end mt-10px mb-16px">
                        <div
                            onClick={handleSubmitCourseBanner}
                            className="bg-primary text-[#FFF] text-xs font-not-italic font-500 btn min-w-95px min-h-24px p-0  w-95px h-24px text-center lh-24px mt-8px mr-20px rounded-18px"
                        >
                            保存
                        </div>
                    </div>
                </div>
            </dialog>
            <dialog ref={courseImageRef} className="modal">
                <div className="w-[518px] h-auto pl-23px pt-19px pr-20px bg-white rounded-[3px] shadow border border-gray-300 flex flex-col relative">
                    <div className="flex w-full flex-row">
                        <div className="text-zinc-800 text-base font-semibold font-['Inter']">
                            课程封面
                        </div>
                        <div className="flex flex-1 justify-end">
                            <button
                                onClick={() => {
                                    const modal = courseImageRef.current;
                                    modal?.close();
                                }}
                                className="btn btn-sm btn-circle min-h-14px min-w-14px p-0 bg-white"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                    <div className="text-neutral-400 text-xs font-light font-['Inter']">
                        编辑课程封面，审核通过后显示
                    </div>
                    <div className="w-full h-0.25 bg-[#D6DDE4]"></div>
                    <div className="w-full mt-25px h-auto">
                        {ChangeImage(courseImage, setCourseImage)}
                    </div>
                    <div className="w-full h-0.25 bg-[#D6DDE4] mt-25px"></div>
                    <div className="flex w-full justify-end mt-10px mb-16px">
                        <div
                            onClick={handleSubmitCourseImage}
                            className="bg-primary text-[#FFF] text-xs font-not-italic font-500 btn min-w-95px min-h-24px p-0  w-95px h-24px text-center lh-24px mt-8px mr-20px rounded-18px"
                        >
                            保存
                        </div>
                    </div>
                </div>
            </dialog>
            <dialog ref={showAddChapterModal} className="modal">
                <div className="w-[340px] h-[200px] bg-white rounded-[3px] shadow border border-gray-300 flex flex-col items-center">
                    <div className="w-[235px] text-center text-[#292929] text-center font-Inter text-3.5 font-not-italic font-500 lh-normal mt-71px">
                        无法发布， 当前未添加课课程章节
                    </div>
                    <div className="text-center text-2.5 text-primary font-not-italic font-400 lh-normal mt-8px">
                        若要发布课程，至少需添加一个章节
                    </div>
                    <div className="flex flex-row mt-30px">
                        <button
                            onClick={() => {
                                const modal = showAddChapterModal.current;
                                modal?.close();
                            }}
                            className="w-[95px] h-6 rounded-[18px] border border-orange-600 flex justify-center items-center btn min-h-6 min-w-95px p-0 bg-white"
                        >
                            <div className="text-red-500 text-xs font-medium font-['Inter']">
                                取消
                            </div>
                        </button>
                        <button
                            onClick={handleToAdd}
                            className="w-[95px] h-6 bg-orange-600 rounded-[18px] border border-orange-600 flex justify-center items-center ml-45px btn min-h-6 min-w-95px p-0"
                        >
                            <div className="text-white text-xs font-medium font-['Inter']">
                                去添加
                            </div>
                        </button>
                    </div>
                </div>
            </dialog>
            <dialog ref={showSavemodal} className="modal">
                <div className="w-[340px] h-[200px] bg-white rounded-[3px] shadow border border-gray-300 flex flex-col items-center">
                    <div className="flex w-full justify-end">
                        <button
                            onClick={() => {
                                const modal = showSavemodal.current;
                                modal?.close();
                            }}
                            className="btn btn-sm btn-circle min-h-14px min-w-14px p-0 bg-white"
                        >
                            ✕
                        </button>
                    </div>
                    <div className="text-center text-[#292929] text-center font-Inter text-3.5 font-not-italic font-500 lh-normal mt-23px">
                        是否保留本次编辑？
                    </div>
                    <div className="flex flex-row mt-67px">
                        <button
                            onClick={() => {
                                const modal = showSavemodal.current;
                                modal?.close();
                            }}
                            className="w-[95px] h-6 rounded-[18px] border border-orange-600 flex justify-center items-center btn min-h-6 min-w-95px p-0 bg-white"
                        >
                            <div className="text-red-500 text-xs font-medium font-['Inter']">
                                不保留
                            </div>
                        </button>
                        <button
                            onClick={handleToSave}
                            className="w-[95px] h-6 bg-orange-600 rounded-[18px] border border-orange-600 flex justify-center items-center ml-45px btn min-h-6 min-w-95px p-0"
                        >
                            <div className="text-white text-xs font-medium font-['Inter']">
                                保留
                            </div>
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    );
}
