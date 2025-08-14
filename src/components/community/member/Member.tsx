import Image from "next/image";
import { use, useEffect, useRef, useState } from "react";
import Toast from "@/components/common/Toast";
import React from "react";

export interface MemberProps {
    id: number;
    avatarUrl: string;
    name?: string;
    profession?: string;
    comment?: string;
    facus?: boolean;
    isNew?: boolean;
    isBan?: boolean;
}

export const Member = ({
    member,
    setReportedMemberName,
}: {
    member: MemberProps;
    setReportedMemberName: (name: string) => void;
}) => {
    let { avatarUrl, name, profession, comment, facus, isNew, isBan } = member;

    const [showMenu, setShowMenu] = useState(false);

    const bakNameRef = useRef<HTMLDialogElement>(null);
    const [bakName, setBakName] = useState<string>();

    const [showWarn, setShowWarn] = useState(isBan);

    const hanleBan = () => {
        // TODO：禁言业务处理
        setShowWarn(!showWarn);
    };

    useEffect(() => {
        if (showWarn) {
            setTimeout(() => {
                setShowWarn(false);
            }, 1500);
        }
    }, [showWarn]);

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
        setReportedMemberName(name ? name : "匿名用户");
        reportRef.current?.close();
    };
    return (
        <>
            <div
                className={`flex relative ${
                    showMenu ? "z-1" : ""
                } w-full h-full px-20px py-16px bg-#fff drop-shadow-[0px_4px_4px_rgba(0,0,0,0.05)] mt-11px`}
            >
                {isNew && (
                    <button className="absolute top-0 left-0 w-56px h-34px i-my-icons-triangle">
                        <div className="absolute top-4px left-9px flex w-2.9735 h-4.1285 flex-col justify-center shrink-0 text-[#507999] text-3 font-not-italic font-500 lh-normal">
                            新
                        </div>
                    </button>
                )}
                <div className="w-42px h-42px rounded-full border-2px border-primary">
                    <Image
                        src={avatarUrl}
                        width={42}
                        height={42}
                        alt="avatar"
                    />
                </div>
                <div className="ml-12px flex flex-col">
                    <div className="flex">
                        <div className="text-[#292929] text-3.5 font-not-italic font-400 lh-normal">
                            {name}
                        </div>
                        <div className="text-[#858484] text-3.5 font-not-italic font-400 lh-normal ml-11px">
                            {profession}
                        </div>
                    </div>
                    <div className="text-[#9D9D9D] text-3 font-not-italic font-300 lh-normal">
                        {comment}
                    </div>
                </div>
                <div className="flex flex-1 justify-end items-center">
                    {facus ? (
                        <button className="w-78px h-26px border-1px border-#858484 text-#858484 text-3 font-not-italic font-500 lh-normal flex items-center justify-center">
                            互相关注
                        </button>
                    ) : (
                        <button className="w-78px h-26px border-1px border-primary text-primary text-3 font-not-italic font-500 lh-normal flex items-center justify-center">
                            关注
                        </button>
                    )}
                    <button className="ml-16px w-78px h-26px border-1px border-primary text-primary text-3 font-not-italic font-500 lh-normal flex items-center justify-center">
                        私信
                    </button>
                    <details className="dropdown dropdown-right ml-16px relative">
                        <summary
                            onClick={() => setShowMenu(!showMenu)}
                            className="btn p-0 min-h-0 min-w-0 h-32px w-32px bg-transparent"
                        >
                            <div className="i-my-icons-more_row"></div>
                        </summary>
                        <ul className="px-2px py-3px space-y-2px shadow bg-base-100 absolute top-50% right-0">
                            <li className="w-85px h-30px bg-#ecedf1 flex justify-center items-center">
                                <button
                                    onClick={() => {
                                        bakNameRef.current?.showModal();
                                    }}
                                    className="text-[#757575] text-3.5 font-not-italic font-500 lh-normal"
                                >
                                    备注
                                </button>
                            </li>
                            <li className="w-85px h-30px bg-#ecedf1 flex justify-center items-center">
                                <button
                                    onClick={hanleBan}
                                    className="text-[#757575] text-3.5 font-not-italic font-500 lh-normal"
                                >
                                    {showWarn ? "取消禁言" : "禁言"}
                                </button>
                            </li>
                            <li className="w-85px h-30px bg-#ecedf1 flex justify-center items-center">
                                <button
                                    onClick={() => {
                                        reportRef.current?.showModal();
                                    }}
                                    className="text-[#757575] text-3.5 font-not-italic font-500 lh-normal"
                                >
                                    举报
                                </button>
                            </li>
                        </ul>
                    </details>
                </div>
            </div>
            {showWarn && Toast(`${name}已被禁言`)}
            <dialog ref={bakNameRef} className="modal">
                <div className="w-[340px] h-[400px]pt-15px bg-white rounded-[3px] shadow border border-gray-300 flex flex-col relative">
                    <div className="flex w-full flex-row mt-20px pl-20px">
                        <div className=" lh-normal text-zinc-800 text-base font-semibold font-['Inter'] flex items-end">
                            更换名字
                        </div>
                    </div>
                    <div className="flex justify-center items-center w-full h-114px">
                        <input
                            value={bakName}
                            type="text"
                            className="w-234px bg-#f6f7f9 pl-8px py-6px outline-none"
                            placeholder={`为${name}输入备注名字`}
                        />
                    </div>
                    <div className="flex flex-row justify-center mb-20px">
                        <button
                            onClick={() => {
                                bakNameRef.current?.close();
                            }}
                            className="w-[95px] h-6 rounded-[18px] border border-orange-600 flex justify-center items-center btn min-h-6 min-w-95px p-0 bg-white"
                        >
                            <div className="text-red-500 text-xs font-medium font-['Inter']">
                                取消
                            </div>
                        </button>
                        <button
                            onClick={() => {
                                setBakName(name);
                                bakNameRef.current?.close();
                            }}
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
                            placeholder="请输入举报信息"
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
