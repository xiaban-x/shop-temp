import Image from "next/image";
import { useRef, useState } from "react";
import { publishCircle } from "@/app/api/circle/circle";
import circleStore from "@/stores/CircleStore";
import { useGetUserDetail } from "@/app/api/user/user";
import { CreateCircleFirst } from "@/components/community/createCircle/CreateCircleFirst";
import { CreateCircleSecond } from "@/components/community/createCircle/CreateCircleSecond";
import { set } from "mobx";
import ChangeImage from "@/components/common/ChangeImage";
import { useNavigation } from "../../../../utils/Router";

export const PersonalCircleHeaderCard = ({ showToastFunc }: any) => {
    const confirmPublish = useRef<HTMLDialogElement>(null);
    //获取用户信息
    const { userDetailData, userDetailError, isUserDetailLoading } =
        useGetUserDetail(localStorage.getItem("userId")!);
    const handleConfirmPublic = () => {
        const modal = confirmPublish.current;
        modal?.showModal();
    };
    const handlePublish = () => {
        const modal = confirmPublish.current;
        modal?.close();
        setIsPublish(true);
        publishCircle(circleStore.circleNoPublish!.id!).then((r) =>
            console.log(r)
        );
        setTimeout(() => {
            showToastFunc("圈子已正式生效，用户可搜索和加入");
        }, 300);
    };
    // 当前步骤，一共三步
    const [currentIndex, setCurrentIndex] = useState(1);
    const [isPublish, setIsPublish] = useState(false);

    // 名称
    const [circleName, setCircleName] = useState(
        circleStore.circleNoPublish?.name
    );
    const [circleDescription, setCircleDescription] = useState(
        circleStore.circleNoPublish?.description
    );

    // 费用
    const [inputPrice, setInputPrice] = useState("");
    const [discount, setDiscount] = useState(0);
    const [actual, setActual] = useState("");
    const [inputMonthPrice, setInputMonthPrice] = useState("");
    const [discountMonth, setDiscountMonth] = useState(0);
    const [actualMonth, setActualMonth] = useState("");
    const [inputYearPrice, setInputYearPrice] = useState("");
    const [discountYear, setDiscountYear] = useState(0);
    const [actualYear, setActualYear] = useState("");
    const [inputQuarterPrice, setInputQuarterPrice] = useState("");
    const [discountQuarter, setDiscountQuarter] = useState(0);
    const [actualQuarter, setActualQuarter] = useState("");

    // 系统推荐头像、头像
    const [circleAvatar, setCircleAvatar] = useState<string>(
        "/images/community/circle/CirclePic.png"
    );
    const [selectAvatar, setSelectAvatar] = useState<string>(circleAvatar);
    const [introduceAvatar, setIntroduceAvatar] = useState<string[]>([
        "/images/community/circle/CirclePic.png",
        "/images/community/circle/CircleDetailBG.png",
        "/images/platform/model/Avatar.png",
    ]);

    // 系统推荐背景、背景
    const [introduceBgImg, setIntroduceBgImg] = useState<string[]>([
        "/images/community/circle/CircleDetailBG.png",
    ]);
    const [bgImg, setBgImg] = useState<string>(
        "/images/community/circle/CircleDetailBG.png"
    );
    const [selectBgImg, setSelectBgImg] = useState<string>(bgImg);

    const nameSettingRef = useRef<HTMLDialogElement>(null);
    const feeSettingRef = useRef<HTMLDialogElement>(null);
    const avatarSettingRef = useRef<HTMLDialogElement>(null);
    const avatarHandleRef = useRef<HTMLDialogElement>(null);
    const bgImageHandleRef = useRef<HTMLDialogElement>(null);
    const bgImgHandleRef = useRef<HTMLDialogElement>(null);

    const hanleUpdateCircleName = () => {
        circleStore.circleNoPublish!.name = circleName;
        circleStore.circleNoPublish!.description = circleDescription;
        const modal = nameSettingRef.current;
        modal?.close();
    };
    const hanleUpdateCircleFee = () => {
        feeSettingRef.current?.close();
    };

    const hanleUpdateCircleAvatar = () => {
        if (selectAvatar) {
            setCircleAvatar(selectAvatar);
        }
        avatarSettingRef.current?.close();
    };

    const handleAvatarChange = (event: any) => {
        const file = event.target.files[0];
        console.log(file);
        setHideAvatarSettingRef(true);
        avatarHandleRef.current?.showModal();
    };

    const [hideAvatarSettingRef, setHideAvatarSettingRef] = useState(false);
    const [hideBgImgSettingRef, setHideBgImgSettingRef] = useState(false);

    const [isRefreshingAvatar, setIsRefreshingAvatar] = useState(false);
    const [isRefreshingBgImg, setIsRefreshingBgImg] = useState(false);

    const handleRefreshAvatar = () => {
        // 开始刷新，并显示旋转效果
        setIsRefreshingAvatar(true);

        // 模拟刷新操作
        setTimeout(() => {
            // 完成刷新，停止旋转
            setIsRefreshingAvatar(false);
        }, 1000); // 设置适当的时间以确保动画完成
    };

    const handleRefreshBgImg = () => {
        // 开始刷新，并显示旋转效果
        setIsRefreshingBgImg(true);

        // 模拟刷新操作
        setTimeout(() => {
            // 完成刷新，停止旋转
            setIsRefreshingBgImg(false);
        }, 1000); // 设置适当的时间以确保动画完成
    };
    const hanleUploadAvatar = () => {
        avatarHandleRef.current?.close();
        setHideAvatarSettingRef(false);
    };
    const hanleUploadBgImg = () => {
        bgImgHandleRef.current?.close();
        setHideBgImgSettingRef(false);
    };

    const handleBgImgChange = (event: any) => {
        const file = event.target.files[0];
        console.log("dsadasd", file);
        setHideBgImgSettingRef(true);
        bgImgHandleRef.current?.showModal();
    };

    const hanleUpdateCircleBgImg = () => {
        if (selectBgImg) {
            setBgImg(selectBgImg);
        }
        bgImageHandleRef.current?.close();
    };

    const { router, pathname, handlePush } = useNavigation()
    const handleToMembers = () => {
        handlePush(0, 4, "/members");
    }
    return (
        <>
            <div className={"bg-base-100 h-240px relative"}>
                {/*背景*/}
                <Image
                    src={bgImg}
                    alt={"background"}
                    width={0}
                    height={0}
                    sizes={"100vw"}
                    className={"w-full h-140px absolute top-0"}
                />
                <details className="dropdown absolute top-10px right-25px">
                    <summary
                        className="text-white text-sm font-medium btn bg-transparent focus-visible:outline-none hover:bg-transparent border border-white
                    w-[90px] h-8 p-0 min-h-0 min-w-0 rounded-[3px]"
                    >
                        圈子设置
                    </summary>
                    <ul className="z-[1] bg-#fff w-90px pt-4px pb-7px">
                        <li>
                            <button
                                onClick={() => {
                                    nameSettingRef.current?.showModal();
                                }}
                                className="px-15px py-6px text-center shrink-0 bg-#ecedf1 text-[#757575] font-Inter text-3.5 font-not-italic font-500 lh-normal"
                            >
                                名称设置
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => {
                                    feeSettingRef.current?.showModal();
                                }}
                                className="mt-4px px-15px py-6px text-center shrink-0 bg-#ecedf1 text-[#757575] font-Inter text-3.5 font-not-italic font-500 lh-normal"
                            >
                                付费管理
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => {
                                    avatarSettingRef.current?.showModal();
                                }}
                                className="mt-4px px-15px py-6px text-center shrink-0 bg-#ecedf1 text-[#757575] font-Inter text-3.5 font-not-italic font-500 lh-normal"
                            >
                                头像修改
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => {
                                    bgImageHandleRef.current?.showModal();
                                }}
                                className="mt-4px px-15px py-6px text-center shrink-0 bg-#ecedf1 text-[#757575] font-Inter text-3.5 font-not-italic font-500 lh-normal"
                            >
                                封面修改
                            </button>
                        </li>
                        <li>
                            <button
                            onClick={handleToMembers}
                            className="mt-4px px-15px py-6px text-center shrink-0 bg-#ecedf1 text-[#757575] font-Inter text-3.5 font-not-italic font-500 lh-normal">
                                成员管理
                            </button>
                        </li>
                    </ul>
                </details>
                <div
                    className={
                        "flex flex-row items-end absolute bottom-0 left-20px z-10 h-160px"
                    }
                >
                    {/*圈子头像*/}
                    <Image
                        src={circleAvatar}
                        alt={"pic"}
                        width={300}
                        height={160}
                        className={"h-full mb-10px"}
                    />
                    {/*主要文字部分*/}
                    <div className="flex flex-col ml-20px mb-6px">
                        <span className={"text-2xl font-semibold"}>
                            {circleStore.circleNoPublish.name}
                        </span>

                        <div className="text-#9C9C9C w-351px mt-3px text-sm font-medium font-['Inter']">
                            {circleStore.circleNoPublish.description}
                        </div>
                        <div className="flex flex-row mt-10px">
                            <Image
                                // src={userDetailData?.avatarUrl ?? "/images/community/circle/avatar.png"}
                                //todo: 目前后端接口传回的avatarURL有问题
                                src={"/images/platform/model/Avatar.png"}
                                alt={"avatar"}
                                width={24}
                                height={24}
                            />
                            <span className={"ml-9px mr-15px"}>
                                {userDetailData?.nickname}
                            </span>
                            <div className="text-xs font-normal line-height-24px text-#999999 mt-2px">
                                创建
                            </div>
                            <div className="ml-20px">
                                <span className="text-neutral-600 text-xs font-medium font-['Inter']">
                                    0
                                </span>
                                <span className="text-neutral-400 text-sm font-medium font-['Inter']">
                                    {" "}
                                </span>
                                <span className="text-neutral-400 text-xs font-normal font-['Inter'] text-#999999">
                                    加入{" "}
                                </span>
                                <span className="text-neutral-700 text-xs font-medium font-['Inter']">
                                    {userDetailData?.followingCount ?? 0}
                                </span>
                                <span className="text-neutral-700 text-sm font-medium font-['Inter']">
                                    {" "}
                                </span>
                                <span className="text-neutral-400 text-xs font-normal font-['Inter'] text-#999999">
                                    粉丝
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-row items-end h-full flex-1 justify-end mr-25px">
                    <div className="flex flex-row w-max mb-21px ml-100px">
                        {!isPublish && (
                            <span className="text-stone-700 text-sm font-medium font-['Inter'] w-80px">
                                付费模式：
                            </span>
                        )}
                        <span className="text-stone-700 text-xs font-medium font-['Inter'] w-32px">
                            订阅
                        </span>

                        <span className="w-max text-neutral-400 text-sm font-medium text-#929292">
                            <span className="w-3 h-3 text-#507999">￥</span>
                            10/月
                        </span>
                        {!isPublish && (
                            <div className="i-my-icons-setting w-13.65px h-12.90px mt-3px ml-5px"></div>
                        )}
                    </div>

                    {!isPublish && (
                        <div className="flex flex-col ml-30px justify-center items-center mb-21px">
                            <div className="text-neutral-400 text-[10px] font-medium text-#9C9C9C ">
                                发布后，圈子正式生效
                            </div>
                            <button
                                onClick={handleConfirmPublic}
                                className="btn hover:bg-red-600 p-0 w-[150px] min-h-0 max-h-8 bg-primary rounded-[3px] flex items-center justify-center"
                            >
                                <div className="text-white text-sm font-semibold font-['Inter']">
                                    发布
                                </div>
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <dialog ref={confirmPublish} className="modal">
                <div className="flex w-[340px] flex-col bg-white p-8px">
                    <div className="flex w-full justify-end">
                        <form method="dialog">
                            <button className="btn btn-sm btn-circle btn-ghost right-2 top-2">
                                ✕
                            </button>
                        </form>
                    </div>
                    <div className="w-full text-center text-center text-zinc-800 text-sm font-medium font-['Inter'] mt-12.2px relative">
                        确认当前圈子名称为：3D设计联盟
                        {currentIndex === 3 && (
                            <div className="text-orange-600 text-[10px] font-medium font-['Inter'] w-full text-center absolute">
                                发布后付费模式将无法修改，仅可调整价格
                            </div>
                        )}
                    </div>

                    <div className="w-full flex justify-center mt-43px relative">
                        <div className="w-40 h-[0px] border border-#8F8F8F relative">
                            {/* 第一步的点和线条 */}
                            <div
                                className={`absolute top-[-2.3px] left--2.5px w-[5px] h-[5px] rounded-full ${
                                    currentIndex >= 1
                                        ? "bg-black"
                                        : "bg-#8F8F8F"
                                }`}
                            >
                                <div className=" flex flex-row w-40px transform translate-x--10px translate-y-6px mt-6px">
                                    <div className="text-zinc-950 text-[10px] w-20px h-12px font-medium font-['Inter']">
                                        名称
                                    </div>
                                    {currentIndex >= 2 && (
                                        <div className="i-my-icons-selected ml-3px w-9px"></div>
                                    )}
                                </div>
                            </div>

                            {/* 第二步的点和线条 */}
                            <div
                                className={`absolute top-[-2.3px] left-1/2 transform -translate-x-1/2 w-[5px] h-[5px] rounded-full ${
                                    currentIndex >= 2
                                        ? "bg-black"
                                        : "bg-#8F8F8F"
                                }`}
                            >
                                <div className=" flex flex-row w-60px transform translate-x--17px translate-y-6px mt-6px">
                                    <div className="text-zinc-950 text-[10px] w-48px h-12px font-medium font-['Inter']">
                                        头像/背景
                                    </div>
                                    {currentIndex >= 3 && (
                                        <div className="i-my-icons-selected ml-3px w-9px"></div>
                                    )}
                                </div>
                            </div>

                            {/* 第三步的点 */}
                            <div
                                className={`absolute top-[-2.3px] right--2.5px w-[5px] h-[5px] rounded-full ${
                                    currentIndex >= 3
                                        ? "bg-black"
                                        : "bg-#8F8F8F"
                                }`}
                            >
                                <div className=" flex flex-row w-40px transform translate-x--13px translate-y-6px mt-6px">
                                    <div className="text-zinc-950 text-[10px] w-40px h-12px font-medium font-['Inter']">
                                        付费模式
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-row w-full justify-between px-50px mt-40px">
                        <button className="w-[95px] h-6 rounded-[18px] border border-orange-600 btn min-h-6 min-w-95px bg-white">
                            <div className="text-red-500 text-xs font-medium font-['Inter']">
                                去修改
                            </div>
                        </button>
                        {currentIndex < 3 ? (
                            <button
                                onClick={() =>
                                    setCurrentIndex(currentIndex + 1)
                                }
                                className="w-[95px] h-6 bg-orange-600 rounded-[18px] border border-orange-600  btn min-h-6 min-w-95px bg-primary"
                            >
                                <div className="text-white text-xs font-medium font-['Inter']">
                                    下一步
                                </div>
                            </button>
                        ) : (
                            <button
                                onClick={handlePublish}
                                className="w-[95px] h-6 bg-orange-600 rounded-[18px] border border-orange-600  btn min-h-6 min-w-95px bg-primary"
                            >
                                <div className="text-white text-xs font-medium font-['Inter']">
                                    发布
                                </div>
                            </button>
                        )}
                    </div>
                </div>
            </dialog>
            <dialog ref={nameSettingRef} className="modal">
                <div className="py-16px px-20px w-520px h-420px bg-[#FFF] flex flex-col relative">
                    <div className="flex flex-col">
                        <div className="flex flex-row h-19px justify-center items-center">
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                                名称设置
                            </div>
                            <div className="i-my-icons-question w-12px h-12px ml-4px"></div>
                            <div className=" flex flex-1 justify-end">
                                <form method="dialog">
                                    <button
                                        onClick={() => {
                                            nameSettingRef.current?.close();
                                        }}
                                        className="btn btn-sm btn-circle bg-[#FFF]"
                                    >
                                        <span className="w-14px h-14px">✕</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-1px">
                            设置名称和简介，审核后通过
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute top-56px left-0" />
                    <div className="mt-20px">
                        <CreateCircleFirst
                            circleName={circleName || ""}
                            circleIntroduce={circleDescription || ""}
                            activeTags={circleStore.addCircleReqData.tags || []}
                            setCircleName={setCircleName}
                            setCircleIntroduce={setCircleDescription}
                        />
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute bottom-48px left-0" />
                    <div className="flex flex-row justify-end absolute bottom-16px right-20px">
                        <button
                            onClick={hanleUpdateCircleName}
                            className="bg-primary text-white btn p-0 min-w-0 min-h-0 w-23.75 h-6 shrink-0 text-[#FFF] text-3 font-not-italic font-500 lh-normal rounded-18px"
                        >
                            保存
                        </button>
                    </div>
                </div>
            </dialog>
            <dialog ref={feeSettingRef} className="modal">
                <div className="py-16px px-20px w-520px h-420px bg-[#FFF] flex flex-col relative">
                    <div className="flex flex-col">
                        <div className="flex flex-row h-19px justify-center items-center">
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                                名称设置
                            </div>
                            <div className="i-my-icons-question w-12px h-12px ml-4px"></div>
                            <div className=" flex flex-1 justify-end">
                                <form method="dialog">
                                    <button
                                        onClick={() => {
                                            feeSettingRef.current?.close();
                                        }}
                                        className="btn btn-sm btn-circle bg-[#FFF]"
                                    >
                                        <span className="w-14px h-14px">✕</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-1px">
                            设置名称和简介，审核后通过
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute top-56px left-0" />
                    <div className="mt-20px">
                        <CreateCircleSecond
                            paidModel={1}
                            inputPrice={inputPrice}
                            setInputPrice={setInputPrice}
                            discount={discount}
                            setDiscount={setDiscount}
                            actual={actual}
                            setActual={setActual}
                            inputMonthPrice={inputMonthPrice}
                            setInputMonthPrice={setInputMonthPrice}
                            discountMonth={discountMonth}
                            setDiscountMonth={setDiscountMonth}
                            actualMonth={actualMonth}
                            setActualMonth={setActualMonth}
                            inputQuarterPrice={inputQuarterPrice}
                            setInputQuarterPrice={setInputQuarterPrice}
                            discountQuarter={discountQuarter}
                            setDiscountQuarter={setDiscountQuarter}
                            actualQuarter={actualQuarter}
                            setActualQuarter={setActualQuarter}
                            inputYearPrice={inputYearPrice}
                            setInputYearPrice={setInputYearPrice}
                            discountYear={discountYear}
                            setDiscountYear={setDiscountYear}
                            actualYear={actualYear}
                            setActualYear={setActualYear}
                        />
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute bottom-48px left-0" />
                    <div className="flex flex-row justify-end absolute bottom-16px right-20px">
                        <button
                            onClick={hanleUpdateCircleFee}
                            className="bg-primary text-white btn p-0 min-w-0 min-h-0 w-23.75 h-6 shrink-0 text-[#FFF] text-3 font-not-italic font-500 lh-normal rounded-18px"
                        >
                            保存
                        </button>
                    </div>
                </div>
            </dialog>
            <dialog
                ref={avatarSettingRef}
                className={`modal ${hideAvatarSettingRef ? "hidden" : ""}`}
            >
                <div className="py-16px px-20px w-520px h-420px bg-[#FFF] flex flex-col relative">
                    <div className="flex flex-col">
                        <div className="flex flex-row h-19px justify-center items-center">
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                                头像修改
                            </div>
                            <div className="i-my-icons-question w-12px h-12px ml-4px"></div>
                            <div className=" flex flex-1 justify-end">
                                <form method="dialog">
                                    <button
                                        onClick={() => {
                                            avatarSettingRef.current?.close();
                                        }}
                                        className="btn btn-sm btn-circle bg-[#FFF]"
                                    >
                                        <span className="w-14px h-14px">✕</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-1px">
                            设置圈子的头像，审核后通过
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute top-56px left-0" />
                    <div className="mt-20px flex flex-col">
                        <div className="flex items-center justify-center py-20px bg-#f3f3f3">
                            <Image
                                src={selectAvatar}
                                width={300}
                                height={160}
                                className="rounded-3px max-w-300px max-h-160px min-h-160px min-w-300px"
                                alt="avatar"
                            />
                        </div>
                        <div className="flex w-full mt-12px items-center">
                            <div className="flex flex-col">
                                <div className="text-[#292929] font-Inter text-3 font-not-italic font-500 lh-normal">
                                    自定义
                                </div>
                                <label
                                    htmlFor="avatar"
                                    className="flex flex-col bg-#eeeeee border-1 border-#d9d9d9 rounded-1px items-center justify-center cursor-pointer w-60px h-60px mt-5px"
                                >
                                    <input
                                        type="file"
                                        id="avatar"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleAvatarChange}
                                    />
                                    <div className="w-28px h-28px i-my-icons-upload_cloud_black" />
                                    <div className="text-[#272636] font-Inter text-3 font-not-italic font-500 lh-normal">
                                        上传
                                    </div>
                                </label>
                            </div>
                            <div className="w-0.25 h-15 bg-[#D6DDE4] ml-20px"></div>
                            <div className="flex flex-col ml-20px flex-1">
                                <div className="flex justify-between">
                                    <div className="text-[#292929] text-3 font-not-italic font-500 lh-normal">
                                        系统推荐
                                    </div>
                                    <button
                                        onClick={handleRefreshAvatar}
                                        className="flex items-center"
                                    >
                                        <div
                                            className={`i-my-icons-refresh_orange w-12px h-12px transform transition duration-300 ${
                                                isRefreshingAvatar
                                                    ? "animate-spin"
                                                    : ""
                                            }`}
                                        ></div>
                                        <div className="text-primary text-3 font-not-italic font-600 lh-normal ml-9px">
                                            换一换
                                        </div>
                                    </button>
                                </div>
                                <div className="flex flex-wrap items-center space-x-20px">
                                    {introduceAvatar.map((item, index) => (
                                        <button
                                            onClick={() => {
                                                setSelectAvatar(item);
                                            }}
                                            key={index}
                                            className="flex justify-center items-center"
                                        >
                                            <Image
                                                src={item}
                                                width={60}
                                                height={60}
                                                className="rounded-3px"
                                                alt="avatar"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute bottom-42px left-0" />
                    <div className="flex flex-row justify-end absolute bottom-12px right-20px">
                        <button
                            onClick={hanleUpdateCircleAvatar}
                            className="bg-primary text-white btn p-0 min-w-0 min-h-0 w-23.75 h-6 shrink-0 text-[#FFF] text-3 font-not-italic font-500 lh-normal rounded-18px"
                        >
                            保存
                        </button>
                    </div>
                </div>
            </dialog>
            <dialog ref={avatarHandleRef} className="modal">
                <div className="py-16px px-20px w-520px pb-64px bg-[#FFF] flex flex-col relative">
                    <div className="flex flex-col">
                        <div className="flex flex-row h-19px justify-center items-center">
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                                自定义头像
                            </div>
                            <div className="i-my-icons-question w-12px h-12px ml-4px"></div>
                            <div className=" flex flex-1 justify-end">
                                <form method="dialog">
                                    <button
                                        onClick={() => {
                                            avatarHandleRef.current?.close();
                                        }}
                                        className="btn btn-sm btn-circle bg-[#FFF]"
                                    >
                                        <span className="w-14px h-14px">✕</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-1px">
                            编辑圈子头像，审核通过后显示
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute top-56px left-0" />
                    <div className="mt-20px">
                        {ChangeImage(selectAvatar, setSelectAvatar)}
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute bottom-48px left-0" />
                    <div className="flex flex-row justify-end absolute bottom-16px right-20px">
                        <button
                            onClick={hanleUploadAvatar}
                            className="bg-primary text-white btn p-0 min-w-0 min-h-0 w-23.75 h-6 shrink-0 text-[#FFF] text-3 font-not-italic font-500 lh-normal rounded-18px"
                        >
                            保存
                        </button>
                    </div>
                </div>
            </dialog>
            <dialog
                ref={bgImageHandleRef}
                className={`modal ${hideBgImgSettingRef ? "hidden" : ""}`}
            >
                <div className="py-16px px-20px w-520px h-420px bg-[#FFF] flex flex-col relative">
                    <div className="flex flex-col">
                        <div className="flex flex-row h-19px justify-center items-center">
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                                封面修改
                            </div>
                            <div className="i-my-icons-question w-12px h-12px ml-4px"></div>
                            <div className=" flex flex-1 justify-end">
                                <form method="dialog">
                                    <button
                                        onClick={() => {
                                            bgImageHandleRef.current?.close();
                                        }}
                                        className="btn btn-sm btn-circle bg-[#FFF]"
                                    >
                                        <span className="w-14px h-14px">✕</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-1px">
                            设置圈子的封面，审核后通过
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute top-56px left-0" />
                    <div className="mt-20px flex flex-col">
                        <div className="flex items-center justify-center w-480px h-145px py-20px bg-#f3f3f3">
                            <Image
                                src={selectBgImg}
                                width={480}
                                height={57.52}
                                className="max-w-480px max-h-57.52px min-h-57.52px min-w-480px"
                                alt="bgImg"
                            />
                        </div>
                        <div className="flex w-full mt-12px items-center">
                            <div className="flex flex-col">
                                <div className="text-[#292929] font-Inter text-3 font-not-italic font-500 lh-normal">
                                    自定义
                                </div>
                                <label
                                    htmlFor="bgImg"
                                    className="flex flex-col bg-#eeeeee border-1 border-#d9d9d9 rounded-1px items-center justify-center cursor-pointer w-60px h-60px mt-5px"
                                >
                                    <input
                                        type="file"
                                        id="bgImg"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleBgImgChange}
                                    />
                                    <div className="w-28px h-28px i-my-icons-upload_cloud_black" />
                                    <div className="text-[#272636] font-Inter text-3 font-not-italic font-500 lh-normal">
                                        上传
                                    </div>
                                </label>
                            </div>
                            <div className="w-0.25 h-15 bg-[#D6DDE4] ml-20px"></div>
                            <div className="flex flex-col ml-20px flex-1">
                                <div className="flex justify-between">
                                    <div className="text-[#292929] text-3 font-not-italic font-500 lh-normal">
                                        系统推荐
                                    </div>
                                    <button
                                        onClick={handleRefreshBgImg}
                                        className="flex items-center"
                                    >
                                        <div
                                            className={`i-my-icons-refresh_orange w-12px h-12px transform transition duration-300 ${
                                                isRefreshingBgImg
                                                    ? "animate-spin"
                                                    : ""
                                            }`}
                                        ></div>
                                        <div className="text-primary text-3 font-not-italic font-600 lh-normal ml-9px">
                                            换一换
                                        </div>
                                    </button>
                                </div>
                                <div className="flex flex-wrap items-center space-x-20px">
                                    {introduceBgImg.map((item, index) => (
                                        <button
                                            onClick={() => {
                                                setBgImg(item);
                                            }}
                                            key={index}
                                            className="flex justify-center items-center"
                                        >
                                            <Image
                                                src={item}
                                                width={60}
                                                height={60}
                                                className="rounded-3px"
                                                alt="avatar"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute bottom-48px left-0" />
                    <div className="flex flex-row justify-end absolute bottom-16px right-20px">
                        <button
                            onClick={hanleUpdateCircleBgImg}
                            className="bg-primary text-white btn p-0 min-w-0 min-h-0 w-23.75 h-6 shrink-0 text-[#FFF] text-3 font-not-italic font-500 lh-normal rounded-18px"
                        >
                            保存
                        </button>
                    </div>
                </div>
            </dialog>
            <dialog ref={bgImgHandleRef} className="modal">
                <div className="py-16px px-20px w-520px pb-64px bg-[#FFF] flex flex-col relative">
                    <div className="flex flex-col">
                        <div className="flex flex-row h-19px justify-center items-center">
                            <div className="text-zinc-800 text-base font-semibold font-['Inter'] leading-6">
                                自定义封面
                            </div>
                            <div className="i-my-icons-question w-12px h-12px ml-4px"></div>
                            <div className=" flex flex-1 justify-end">
                                <form method="dialog">
                                    <button
                                        onClick={() => {
                                            bgImgHandleRef.current?.close();
                                        }}
                                        className="btn btn-sm btn-circle bg-[#FFF]"
                                    >
                                        <span className="w-14px h-14px">✕</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-1px">
                            编辑圈子封面，审核通过后显示
                        </div>
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute top-56px left-0" />
                    <div className="mt-20px">
                        {ChangeImage(selectBgImg, setSelectBgImg)}
                    </div>
                    <div className="bg-[#D6DDE4] w-full h-1px absolute bottom-48px left-0" />
                    <div className="flex flex-row justify-end absolute bottom-16px right-20px">
                        <button
                            onClick={hanleUploadBgImg}
                            className="bg-primary text-white btn p-0 min-w-0 min-h-0 w-23.75 h-6 shrink-0 text-[#FFF] text-3 font-not-italic font-500 lh-normal rounded-18px"
                        >
                            保存
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    );
};
