"use client";

import Image from "next/image";
import React from "react";
import ReactEcharts from "echarts-for-react";

export default function RecentIncome() {
    const option = {
        xAxis: {
            type: "category",
            data: ["10.27", "10.28", "10.29", "10.30", "10.31", "11.01", "11.02"],
        }, 
        yAxis: {
            type: "value",
            splitLine: {
                //网格线
                lineStyle: {
                    type: "dashed",
                },
                show: true,
            },
            max: 25000,
            interval: 10000,
            axisLabel: {
                margin: 1,
                formatter: function (value: any) {
                    if (value >= 1000) {
                        value = value / 1000 + "k";
                    }
                    return value;
                },
            },
        },
        series: [
            {
                data: [
                    {
                        value: 5000,
                        itemStyle: {
                            color: "#FFDED6",
                        },
                    },
                    {
                        value: 19000,
                        itemStyle: {
                            color: "#FFDED6",
                        },
                    },
                    {
                        value: 22000,
                        itemStyle: {
                            color: "#FF5C38",
                        },
                    },
                    {
                        value: 18000,
                        itemStyle: {
                            color: "#FFDED6",
                        },
                    },
                    {
                        value: 11000,
                        itemStyle: {
                            color: "#FFDED6",
                        },
                    },
                    {
                        value: 18000,
                        itemStyle: {
                            color: "#FFDED6",
                        },
                    },
                    {
                        value: 13000,
                        itemStyle: {
                            color: "#FFDED6",
                        },
                    },
                ],
                type: "bar",
                barWidth: 20
            },
        ],
    };
    return (
        <div className="w-505px h-210px border-1 border-#d8d8d8 rounded-3px flex flex-col p-10px relative text-#292929">
            <div className={"flex justify-between items-center"}>
                <div className="flex flex-row">
                    {/* 图标 */}
                    <div className="w-31px h-31px bg-[#FFEFD7] flex justify-center items-center rounded-full mt-1">
                        <Image
                            width={18.027}
                            height={19.19}
                            alt="#"
                            src="/images/dashboard/home/Pile of yellow coins.png"
                        />
                    </div>
                    {/* 信息与日期 */}
                    <div className="flex flex-col ml-6px">
                        <div className="h-18px text-sm font-extralight text-[#292929]">
                            近五日收入
                        </div>
                        <div className="h-18px text-xs font-normal	">
                            2023.06.08-2023.06.10
                        </div>
                    </div>
                </div>
                <div className={"text-14px fw-200"}>
                    单位：元
                </div>
            </div>

            {/* 柱状图数据分析 */}
            <div className="w-full flex relative bottom-40px">
                <ReactEcharts
                    option={option}
                    notMerge={true}
                    lazyUpdate={true}
                    theme={"theme_name"}
                    style={{width: "500px",height: "250px"}}
                />
            </div>
        </div>
    );
}
