"use client";

import Image from "next/image";
import React from "react";
import ReactEcharts from "echarts-for-react";

export default function NumberOfFans() {
    const option = {
        xAxis: {
            type: "category",
            data: ["10.27", "10.28", "10.29", "10.30", "10.31", "11.01", "11.02"],
            axisPointer:{
                lineStyle: {
                    color: "#60a5f6"
                }
            }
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
                data: [0,15000,13000,20000,11000,10000,0],
                type: 'line'
            },
        ],
    };
    return (
        <div className="w-505px h-210px border-1 border-#d8d8d8 rounded-3px flex flex-col p-10px relative text-#292929">
            <div className={"flex justify-between items-center"}>
                <div className="flex flex-row">
                    {/* 图标 */}
                    <div className="w-31px h-31px bg-#bedcff flex justify-center items-center rounded-full mt-1">
                        <Image
                            width={22}
                            height={22}
                            alt="#"
                            src="/images/community/personal-homepage/FansIcon.png"
                        />
                    </div>
                    {/* 信息与日期 */}
                    <div className="flex flex-col ml-6px">
                        <div className="h-18px text-sm font-extralight text-[#292929]">
                            进七日粉丝量
                        </div>
                        <div className="h-18px text-xs font-normal	">
                            2023.06.08-2023.06.10
                        </div>
                    </div>
                </div>
                <div className={"text-14px fw-200"}>
                    单位：个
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
