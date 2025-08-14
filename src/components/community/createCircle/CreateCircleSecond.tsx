import clsx from "clsx";
import { set } from "mobx";
import Image from "next/image";
import { useEffect, useState } from "react";

export interface CreateCircleSecondPageInfo {
    paidModel: number;
    inputPrice: string;
    discount: number;
    actual: string;
    inputMonthPrice: string;
    discountMonth: number;
    actualMonth: string;
    inputYearPrice: string;
    discountYear: number;
    actualYear: string;
    inputQuarterPrice: string;
    discountQuarter: number;
    actualQuarter: string;
    setInputPrice?: (inputPrice: string) => void;
    setDiscount?: (discount: number) => void;
    setInputMonthPrice?: (inputMonthPrice: string) => void;
    setInputQuarterPrice?: (inputQuarterPrice: string) => void;
    setInputYearPrice?: (inputYearPrice: string) => void;
    setDiscountMonth?: (discountMonth: number) => void;
    setDiscountQuarter?: (discountQuarter: number) => void;
    setDiscountYear?: (discountYear: number) => void;
    setIsNext?: (flag: boolean) => void;
    setActual?: (actual: string) => void;
    setActualMonth?: (actualMonth: string) => void;
    setActualQuarter?: (actualQuarter: string) => void;
    setActualYear?: (actualYear: string) => void;
}

export const CreateCircleSecond = (props: CreateCircleSecondPageInfo) => {
    const [selectedIndex, setSelectedIndex] = useState(1);

    const {
        inputPrice,
        setInputPrice,
        discount,
        setDiscount,
        actual,
        setActual,
        inputMonthPrice,
        setInputMonthPrice,
        discountMonth,
        setDiscountMonth,
        actualMonth,
        setActualMonth,
        inputQuarterPrice,
        setInputQuarterPrice,
        discountQuarter,
        setDiscountQuarter,
        actualQuarter,
        setActualQuarter,
        inputYearPrice,
        setInputYearPrice,
        discountYear,
        setDiscountYear,
        actualYear,
        setActualYear,
        setIsNext,
    } = props;

    const card = (name: string, url: string, index: number) => (
        <div
            className={clsx(
                "w-40 h-[120px] rounded-sm shadow-inner cursor-pointer bg-[#F6F7F9] flex flex-col justify-center items-center",
                {
                    "border-2 border-orange-600": index === selectedIndex,
                }
            )}
            onClick={() => {
                setSelectedIndex(index);
            }}
        >
            <Image
                src={url}
                alt={"permanent"}
                width={78}
                height={77.16}
                className="mt-4px"
            />
            <div className="text-zinc-800 text-sm font-medium font-['Inter'] mt-6.84px">
                {name}
            </div>
        </div>
    );

    const handleInputPrice = (e: any) => {
        let value = e.target.value;
        if (value <= 3999 && value >= 0) {
            if (setInputPrice) {
                setInputPrice(value);
            }
        } else if (value > 3999) {
            return;
        } else {
            if (setInputPrice) {
                setInputPrice("");
            }
        }
    };

    const handleDiscount = (e: any) => {
        let value = e.target.value;
        if (setDiscount) {
            setDiscount(value);
        }
    };

    useEffect(() => {
        if (setActual) {
            // 赋值实际价格，无论如何有两位小数，不足两位小数补0
            if (inputPrice.startsWith("0")) {
                setActual("免费");
                return;
            } else if (inputPrice === "") {
                setActual("--");
                return;
            }
            let newValue = parseInt(inputPrice);
            let actualPrice = (newValue * discount).toFixed(2);
            setActual(actualPrice);
        }
    }, [inputPrice, discount, setActual]);

    const handleInputMonthPrice = (e: any) => {
        let value = parseInt(e.target.value);
        if (value <= 500 && value >= 0) {
            if (setInputMonthPrice) {
                setInputMonthPrice(value.toString());
            }
        } else if (value > 500) {
            return;
        } else {
            if (setInputMonthPrice) {
                setInputMonthPrice("");
            }
        }
    };

    const handleInputQuarterPrice = (e: any) => {
        let value = parseInt(e.target.value);
        if (value <= 1000 && value >= 0) {
            if (setInputQuarterPrice) {
                setInputQuarterPrice(value.toString());
            }
        } else if (value > 1000) {
            return;
        } else {
            if (setInputQuarterPrice) {
                setInputQuarterPrice("");
            }
        }
    };

    const handleInputYearPrice = (e: any) => {
        let value = parseInt(e.target.value);
        if (value <= 4000 && value >= 0) {
            if (setInputYearPrice) {
                setInputYearPrice(value.toString());
            }
        } else if (value > 4000) {
            return;
        } else {
            if (setInputYearPrice) {
                setInputYearPrice("");
            }
        }
    };

    const handleDiscountMonth = (e: any) => {
        if (setDiscountMonth) {
            let value = e.target.value;
            setDiscountMonth(value);
        }
    };

    const handleDiscountQuarter = (e: any) => {
        if (setDiscountQuarter) {
            let value = e.target.value;
            setDiscountQuarter(value);
        }
    };

    const handleDiscountYear = (e: any) => {
        if (setDiscountYear) {
            let value = e.target.value;
            setDiscountYear(value);
        }
    };

    useEffect(() => {
        if (setActualMonth) {
            // 赋值实际价格，无论如何有两位小数，不足两位小数补0
            if (inputMonthPrice.startsWith("0")) {
                setActualMonth("免费");
                return;
            } else if (inputMonthPrice === "") {
                setActualMonth("--");
                return;
            }
            let newValue = parseInt(inputMonthPrice);
            let actualPrice = (newValue * discountMonth).toFixed(2);
            setActualMonth(actualPrice);
        }
    }, [inputMonthPrice, discountMonth, setActualMonth]);

    useEffect(() => {
        if (setActualQuarter) {
            // 赋值实际价格，无论如何有两位小数，不足两位小数补0
            if (inputQuarterPrice.startsWith("0")) {
                setActualQuarter("免费");
                return;
            } else if (inputQuarterPrice === "") {
                setActualQuarter("--");
                return;
            }
            let newValue = parseInt(inputQuarterPrice);
            let actualPrice = (newValue * discountQuarter).toFixed(2);
            setActualQuarter(actualPrice);
        }
    }, [inputQuarterPrice, discountQuarter, setActualQuarter]);

    useEffect(() => {
        if (setActualYear) {
            // 赋值实际价格，无论如何有两位小数，不足两位小数补0
            if (inputYearPrice.startsWith("0")) {
                setActualYear("免费");
                return;
            } else if (inputYearPrice === "") {
                setActualYear("--");
                return;
            }
            let newValue = parseInt(inputYearPrice);
            let actualPrice = (newValue * discountYear).toFixed(2);
            setActualYear(actualPrice);
        }
    }, [inputYearPrice, discountYear, setActualYear]);

    // 如果每个值都有意义则调用方法
    useEffect(() => {
        if (setIsNext) {
            if (
                (actualMonth &&
                    actualQuarter &&
                    actualYear &&
                    inputMonthPrice &&
                    inputQuarterPrice &&
                    inputYearPrice) ||
                (actual && inputPrice)
            ) {
                setIsNext(true);
            }
        }
    }, [
        actual,
        inputPrice,
        actualMonth,
        actualQuarter,
        actualYear,
        inputMonthPrice,
        inputQuarterPrice,
        inputYearPrice,
        setIsNext,
    ]);

    return (
        <>
            <div className="flex flex-col w-full">
                <div className="flex flex-row">
                    <div className="text-zinc-800 text-sm font-medium font-['Inter']">
                        付费模式
                    </div>
                    <div className="flex-1 flex items-end justify-end">
                        <button className="btn px-6px min-h-0 h-19px bg-white rounded-[9.50px] border border-red-500 flex flex-row justify-center items-center">
                            <div className="i-my-icons-robot w-12px h-12px" />
                            <div className="text-red-500 text-[10px] font-light line-height-12px">
                                定价帮助
                            </div>
                        </button>
                    </div>
                </div>
                <div className="text-neutral-400 text-xs font-light font-['Inter']">
                    选择一种圈子付费模式，圈子正式发布后不可修改
                </div>
                <div className="flex flex-row mt-10px">
                    {card("永久", "/images/community/circle/Permanent.png", 1)}
                    <div className="w-17px"></div>
                    {card(
                        "订阅",
                        "/images/community/circle/Subscription.png",
                        2
                    )}
                </div>
                <div className="text-zinc-800 text-sm font-medium font-['Inter'] mt-10px">
                    加圈费用
                </div>
                <div className="text-neutral-400 text-xs font-light font-['Inter'] mt-4px">
                    设置成员一次性加圈费用，成员付费后，将永久享用圈子内的特权。金额可随后再改。
                </div>
                {selectedIndex === 1 ? (
                    <>
                        <div className="flex flex-row w-full mt-10px">
                            <div className="w-[151px] h-8 bg-neutral-100 rounded-sm shadow-inner border border-zinc-300 bg-#D8D8D8 flex items-center">
                                <div className="flex flex-row justify-between items-center px-2.5px">
                                    <div className="text-black text-sm font-medium font-['Inter'] text-[#507999]">
                                        ￥
                                    </div>
                                    <input
                                        value={inputPrice}
                                        onChange={(e) => handleInputPrice(e)}
                                        type="text"
                                        placeholder={"输入0-3999"}
                                        className="ml-7px w-80px outline-none bg-#D8D8D8 text-neutral-400 text-sm font-medium font-['Inter']"
                                    />
                                </div>
                            </div>
                            <div className="text-black text-sm font-medium font-['Inter'] ml-14px line-height-32px">
                                折扣
                            </div>
                            <select
                                value={discount}
                                onChange={(e) => handleDiscount(e)}
                                className="w-[59px] h-8 rounded-sm shadow-inner border ml-11px text-orange-600 text-xs font-medium font-['Inter'] 
                  text-center focus-visible:outline-transparent"
                            >
                                <option value="1.0">X1.0</option>
                                <option value="0.8">X0.8</option>
                                <option value="0.5">X0.5</option>
                            </select>

                            <div className="flex flex-1 line-height-32px ml-67px">
                                <div className="text-black text-sm font-medium font-['Inter'] line-height-32px">
                                    实际
                                </div>
                                <div className="ml-8px text-[#507999]">￥</div>
                                <div className=" text-[#507999]">
                                    {actual === "0.00" ? "--" : actual}
                                </div>
                            </div>
                        </div>
                        <div className="text-[#BF2525] text-xs font-light font-['Inter'] mt-14px w-48px h-15px">
                            设置金额
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col h-85px overflow-y-auto relative">
                        {/* 按月 */}
                        <div className="flex flex-row w-full mt-10px">
                            <div className="w-[151px] h-8 bg-neutral-100 rounded-sm shadow-inner border border-zinc-300 bg-#D8D8D8 flex items-center">
                                <div className="flex flex-row justify-between items-center px-2.5px">
                                    <div className="text-neutral-900 text-sm font-medium font-['Inter'] ml-5px">
                                        按月
                                    </div>
                                    <div className="text-black text-sm font-medium font-['Inter'] text-[#507999]">
                                        ￥
                                    </div>
                                    <input
                                        value={inputMonthPrice}
                                        onChange={(e) =>
                                            handleInputMonthPrice(e)
                                        }
                                        type="text"
                                        placeholder={"输入0-500"}
                                        className="ml-7px w-80px outline-none bg-#D8D8D8 text-neutral-400 text-sm font-medium font-['Inter']"
                                    />
                                </div>
                            </div>
                            <div className="text-black text-sm font-medium font-['Inter'] ml-14px line-height-32px">
                                折扣
                            </div>
                            <select
                                value={discountMonth}
                                onChange={(e) => handleDiscountMonth(e)}
                                className="w-[59px] h-8 rounded-sm shadow-inner border ml-11px text-orange-600 text-xs font-medium font-['Inter'] 
                  text-center focus-visible:outline-transparent"
                            >
                                <option value="1.0">X1.0</option>
                                <option value="0.8">X0.8</option>
                                <option value="0.5">X0.5</option>
                            </select>

                            <div className="flex flex-1 line-height-32px ml-67px">
                                <div className="text-black text-sm font-medium font-['Inter'] line-height-32px">
                                    实际
                                </div>
                                <div className="ml-8px text-[#507999]">￥</div>
                                <div className=" text-[#507999]">
                                    {actualMonth === "0.00"
                                        ? "--"
                                        : actualMonth}
                                </div>
                            </div>
                        </div>
                        {/* 按季 */}
                        <div className="flex flex-row w-full mt-10px">
                            <div className="w-[151px] h-8 bg-neutral-100 rounded-sm shadow-inner border border-zinc-300 bg-#D8D8D8 flex items-center">
                                <div className="flex flex-row justify-between items-center px-2.5px">
                                    <div className="text-neutral-900 text-sm font-medium font-['Inter'] ml-5px">
                                        按季
                                    </div>
                                    <div className="text-black text-sm font-medium font-['Inter'] text-[#507999]">
                                        ￥
                                    </div>
                                    <input
                                        value={inputQuarterPrice}
                                        onChange={(e) =>
                                            handleInputQuarterPrice(e)
                                        }
                                        type="text"
                                        placeholder={"输入0-1000"}
                                        className="ml-7px w-80px outline-none bg-#D8D8D8 text-neutral-400 text-sm font-medium font-['Inter']"
                                    />
                                </div>
                            </div>
                            <div className="text-black text-sm font-medium font-['Inter'] ml-14px line-height-32px">
                                折扣
                            </div>
                            <select
                                value={discountQuarter}
                                onChange={(e) => handleDiscountQuarter(e)}
                                className="w-[59px] h-8 rounded-sm shadow-inner border ml-11px text-orange-600 text-xs font-medium font-['Inter'] 
                  text-center focus-visible:outline-transparent"
                            >
                                <option value="1.0">X1.0</option>
                                <option value="0.8">X0.8</option>
                                <option value="0.5">X0.5</option>
                            </select>

                            <div className="flex flex-1 line-height-32px ml-67px">
                                <div className="text-black text-sm font-medium font-['Inter'] line-height-32px">
                                    实际
                                </div>
                                <div className="ml-8px text-[#507999]">￥</div>
                                <div className=" text-[#507999]">
                                    {actualQuarter === "0.00"
                                        ? "--"
                                        : actualQuarter}
                                </div>
                            </div>
                        </div>
                        {/* 按年 */}
                        <div className="flex flex-row w-full mt-10px">
                            <div className="w-[151px] h-8 bg-neutral-100 rounded-sm shadow-inner border border-zinc-300 bg-#D8D8D8 flex items-center">
                                <div className="flex flex-row justify-between items-center px-2.5px">
                                    <div className="text-neutral-900 text-sm font-medium font-['Inter'] ml-5px">
                                        按年
                                    </div>
                                    <div className="text-black text-sm font-medium font-['Inter'] text-[#507999]">
                                        ￥
                                    </div>
                                    <input
                                        value={inputYearPrice}
                                        onChange={(e) =>
                                            handleInputYearPrice(e)
                                        }
                                        type="text"
                                        placeholder={"输入0-4000"}
                                        className="ml-7px w-80px outline-none bg-#D8D8D8 text-neutral-400 text-sm font-medium font-['Inter']"
                                    />
                                </div>
                            </div>
                            <div className="text-black text-sm font-medium font-['Inter'] ml-14px line-height-32px">
                                折扣
                            </div>
                            <select
                                value={discountYear}
                                onChange={(e) => handleDiscountYear(e)}
                                className="w-[59px] h-8 rounded-sm shadow-inner border ml-11px text-orange-600 text-xs font-medium font-['Inter'] 
                  text-center focus-visible:outline-transparent"
                            >
                                <option value="1.0">X1.0</option>
                                <option value="0.8">X0.8</option>
                                <option value="0.5">X0.5</option>
                            </select>

                            <div className="flex flex-1 line-height-32px ml-67px">
                                <div className="text-black text-sm font-medium font-['Inter'] line-height-32px">
                                    实际
                                </div>
                                <div className="ml-8px text-[#507999]">￥</div>
                                <div className=" text-[#507999]">
                                    {actualYear === "0.00" ? "--" : actualYear}
                                </div>
                            </div>
                        </div>
                        <div className="text-[#BF2525] text-xs font-light sticky bottom-0 left-0 bg-white w-93px h-15px">
                            设置月/季/年金额
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};
