"use client";

import Toast from "@/components/common/Toast";
import { Member, MemberProps } from "@/components/community/member/Member";
import { PersonalCircleHeaderCard } from "@/components/community/personalCircle/HeaderCard";
import { set } from "mobx";
import { use, useEffect, useState } from "react";

export default function CircleMembersPage() {
    const [selectType, setSelectType] = useState(1);
    const members: MemberProps[] = [
        {
            id: 1,
            name: "张三",
            avatarUrl: "/images/community/circle/avtar_personal.png",
            profession: "管理员",
            comment: "我是一位管理员",
            facus: true,
            isNew: true,
        },
        {
            id: 2,
            name: "张三",
            avatarUrl: "/images/community/circle/avtar_personal.png",
            profession: "管理员",
            comment: "我是一位管理员",
            facus: false,
            isNew: false,
        },
    ];

    // 是否显示举报提示
    const [showReportTip, setShowReportTip] = useState(false);
    const [reportedMemberName, setReportedMemberName] = useState<string | null>();

    useEffect(() => {
        // 监听举报提示
        if (reportedMemberName) {
            setShowReportTip(true)
        }

        setTimeout(() => {
            setShowReportTip(false)
            setReportedMemberName(null)
        }, 2000)
    }, [reportedMemberName]);
    return (
        <>
            <div
                className={"bg-#EBEDF0 flex flex-col flex-1 ml-11.4vw mr-20px"}
            >
                {/*正文*/}
                <div className={" flex flex-col"}>
                    {/*头部*/}
                    <div className={"w-full"}>
                        <div className=" h-240px">
                            <PersonalCircleHeaderCard />
                        </div>
                    </div>
                    <div className="flex w-full justify-between pr-300px mt-24px">
                        <div className="text-[#878787] text-3 font-not-italic font-600 lh-24px">
                            圈子成员
                        </div>
                        <div className="flex justify-center items-center">
                            <button className="w-60px h-18px border-primary border-1px flex justify-center items-center rounded-18px">
                                <div className="i-my-icons-search_orange w-11px h-11px"></div>
                                <div className="flex w-7.77775 h-3.85725 flex-col justify-center shrink-0 text-primary text-3 font-not-italic font-500 lh-normal ml-3px">
                                    搜索
                                </div>
                            </button>
                            <button
                                onClick={() => {
                                    setSelectType(1);
                                }}
                                className={`flex items-center ${
                                    selectType === 1
                                        ? "text-primary font-600"
                                        : "text-#646464 font-400"
                                } text-3 font-not-italic font-400 lh-24px ml-21px`}
                            >
                                成员
                            </button>
                            <div className="w-0.25 h-2.75 bg-[#646464] ml-7px"></div>
                            <button
                                onClick={() => {
                                    setSelectType(2);
                                }}
                                className={`${
                                    selectType === 2
                                        ? "text-primary font-600"
                                        : "text-#646464 font-400"
                                } text-3 font-not-italic lh-24px ml-7px`}
                            >
                                粉丝
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col w-full pr-300px">
                        {members.map((item) => (
                            <Member
                                key={item.id}
                                member={item}
                                setReportedMemberName={setReportedMemberName}
                            />
                        ))}
                    </div>
                </div>
            </div>
            {showReportTip && Toast(`已成功提交对${reportedMemberName}的举报`)}
        </>
    );
}
