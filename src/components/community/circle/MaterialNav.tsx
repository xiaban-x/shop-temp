import Image from "next/image";
import React from "react";

interface materialInfoClass {
    title: string,
    content: string,
    link: string[],
    labels?: string[],
    avatar: string,
    author: string,
    downloadCount: number,
    time: string
}

// let isJoin = circleStore.isJoin
let isJoin = false;
const MaterialNav = ({ setShowMaterialToast, setShowMaterialSuccessToast }: any) => {
    const handleClickLink = () => {
        // isJoin = circleStore.isJoin
        isJoin = false;
        if (isJoin) {
            setShowMaterialSuccessToast(true)
            // 三秒后隐藏提醒框
            setTimeout(() => {
                setShowMaterialSuccessToast(false);
            }, 3000)
        } else {
            setShowMaterialToast(true)
            // 三秒后隐藏提醒框
            setTimeout(() => {
                setShowMaterialToast(false);
            }, 3000)
        }
    }
    //素材卡片数据
    const materialInfo: materialInfoClass[] = [
        {
            title: 'AIDL安装包&Parcelable数据文档 ',
            content: 'AIDL安装包&Parecelable数据文档，有需要可免费下载~',
            link: ["AIDL安装包.rar (7M) ", "AIDL安装包.rar (7M) "],
            labels: ["免费"],
            avatar: "/images/platform/model/Avatar.png",
            author: "李明",
            downloadCount: 1.5,
            time: '17'
        },
        {
            title: 'AIDL安装包&Parcelable数据文档 ',
            content: 'AIDL安装包&Parecelable数据文档，有需要可免费下载~',
            link: ["AIDL安装包.rar (7M) ", "AIDL安装包.rar (7M) "],
            avatar: "/images/platform/model/Avatar.png",
            author: "李明",
            downloadCount: 1.5,
            time: '17'
        },
        {
            title: 'AIDL安装包&Parcelable数据文档 ',
            content: 'AIDL安装包&Parecelable数据文档，有需要可免费下载~',
            link: ["AIDL安装包.rar (7M) ", "AIDL安装包.rar (7M) "],
            avatar: "/images/platform/model/Avatar.png",
            author: "李明",
            downloadCount: 1.5,
            time: '17'
        },
        {
            title: 'AIDL安装包&Parcelable数据文档 ',
            content: 'AIDL安装包&Parecelable数据文档，有需要可免费下载~',
            link: ["AIDL安装包.rar (7M) ", "AIDL安装包.rar (7M) "],
            avatar: "/images/platform/model/Avatar.png",
            author: "李明",
            downloadCount: 1.5,
            time: '17'
        },
        {
            title: 'AIDL安装包&Parcelable数据文档 ',
            content: 'AIDL安装包&Parecelable数据文档，有需要可免费下载~',
            link: ["AIDL安装包.rar (7M) ", "AIDL安装包.rar (7M) "],
            avatar: "/images/platform/model/Avatar.png",
            author: "李明",
            downloadCount: 1.5,
            time: '17'
        },
    ]
    // 素材卡片
    const materialCard = (materialInfo: materialInfoClass) => {
        return (
            <div className={"bg-base-100 w-full h-160px mb-10px pt-20px pr-32px pb-px pl-33px"}>
                {/*标题*/}
                <div
                    className={"font-bold"}>
                    <span className={"mb-4px"}>{materialInfo.title}</span>
                </div>
                {/*内容*/}
                <div className={"text-#9D9D9D text-sm font-medium"}>{materialInfo.content}</div>
                {/*标签*/}
                <div className={"flex items-center"}>
                    {materialInfo.labels !== null ? (materialInfo.labels?.map((item, index) => (
                        <span key={index}
                            className={"w-45px h-18px rounded-3px flex justify-center items-center bg-#f7fcfc text-#509983"}>{item}</span>
                    ))) : <span> </span>}
                </div>
                {/*链接*/}
                <div className={"mt-15px"}>
                    {materialInfo.link.map((item, index) => (
                        <span
                            onClick={() => handleClickLink()}
                            key={index}
                            className={"text-#504E4E mr-10px text-sm underline font-semibold font-['PingFang+SC']"}>{item}</span>
                    ))}
                </div>
                {/*头像和名字*/}
                <div className={"flex justify-between items-center text-xs  text-#292929 font-semibold font-['PingFang+SC']"}>
                    <div className={"flex mt-10px items-center mb-5px"}>
                        <div className={"border border-primary rounded-full mr-9px"}><Image src={materialInfo.avatar} alt={"avatar"} width={24} height={24} /></div>
                        <span className={"mr-27px"}>{materialInfo.author}</span>
                        <span className={"text-#999999"}>{materialInfo.downloadCount}w次下载次数</span>
                    </div>
                    <span className={"text-#999999"}>{materialInfo.time}小时前上传</span>
                </div>
            </div>
        )
    }

    return (
        <div className={"mr-40px w-full"}>
            {/*<div*/}
            {/*    className="btn btn-sm w-141px h-47px bg-#292929 rounded flex justify-center items-center text-base-100 text-lg font-semibold font-['PingFang+SC'] absolute top-[-60px] right-19px">*/}
            {/*    <span className={"i-my-icons-upload_material mr-6px"}></span>*/}
            {/*    <span>上传</span>*/}
            {/*</div>*/}
            {/*素材主体*/}
            <div className={"min-h-screen w-full"}>
                <div className={"flex flex-wrap w-full"}>
                    {/*上方选择器*/}
                    <div className={"w-full flex justify-between items-center pt-21px pb-10px pl-10px w-56.9vw"}>
                        <div className="flex justify-center">
                            <span className="font-500 text-sm text-#878787 lh-12px">圈子素材</span>
                            <span className="font-400 text-xs lh-12px text-#BABABA ml-9px">加入圈子可下载全量素材</span>
                        </div>
                        <div className={"relative w-60px"}>
                            <select name="dynamicSelect" id="dynamicSelect" title={"全部"} className={"w-60px h-18px text-12px bg-transparent pl-15% flex justify-center items-center text-primary border border-primary rounded-full custom-arrow"}>
                                <option value="all">全部</option>
                                <option value="free">免费</option>
                            </select>
                            <Image src={"/images/community/circle/Arrow.png"} alt={"arrow"} width={9} height={9} className={"absolute right-10px top-35%"} />
                        </div>
                    </div>
                    {
                        materialInfo.map((item, index) => (
                            materialCard(item)
                        ))}
                </div>
            </div>
        </div>
    )
}

export default MaterialNav
