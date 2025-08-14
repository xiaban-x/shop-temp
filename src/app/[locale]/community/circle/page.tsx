"use client";
import {CreateCircleFirst} from "@/components/community/createCircle/CreateCircleFirst";
import {CreateCircleSecond} from "@/components/community/createCircle/CreateCircleSecond";
import Image from "next/image";
import {usePathname, useRouter} from "next/navigation";
import { useRef, useState} from "react";
import {
    PagingQueryRequest,
    useGetCircleList,
    addCircle,
    AddCircleRequest, useGetCircleTags, CircleTagsResClass
} from "@/app/api/circle/circle";
import {CircleCard} from "@/components/community/circle/CircleCard";
import circleStore from "@/stores/CircleStore";

/**
 * TODO: store统一，后面发布圈子也要用
 */
export interface CreateCircleInfo {
    circleName: string;
    circleIntroduce: string;
    activeTags: string[];
    paidModel: number;
    price: number;
    discount: number;
    actual: number;
    priceMonth: number;
    discountMonth: number;
    actualMonth: number;
    priceYear: number;
    discountYear: number;
    actualYear: number;
    priceQuarter: number;
    discountQuarter: number;
    actualQuarter: number;
}

const CirclePage = () => {
    const getCircles: PagingQueryRequest = {
        page: 1,
        cursor: 0,
        limit: 10
    }
    //获取所有圈子id  
    const {circlesData, circlesError, isCirclesLoading} = useGetCircleList(getCircles);

    const [createCircleInfo, setCreateCircleInfo] = useState<CreateCircleInfo>({
        circleName: "",
        circleIntroduce: "",
        activeTags: [],
        paidModel: 1,
        price: 0,
        discount: 1,
        actual: 0,
        priceMonth: 0,
        discountMonth: 1,
        actualMonth: 0,
        priceYear: 0,
        discountYear: 1,
        actualYear: 0,
        priceQuarter: 0,
        discountQuarter: 1,
        actualQuarter: 0,
    });

    const createCircle = useRef(null);

    const showDialog = () => {
        const moadl: any = createCircle.current;
        moadl.showModal();
    };
    //课程卡片数据
    // const courseInfo: entranceCardInfoClass[] = [
    //     {
    //         image: "/images/community/circle/CourseCard.png",
    //         labels: ["录播", "图文"],
    //         title: "ChatGPT规模化服务的经验",
    //         author: "红霞",
    //         avatar: "/images/platform/model/Avatar.png",
    //         introduce:
    //             "是一个汇聚建筑行业从业者的在线社交平台，旨在提供一个交流、学习和分享建筑设计经验的平台。",
    //         price: 200,
    //         numberOfPeople: 220,
    //         isCircle: true,
    //     },
    //     {
    //         image: "/images/community/circle/CourseCard.png",
    //         labels: ["录播", "图文"],
    //         title: "ChatGPT规模化服务的经验",
    //         author: "红霞",
    //         avatar: "/images/platform/model/Avatar.png",
    //         introduce:
    //             "是一个人工智能爱好者的社交平台，旨在提供一个学习交流的机会。",
    //         price: 100,
    //         numberOfPeople: 220,
    //         isCircle: true,
    //     },
    //     {
    //         image: "/images/community/circle/CourseCard.png",
    //         labels: ["录播", "图文"],
    //         title: "ChatGPT规模化服务的经验",
    //         author: "红霞",
    //         avatar: "/images/platform/model/Avatar.png",
    //         introduce:
    //             "推广机器人技术和文化，促进机器人行业未来的发展。包括机器人爱好者、科学家、学生和教师、工程师和制造商等不同背景的人员。",
    //         numberOfPeople: 220,
    //         price: 100,
    //         isCircle: true,
    //     },
    //     {
    //         image: "/images/community/circle/CourseCard.png",
    //         labels: ["录播", "图文"],
    //         title: "ChatGPT规模化服务的经验",
    //         author: "红霞",
    //         avatar: "/images/platform/model/Avatar.png",
    //         introduce: "前微软资深软件工程师，10+年经验",
    //         numberOfPeople: 220,
    //         price: 100,
    //         isCircle: true,
    //     },
    //     {
    //         image: "/images/community/circle/CourseCard.png",
    //         labels: ["录播", "图文"],
    //         title: "ChatGPT规模化服务的经验",
    //         author: "红霞",
    //         avatar: "/images/platform/model/Avatar.png",
    //         introduce: "前微软资深软件工程师，10+年经验",
    //         numberOfPeople: 220,
    //         price: 100,
    //         isCircle: true,
    //     },
    //     {
    //         image: "/images/community/circle/CourseCard.png",
    //         labels: ["录播", "图文"],
    //         title: "ChatGPT规模化服务的经验",
    //         author: "红霞",
    //         avatar: "/images/platform/model/Avatar.png",
    //         introduce: "前微软资深软件工程师，10+年经验",
    //         numberOfPeople: 220,
    //         price: 100,
    //         isCircle: true,
    //     },
    //     {
    //         image: "/images/community/circle/CourseCard.png",
    //         labels: ["录播", "图文"],
    //         title: "ChatGPT规模化服务的经验",
    //         author: "红霞",
    //         avatar: "/images/platform/model/Avatar.png",
    //         introduce: "前微软资深软件工程师，10+年经验",
    //         numberOfPeople: 220,
    //         price: 100,
    //         isCircle: true,
    //     },
    // ];
    const [isNext, setIsNext] = useState<boolean>(false);

    const [circleName, setCircleName] = useState<string>("");
    const [circleIntroduce, setCircleIntroduce] = useState<string>("");
    const [activeTags, setActiveTags] = useState<string[]>([]);

    // 输入价格
    const [inputPrice, setInputPrice] = useState("");

    // 折扣
    const [discount, setDiscount] = useState(1);

    // 实际价格
    const [actual, setActual] = useState("");

    // 按月、按季、按年的输入价格和折扣
    const [inputMonthPrice, setInputMonthPrice] = useState("");
    const [inputQuarterPrice, setInputQuarterPrice] = useState("");
    const [inputYearPrice, setInputYearPrice] = useState("");
    const [discountMonth, setDiscountMonth] = useState(1);
    const [discountQuarter, setDiscountQuarter] = useState(1);
    const [discountYear, setDiscountYear] = useState(1);
    const [actualMonth, setActualMonth] = useState("");
    const [actualQuarter, setActualQuarter] = useState("");
    const [actualYear, setActualYear] = useState("");
    // 获取标签列表
    const {circleTagsData, circleTagsError, isCircleTagsLoading} = useGetCircleTags();
    const [page, SetPage] = useState<number>(1);
    const changePage = (page: number) => {
        if (page > 2 || page < 1) return;
        SetPage(page);
    };
    const addCircleByVerify = (info: CreateCircleInfo, fees: { type: string, amount: number }[] = []) => {
        if (circleTagsData) {
            const activeTagsIds = mapTagsToIds(info.activeTags, circleTagsData);
            if (fees.length === 0) {
                const newAddCircleInfo: AddCircleRequest = {
                    name: info.circleName,
                    description: info.circleIntroduce,
                    tags: activeTagsIds,
                    bgImage: "http://dummyimage.com/1180x140",
                    cover: "http://dummyimage.com/300x160"
                };
                addCircle(newAddCircleInfo).then(r => {
                    circleStore.setCircleNoPublish(r);
                    circleStore.setAddCircleReqData(newAddCircleInfo);
                });
            } else {
                const newAddCircleInfo: AddCircleRequest = {
                    name: info.circleName,
                    description: info.circleIntroduce,
                    tags: activeTagsIds,
                    fees: fees,
                    bgImage: "http://dummyimage.com/1180x140",
                    cover: "http://dummyimage.com/300x160"
                };
                addCircle(newAddCircleInfo).then(r => {
                    circleStore.setCircleNoPublish(r);
                    circleStore.setAddCircleReqData(newAddCircleInfo);
                });
            }

        }
    };
    const mapTagsToIds = (activeTags: string[], tagsData: CircleTagsResClass[]): string[] => {
        return activeTags.map(tagName => {
            const tagObject = tagsData.find(tag => tag.name === tagName);
            return tagObject ? tagObject.id : null;
        }).filter(id => id !== null) as string[];
    };
    const router = useRouter();
    const pathName = usePathname();
    const handleNext = () => {
        // 给createCircleInfo部分赋值
        const newCreateCircleInfo = {...createCircleInfo};
        newCreateCircleInfo.circleName = circleName;
        newCreateCircleInfo.circleIntroduce = circleIntroduce;
        newCreateCircleInfo.activeTags = activeTags;
        newCreateCircleInfo.price = Number(actual);
        newCreateCircleInfo.discount = discount;
        newCreateCircleInfo.actual = Number(actual);
        newCreateCircleInfo.priceMonth = Number(actualMonth);
        newCreateCircleInfo.discountMonth = discountMonth;
        newCreateCircleInfo.actualMonth = Number(actualMonth);
        newCreateCircleInfo.priceQuarter = Number(actualQuarter);
        newCreateCircleInfo.discountQuarter = discountQuarter;
        newCreateCircleInfo.actualQuarter = Number(actualQuarter);
        newCreateCircleInfo.priceYear = Number(actualYear);
        newCreateCircleInfo.discountYear = discountYear;
        newCreateCircleInfo.actualYear = Number(actualYear);
        setCreateCircleInfo(newCreateCircleInfo);
        // 如果是最后一页打印数据
        if (page === 2) {
            if ((isNaN(newCreateCircleInfo.actualMonth) || newCreateCircleInfo.actualMonth == 0) &&
                (isNaN(newCreateCircleInfo.actualQuarter) || newCreateCircleInfo.actualQuarter === 0) &&
                (isNaN(newCreateCircleInfo.actualYear) || newCreateCircleInfo.actualYear === 0) &&
                (isNaN(newCreateCircleInfo.actual) || newCreateCircleInfo.actual === 0)) {
                addCircleByVerify(newCreateCircleInfo);
            } else {
                const fees = [
                    {type: "month", amount: newCreateCircleInfo.discountMonth},
                    {type: "quarter", amount: newCreateCircleInfo.discountQuarter},
                    {type: "year", amount: newCreateCircleInfo.actualYear},
                    {type: "perpetual", amount: newCreateCircleInfo.actual},
                ];
                addCircleByVerify(newCreateCircleInfo, fees);
            }

            handleClose();
            setTimeout(() => {
                changePage(1);
            }, 500);
            // 跳转到个人圈子主页
            router.push(`${pathName}/personal`);
            return;
        } else {
            changePage(page + 1);
        }
    };

    const handleClose = () => {
        // 将所有数据设置为空
        setCircleName("");
        setCircleIntroduce("");
        setActiveTags([]);
        setInputPrice("");
        setDiscount(1);
        setActual("");
        setInputMonthPrice("");
        setInputQuarterPrice("");
        setInputYearPrice("");
        setDiscountMonth(1);
        setDiscountQuarter(1);
        setDiscountYear(1);
        setActualMonth("");
        setActualQuarter("");
        setActualYear("");
        setIsNext(false);
        changePage(1);
        const moadl: any = createCircle.current;
        moadl.close();
    };

    return (
        <>
            <div className={"ml-2.78vw mt-56px"}>
                <div className={"flex justify-end items-center mr-49px mb-9px"}>
                    <div className={"flex items-center text-xs font-medium"}>
                        <div className={"relative"}>
                            <select
                                name="circleSelect"
                                id="circleSelect"
                                className={
                                    "w-95px h-24px bg-transparent pl-30% flex justify-center items-center text-primary border border-primary rounded-full custom-arrow"
                                }
                            >
                                <option value="all">全部</option>
                                <option value="other">部分</option>
                            </select>
                            <Image
                                src={"/images/community/circle/Arrow.png"}
                                alt={"arrow"}
                                width={14}
                                height={12}
                                className={"absolute right-25px top-30%"}
                            />
                        </div>
                        <div
                            className={"text-primary ml-10px mr-10px text-2xl"}
                        >
                            |
                        </div>
                        <button
                            onClick={showDialog}
                            className={
                                "btn btn-xs btn-primary text-base-100 rounded-full w-95px h-24px m0 p0"
                            }
                        >
                            <span className={"text-xs"}>创建圈子</span>
                            <span
                                className={"i-my-icons-plus_bold_white"}
                            ></span>
                        </button>
                    </div>
                </div>
                {/*圈子主体*/}
                <div className={"flex flex-wrap w-full"}>
                    {circlesData?.items.map((item, index) => (
                        <div className="mx-15px my-10px" key={index}>{CircleCard(item)}</div>
                    ))}
                </div>
            </div>

            <dialog ref={createCircle} className="modal">
                <div className="py-16px px-20px w-520px h-420px bg-[#FFF] flex flex-col relative">
                    <div className="flex flex-col">
                        <div className="flex flex-row h-19px justify-center items-center">
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                                创建圈子
                            </div>
                            <div className="i-my-icons-question w-12px h-12px ml-4px"></div>
                            <div className=" flex flex-1 justify-end">
                                <form method="dialog">
                                    <button
                                        onClick={handleClose}
                                        className="btn btn-sm btn-circle bg-[#FFF]"
                                    >
                                        <span className="w-14px h-14px">✕</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-1px">
                            分享你的兴趣，专业技能，制定课程，主持成员聊天讨论等
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute top-56px left-0"/>
                    <div className="mt-20px">
                        {(() => {
                            switch (page) {
                                case 1:
                                    return (
                                        <CreateCircleFirst
                                            circleName={circleName}
                                            setCircleName={setCircleName}
                                            circleIntroduce={circleIntroduce}
                                            setCircleIntroduce={
                                                setCircleIntroduce
                                            }
                                            activeTags={activeTags}
                                            setActiveTags={setActiveTags}
                                            setIsNext={setIsNext}
                                        />
                                    );
                                case 2:
                                    return (
                                        <CreateCircleSecond
                                            paidModel={1}
                                            inputPrice={inputPrice}
                                            setInputPrice={setInputPrice}
                                            discount={discount}
                                            setDiscount={setDiscount}
                                            actual={actual}
                                            setActual={setActual}
                                            inputMonthPrice={inputMonthPrice}
                                            setInputMonthPrice={
                                                setInputMonthPrice
                                            }
                                            discountMonth={discountMonth}
                                            setDiscountMonth={setDiscountMonth}
                                            actualMonth={actualMonth}
                                            setActualMonth={setActualMonth}
                                            inputQuarterPrice={
                                                inputQuarterPrice
                                            }
                                            setInputQuarterPrice={
                                                setInputQuarterPrice
                                            }
                                            discountQuarter={discountQuarter}
                                            setDiscountQuarter={
                                                setDiscountQuarter
                                            }
                                            actualQuarter={actualQuarter}
                                            setActualQuarter={setActualQuarter}
                                            inputYearPrice={inputYearPrice}
                                            setInputYearPrice={
                                                setInputYearPrice
                                            }
                                            discountYear={discountYear}
                                            setDiscountYear={setDiscountYear}
                                            actualYear={actualYear}
                                            setActualYear={setActualYear}
                                            setIsNext={setIsNext}
                                        />
                                    );
                                    break;
                                default:
                                    return null; // 或者渲染默认内容
                            }
                        })()}
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute bottom-48px left-0"/>
                    <div className="flex flex-row justify-end absolute bottom-16px right-20px">
                        {page > 1 && (
                            <button
                                onClick={() => changePage(page - 1)}
                                className="w-[95px] h-6 bg-white rounded-[18px] border border-orange-600"
                            >
                                <div className="text-orange-600 text-xs font-medium font-['Inter']">
                                    上一步
                                </div>
                            </button>
                        )}
                        <button
                            onClick={handleNext}
                            className={`w-[95px] h-6 ${
                                isNext ? "bg-orange-600" : "bg-rose-200"
                            } rounded-[18px] bottom-16px right-20px ml-8px`}
                        >
                            <div className="text-white text-xs font-medium font-['Inter']">
                                {page === 2 ? "创建" : "下一步"}
                            </div>
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    );
}

export default CirclePage;