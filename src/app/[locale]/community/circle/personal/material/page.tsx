"use client";

import { MaterialProps } from "@/app/api/circle/personal/material/MatrialProps";
import { MaterialSimpleCard } from "@/components/community/personalCircle/material/MaterialSimpleCard";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import Toast from "@/components/common/Toast";

interface PersonalMaterialProps {
    title: string;
    content: string;
    fileUrl: string[];
}

export default function PersonalMaterial() {
    const [materialList, setMaterialList] = useState<MaterialProps[]>([
        {
            id: 1,
            title: "AIDL安装包&Parcelable数据文档",
            content: "AIDL安装包&Parecelable数据文档，有需要可免费下载",
            fileList: ["AIDL安装包.rar (7M)", "Parcelabe文档.txt (70kb)"],
            avatar: "/images/community/circle/avtar_personal.png",
            author: "李明",
            downloadCount: 0,
            createTime: "2021-10-10",
            isTop: false,
        },
        {
            id: 3,
            title: "素材标题",
            content: "素材内容",
            fileList: ["AIDL安装包.rar (7M)", "AIDL安装包.rar (7M)"],
            avatar: "/images/community/circle/avtar_personal.png",
            author: "李明",
            downloadCount: 0,
            createTime: "2021-10-10",
            isTop: false,
        },
        {
            id: 4,
            title: "素材标题",
            content: "素材内容",
            fileList: ["AIDL安装包.rar (7M)", "AIDL安装包.rar (7M)"],
            avatar: "/images/community/circle/avtar_personal.png",
            author: "李明",
            downloadCount: 0,
            createTime: "2021-10-10",
            isTop: false,
        },
        {
            id: 2,
            title: "素材标题",
            content: "素材内容",
            fileList: ["AIDL安装包.rar (7M)", "AIDL安装包.rar (7M)"],
            avatar: "/images/community/circle/avtar_personal.png",
            author: "李明",
            downloadCount: 0,
            createTime: "2021-10-10",
            isTop: false,
        },
    ]);
    const [hasMeterial, setHasMeterial] = useState<boolean>(
        materialList.length > 0
    );

    useEffect(() => {
        if (materialList.length > 0) {
            setHasMeterial(true);
        } else {
            setHasMeterial(false);
        }
    }, [materialList]);

    const handleMaterialProp = (dynamicProp: MaterialProps) => {
        // 修改dynamicList对应的值
        const index = materialList.findIndex(
            (item) => item.id === dynamicProp.id
        );
        const newDynamicList = [...materialList];
        newDynamicList[index] = dynamicProp;
        setMaterialList(newDynamicList);
    };

    const createMaterialRef = useRef<HTMLDialogElement>(null);

    const [meterialTitle, setMeterialTitle] = useState<string>("");
    const [meterialContent, setMeterialContent] = useState<string>("");
    const [meterialFile, setMeterialFile] = useState<string[]>([]);

    const handleFileUpload = (e: any) => {
        const file = e.target.files;
        console.log(file);
        setMeterialFile([...meterialFile, file[0].name]);
    };

    const handleFileDelete = (e: any) => {
        const index = e.target.getAttribute("data-index");
        const newFileList = [...meterialFile];
        newFileList.splice(Number(index), 1);
        setMeterialFile(newFileList);
    };

    const [showCreateMaterial, setShowCreateMaterial] =
        useState<boolean>(false);
    const handleSubmit = () => {
        // 上传素材
        const newMaterial: PersonalMaterialProps = {
            title: meterialTitle,
            content: meterialContent,
            fileUrl: meterialFile,
        };
        console.log(newMaterial);

        // 关闭弹窗
        const modal = createMaterialRef.current;
        modal?.close();

        setShowCreateMaterial(true);
    };

    useEffect(() => {
        if (showCreateMaterial) {
            setTimeout(() => {
                setShowCreateMaterial(false);
            }, 2000);
        }
    }, [showCreateMaterial, setShowCreateMaterial]);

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
                        上传圈子的相关素材
                    </div>
                    <div className="flex flex-1 justify-end">
                        <button
                            onClick={() =>
                                createMaterialRef.current?.showModal()
                            }
                            className="w-[116px] h-7 rounded-[3px] border border-orange-600 flex justify-center items-center btn min-h-7 min-w-116px bg-white"
                        >
                            <div className="w-[51px] h-[18px] text-orange-600 text-xs font-medium font-['Inter']">
                                上传素材
                            </div>
                        </button>
                    </div>
                </div>
                {hasMeterial ? (
                    <div className="flex flex-col w-full mb-10px">
                        {materialList.map((item) => (
                            <MaterialSimpleCard
                                {...item}
                                handleMaterialProp={handleMaterialProp}
                                key={item.id}
                            />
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
                            暂无素材
                        </div>
                    </div>
                )}
                {showCreateMaterial && Toast("素材成功上传！")}
            </div>
            <dialog ref={createMaterialRef} className="modal">
                <div className="w-[520px] h-[420px]pt-15px bg-white rounded-[3px] shadow border border-gray-300 flex flex-col relative">
                    <div className="flex w-full flex-row pl-20px">
                        <div className=" lh-normal text-zinc-800 text-base font-semibold font-['Inter'] flex items-end">
                            上传素材
                        </div>
                        <div className="flex flex-1 justify-end">
                            <button
                                onClick={() => {
                                    const modal = createMaterialRef.current;
                                    modal?.close();
                                }}
                                className="btn btn-sm btn-circle min-h-14px min-w-14px p-0 bg-white"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                    <div className="text-neutral-400 text-xs font-light font-['Inter'] pl-20px">
                        上传你的素材等资料
                    </div>
                    <form className="flex flex-col w-full mt-17px">
                        <label
                            htmlFor="materialTitle"
                            className="text-zinc-800 text-xs font-medium font-['Inter']"
                        ></label>
                        <input
                            placeholder="标题"
                            type="text"
                            id="materialTitle"
                            name="title"
                            value={meterialTitle}
                            onChange={(e) => setMeterialTitle(e.target.value)}
                            className="mt-3px pl-20px pb-10px pt-30px outline-none"
                            required
                        />
                        <div className="w-406px h-1px bg-[#C8C4C4]"></div>
                        <label
                            htmlFor="materialContent"
                            className="text-zinc-800 text-xs font-medium font-['Inter']"
                        ></label>
                        <textarea
                            placeholder="注释（0/100）"
                            id="materialContent"
                            name="content"
                            value={meterialContent}
                            onChange={(e) => setMeterialContent(e.target.value)}
                            className="outline-none overflow-auto pl-20px my-20px"
                            style={{
                                boxShadow: `0px 2px 2px 0px rgba(0, 0, 0, 0.25)`,
                            }}
                            required
                        ></textarea>
                        <div className="w-full pl-17px pb-6px min-h-177px flex flex-wrap">
                            {meterialFile.map((item, index) => (
                                <div
                                    key={index}
                                    className="ml-3px flex flex-col w-160px h-54px shrink-0 border-rd-0.5 border-1 border-solid border-[#F1F1F1] bg-[#E9E9E9] shadow-[0px_1px_1px_0px_rgba(252,252,252,0.25)_inset] cursor-pointer"
                                >
                                    <div className="w-full flex justify-end items-end">
                                        <button
                                            onClick={handleFileDelete}
                                            className="w-14px h-14px i-my-icons-close_wrong mt-1px mr-3px"
                                        ></button>
                                    </div>
                                    <u className="text-center shrink-0 text-[#504E4E] text-3.5 font-not-italic font-600 lh-normal underline truncate">
                                        {item}
                                    </u>
                                </div>
                            ))}
                            <label
                                htmlFor="materialFile"
                                className="ml-3px w-160px h-54px shrink-0 border-rd-0.5 border-1 border-solid border-[#F1F1F1] bg-[#E9E9E9] shadow-[0px_1px_1px_0px_rgba(252,252,252,0.25)_inset] flex flex-col justify-center items-center cursor-pointer"
                            >
                                <div className="i-my-icons-material_upload w-37px h-32px"></div>
                            </label>
                            <input
                                type="file"
                                id="materialFile"
                                name="fileUrl"
                                className="hidden" // 隐藏原生的文件选择输入框
                                onChange={(e) => handleFileUpload(e)}
                            />
                        </div>
                        <div className="text-[#9D9D9D] pl-17px text-3 font-not-italic font-300 lh-normal">
                            上传素材大小不超过2GB
                        </div>
                        <div className="w-full h-1px bg-[#C8C4C4]"></div>
                        <div className="flex flex-row justify-end items-center mt-10px pr-20px">
                            <div
                                onClick={handleSubmit}
                                className={`w-[95px] h-6 min-h-6 min-w-95px bg-primary rounded-[18px] border border-#E3E3E3 right-20px bottom-16px text-center btn`}
                            >
                                <div className="text-white text-xs font-medium font-['Inter'] lh-5">
                                    保存
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </dialog>
        </>
    );
}
