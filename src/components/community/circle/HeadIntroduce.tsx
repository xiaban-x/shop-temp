import Toast from "@/components/common/Toast";
import Image from "next/image";
import React, { use, useEffect, useRef, useState } from "react";

const HeadIntroduce = () => {
    // 当前是否已加入圈子
    const [isJoined, setIsJoined] = useState(true);

    // 指定状态
    const [isTop, setIsTop] = useState(false);
    const [showTopToast, setShowTopToast] = useState(false);

    const handleToTop = () => {
        if (isTop) {
            setIsTop(false);
            setShowTopToast(true);
        } else {
            setIsTop(true);
            setShowTopToast(true);
        }
    };
    useEffect(() => {
        if (showTopToast) {
            setTimeout(() => {
                setShowTopToast(false);
            }, 2000);
        }
    }, [showTopToast]);

    // 当前免打扰状态
    const doNotDisturb = useRef<HTMLDialogElement>(null);
    const [isNotDisturb, setIsNotDisturb] = useState(false);
    const [showDisturbToast, setShowDisturbToast] = useState(false);
    const handleDisturb = () => {
        if (!isNotDisturb) {
            doNotDisturb.current?.showModal();
            return;
        } else {
            setIsNotDisturb(false);
            setShowDisturbToast(true);
        }
    };
    const handleSaveDisturb = () => {
        setIsNotDisturb(true);
        setShowDisturbToast(true);
        doNotDisturb.current?.close();
    };
    useEffect(() => {
        if (showDisturbToast) {
            setTimeout(() => {
                setShowDisturbToast(false);
            }, 2000);
        }
    }, [showDisturbToast]);

    // 举报业务
    const reportRef = useRef<HTMLDialogElement>(null);
    const reportMsgList = [
        "发布色情\n违法信息",
        "存在欺诈\n骗钱行为",
        "此账号可\n能被盗用",
        "存在侵权\n行为",
        "发布伪冒\n品信息",
        "冒充他人",
        "侵犯未成\n年人权益",
        "其他",
    ];
    const [selectedOption, setSelectedOption] = useState<number[]>([]);

    const reportOption = (option: string, index: number) => {
        const handleSelectOption = (index: number) => {
            if (selectedOption.includes(index)) {
                setSelectedOption(
                    selectedOption.filter((item) => item !== index)
                );
            } else {
                setSelectedOption([...selectedOption, index]);
            }
        };
        const optionWithBreak = option.split("\n").map((text, i) => (
            <React.Fragment key={i}>
                {text}
                <br />
            </React.Fragment>
        ));
        return (
            <>
                <button
                    id="reportOption"
                    className={`w-20px h-20px border-2 rounded-0 ${
                        selectedOption.includes(index)
                            ? "border-primary"
                            : "border-#D9D9D9"
                    }`}
                    onClick={() => handleSelectOption(index)}
                >
                    {selectedOption.includes(index) && (
                        <Image
                            src="/images/community/circle/Vector.png"
                            alt="reportOption"
                            width={20}
                            height={20}
                        />
                    )}
                </button>
                <div
                    className={`ml-10px w-90px shrink-0 text-[#625C5A] text-3 font-not-italic font-400 lh-normal ${
                        selectedOption.includes(index)
                            ? "text-primary"
                            : "text-#625C5A"
                    }`}
                >
                    {optionWithBreak}
                </div>
            </>
        );
    };

    const [reportContent, setReportContent] = useState<string>("");
    const handleReport = () => {
        console.log("举报信息", selectedOption, reportContent);
        setShowReportTip(true);
        reportRef.current?.close();
    };

    const [showReportTip, setShowReportTip] = useState(false);
    useEffect(() => {
        if (showReportTip) {
            setTimeout(() => {
                setShowReportTip(false);
            }, 2000);

        }
    }, [showReportTip]);
    return (
        <>
            <div className={"bg-base-100 h-240px"}>
                {/*背景*/}
                <div className={"w-full h-140px relative"}>
                    <Image
                        src={"/images/community/circle/CircleDetailBG.png"}
                        alt={"background"}
                        width={0}
                        height={0}
                        sizes={"100vw"}
                        className={"w-full h-full"}
                    ></Image>
                    <details className="dropdown absolute top-10px right-25px">
                        <summary
                            className="text-white text-sm font-medium btn bg-transparent focus-visible:outline-none hover:bg-transparent border border-white
                    w-[40px] h-32px p-0 min-h-0 min-w-0 rounded-[3px]"
                        >
                            更多
                        </summary>
                        <ul className="z-[1] bg-#fff w-90px pt-4px pb-7px absolute right-0 space-y-3px">
                            {isJoined && (
                                <>
                                    <li>
                                        <button
                                            onClick={handleToTop}
                                            className="py-6px w-full text-center shrink-0 bg-#ecedf1 text-[#757575] text-3.5 font-not-italic font-500 lh-normal"
                                        >
                                            {isTop ? "取消置顶" : "置顶"}
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            onClick={handleDisturb}
                                            className="py-6px w-full text-center shrink-0 bg-#ecedf1 text-[#757575] text-3.5 font-not-italic font-500 lh-normal"
                                        >
                                            {isNotDisturb
                                                ? "取消免打扰"
                                                : "免打扰"}
                                        </button>
                                    </li>
                                </>
                            )}
                            <li>
                                <button
                                onClick={() => {
                                    reportRef.current?.showModal();
                                }}
                                className="py-6px w-full text-center shrink-0 bg-#ecedf1 text-[#757575] text-3.5 font-not-italic font-500 lh-normal">
                                    举报
                                </button>
                            </li>
                        </ul>
                    </details>
                </div>
                <div className={"flex items-start"}>
                    {/*圈子文字介绍*/}
                    <div
                        className={
                            "flex w-full justify-between items-end ml-20px mt-8px"
                        }
                    >
                        <div>
                            {/*圈子头像*/}
                            <Image
                                src={"/images/community/circle/CirclePic.png"}
                                alt={"pic"}
                                width={300}
                                height={160}
                                className={"absolute top-105px z-5"}
                            ></Image>
                            {/*主要文字部分*/}
                            <div className={"ml-320px"}>
                                <div className={"flex items-center"}>
                                    <span className={"text-2xl font-semibold"}>
                                        新智元
                                    </span>
                                    <Image
                                        src={
                                            "/images/community/circle/Medal1.png"
                                        }
                                        alt={"medal"}
                                        width={25}
                                        height={25}
                                        className={"ml-25px mr-8px"}
                                    ></Image>
                                    <Image
                                        src={
                                            "/images/community/circle/Medal2.png"
                                        }
                                        alt={"medal"}
                                        width={25}
                                        height={25}
                                    ></Image>
                                </div>
                                <div className={"text-sm text-#9E9E9E"}>
                                    提供最新的人工智能咨询，学习，交流；新时代新生事物。
                                </div>
                                {/*底部头像创建等信息*/}
                                <div
                                    className={
                                        "flex items-center mt-10px text-xs"
                                    }
                                >
                                    <span
                                        className={
                                            "border border-primary rounded-full"
                                        }
                                    >
                                        <Image
                                            src={
                                                "/images/platform/model/Avatar.png"
                                            }
                                            alt={"avatar"}
                                            width={24}
                                            height={24}
                                        ></Image>
                                    </span>
                                    <span className={"ml-9px mr-15px"}>
                                        李明
                                    </span>
                                    <span className={"mr-15px text-#9E9E9E"}>
                                        创建
                                    </span>
                                    <span className={"text-#9E9E9E"}>
                                        已有220人加入
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/*关注和加入圈子部分*/}
                        <div className={"flex items-center mb-22px"}>
                            <div
                                className={
                                    "btn btn-sm w-90px h-32px text-sm bg-transparent border border-primary text-primary"
                                }
                            >
                                关注
                            </div>
                            <div
                                className={
                                    "w-150px h-32px ml-15px mr-25px p0 btn btn-sm bg-primary text-base-100 flex justify-center items-center"
                                }
                            >
                                <span
                                    className={
                                        "text-base font-medium relative left-7px"
                                    }
                                >
                                    ￥29
                                </span>
                                <span className={"text-xs font-medium mr-10px"}>
                                    /月
                                </span>
                                <span
                                    className={"text-sm font-semibold pr-15px"}
                                >
                                    加入圈子
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {showTopToast &&
                Toast(`${isTop ? "已置顶该圈子" : "已取消置顶该圈子"}`)}
            {showDisturbToast &&
                Toast(
                    `${
                        isNotDisturb
                            ? "已设置该圈子消息免打扰"
                            : "已取消该圈子消息免打扰"
                    }`
                )}
            {showReportTip && Toast("已成功提交对新智元的举报")}
            <dialog ref={doNotDisturb} className="modal">
                <div className=" w-[340px] h-[200px] bg-white rounded-[3px] shadow border border-gray-300 flex flex-col items-center">
                    <div className="w-[235px] text-center text-zinc-800 text-sm font-medium font-['Inter'] mt-52px">
                        是否对该圈子设置消息免打扰？
                    </div>
                    <div className="text-primary text-center text-2.5 font-not-italic font-400 lh-normal mt-18px">
                        开启后将不再进行红点提醒
                    </div>
                    <div className="flex flex-row mt-40px">
                        <button
                            onClick={() => {
                                const modal = doNotDisturb.current;
                                modal?.close();
                            }}
                            className="w-[95px] h-6 rounded-[18px] border border-orange-600 flex justify-center items-center btn min-h-6 min-w-95px p-0 bg-white"
                        >
                            <div className="text-red-500 text-xs font-medium font-['Inter']">
                                取消
                            </div>
                        </button>
                        <button
                            onClick={handleSaveDisturb}
                            className="w-[95px] h-6 bg-orange-600 rounded-[18px] border border-orange-600 flex justify-center items-center ml-45px btn min-h-6 min-w-95px p-0"
                        >
                            <div className="text-white text-xs font-medium font-['Inter']">
                                确定
                            </div>
                        </button>
                    </div>
                </div>
            </dialog>
            <dialog ref={reportRef} className="modal">
                <div className="py-16px px-20px w-520px pb-64px bg-[#FFF] flex flex-col relative">
                    <div className="flex flex-col">
                        <div className="flex flex-row h-19px justify-center items-center">
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                                举报
                            </div>
                            <div className="i-my-icons-question w-12px h-12px ml-4px"></div>
                            <div className=" flex flex-1 justify-end">
                                <form method="dialog">
                                    <button
                                        onClick={() => {
                                            reportRef.current?.close();
                                        }}
                                        className="btn btn-sm btn-circle bg-[#FFF]"
                                    >
                                        <span className="w-14px h-14px">✕</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-1px"></div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute top-46px left-0" />
                    <div className="mt-3px w-full flex flex-wrap">
                        {reportMsgList.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-center w-120px mt-13px"
                            >
                                {reportOption(item, index)}
                            </div>
                        ))}
                    </div>
                    <div>
                        <textarea
                            name="reportcontent"
                            value={reportContent}
                            onChange={(e) => {
                                setReportContent(e.target.value);
                            }}
                            id="reportcontent"
                            placeholder="你正在举报圈子“新智元”，输入你想举报的内容（最多80字）"
                            className="mt-16px mb-66px w-full h-137px outline-none border-1 border-#d8d8d8 py-5px px-10px bg-#f6f7f9 text-[#474544] text-3 font-not-italic font-500 lh-normal"
                        ></textarea>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute bottom-48px left-0" />
                    <div className="flex flex-row justify-end absolute bottom-16px right-20px">
                        <button
                            onClick={handleReport}
                            className="bg-primary text-white btn p-0 min-w-0 min-h-0 w-23.75 h-6 shrink-0 text-[#FFF] text-3 font-not-italic font-500 lh-normal rounded-18px"
                        >
                            确定
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    );
};

export default HeadIntroduce;
