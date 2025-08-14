import { useEffect, useState } from "react";
import { useGetCircleList, useGetCircleTags } from "@/app/api/circle/circle";

interface CreateCircleFirstInfo {
    circleName: string;
    circleIntroduce: string;
    activeTags: string[];
    setCircleName?: (circleName: string) => void;
    setCircleIntroduce?: (circleIntroduce: string) => void;
    setActiveTags?: (tags: string[]) => void;
    setIsNext?: (flag: boolean) => void;
}

export const CreateCircleFirst = (props: CreateCircleFirstInfo) => {
    const {
        circleName,
        circleIntroduce,
        activeTags,
        setCircleName,
        setCircleIntroduce,
        setActiveTags,
        setIsNext,
    } = props;

    // 绑定输入数据
    const handleCircleNameChange = (e: any) => {
        handleCircleNameExist(e.target.value);
        handleCircleNameLength(e.target.value);
        if (setCircleName) {
            setCircleName(e.target.value);
        }
    };

    // 判断名称是否存在
    const initCircleName = ["人工智能", "3D技术", "计算机技术"];
    const [isCircleNameExist, setIsCircleNameExist] = useState<boolean>(false);
    const handleCircleNameExist = (circleName: string) => {
        const isExist = initCircleName.includes(circleName);
        setIsCircleNameExist(isExist);
    };

    // 判断数据长度是否超出
    const [isCircleNameLength, setIsCircleNameLength] =
        useState<boolean>(false);
    const handleCircleNameLength = (circleName: string) => {
        const isLength = circleName.length > 10;
        setIsCircleNameLength(isLength);
    };

    const handleIntroduceChange = (e: any) => {
        if (setCircleIntroduce) {
            setCircleIntroduce(e.target.value);
        }
    };
    // const = useGetCircles()
    // const tags = ["人工智能", "3D技术", "计算机技术"];
    const { circleTagsData, circleTagsError, isCircleTagsLoading } =
        useGetCircleTags();
    const tags = circleTagsData;

    const handleActive = (item: string) => {
        if (activeTags.includes(item)) {
            const newActiveTag = activeTags.filter((i) => i !== item);
            if (setActiveTags) {
                setActiveTags(newActiveTag);
            }
        } else {
            if (setActiveTags) {
                setActiveTags([...activeTags, item]);
            }
        }
    };

    // 所有内容不为空，则可以点击下一步
    useEffect(() => {
        if (circleName && circleIntroduce && activeTags.length > 0) {
            if (setIsNext) setIsNext(true);
        }
    }, [circleName, circleIntroduce, activeTags, setIsNext]);

    return (
        <>
            <div className="flex flex-col relative">
                <div className="text-zinc-800 text-sm font-medium font-['Inter']">
                    设置名字
                </div>
                <div className="text-neutral-400 text-xs font-light font-['Inter']">
                    可在圈子主页再次修改
                </div>
                <div className="w-full h-2.5" />
                <input
                    value={circleName}
                    onChange={handleCircleNameChange}
                    type="text"
                    className="w-[480px] h-8 bg-neutral-100 rounded-sm shadow-inner border border-zinc-300 mt-15px bg-[#F6F7F9] outline-none pl-8px text-zinc-800 text-sm font-medium"
                />
                {isCircleNameExist && (
                    <div className="text-red-700 text-xs font-light font-['Inter'] absolute bottom--21px left-0">
                        该名字已存在
                    </div>
                )}
                {isCircleNameLength && (
                    <div className="text-red-700 text-xs font-light font-['Inter'] absolute bottom--21px left-0">
                        名字长度超出
                    </div>
                )}
            </div>
            <div className="flex flex-col mt-46px">
                <div className="text-zinc-800 text-sm font-medium font-['Inter']">
                    简短介绍
                </div>
                <div className="text-neutral-400 text-xs font-light font-['Inter']">
                    用关键简洁的语句告诉成员为什么要加入
                </div>
                <input
                    value={circleIntroduce}
                    onChange={handleIntroduceChange}
                    type="text"
                    className={`w-[480px] h-8 bg-neutral-100 rounded-sm shadow-inner border border-zinc-300 mt-15px bg-[#F6F7F9] outline-none pl-8px text-[#0B0B0B] text-sm font-medium`}
                />
            </div>
            <div className="flex flex-row mt-20px justify-start items-center pb-49px">
                <div className="text-zinc-800 text-xs font-medium font-['Inter']">
                    标签
                </div>
                {isCircleTagsLoading ? (
                    <div>刷新中</div>
                ) : (
                    tags?.map((item, index) => (
                        <div
                            onClick={() => handleActive(item.name)}
                            key={index}
                            className={`w-max h-[20px] rounded-[18px] border px-9px
                ${
                    activeTags.includes(item.name)
                        ? "border-orange-600 text-orange-600"
                        : "border-black text-black"
                } flex justify-center items-center cursor-pointer ml-5px 
                 text-xs font-medium font-['Inter']`}
                        >
                            {item.name}
                        </div>
                    ))
                )}

                <div
                    className="group w-max h-18px rounded-[18px] border px-9px
            border-black flex justify-center items-center hover:border-orange-600 cursor-pointer ml-5px
            text-black text-xs font-medium font-['Inter'] hover:text-orange-600"
                >
                    更多
                    <div className="i-my-icons-right_arrow max-w-5px max-h-10px ml-6px group-hover:i-my-icons-right_arrow_orange" />
                </div>
            </div>
        </>
    );
};
