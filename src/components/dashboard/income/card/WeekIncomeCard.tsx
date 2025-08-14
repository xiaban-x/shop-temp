"use client";

import ReactEcharts from "echarts-for-react";
import * as echarts from "echarts";
import React from "react";

export const WeekIncomeCard = () => {
  let data = [
    {
      value: [0, 50],
      itemStyle: {
        color: "#FFDED6",
      },
    },
    {
      value: [1, 100],
      itemStyle: {
        color: "#FFDED6",
      },
    },
    {
      value: [2, 30],
      itemStyle: {
        color: "#FF5C38",
      },
    },
    {
      value: [3, 25],
      itemStyle: {
        color: "#FFDED6",
      },
    },
    {
      value: [4, 50],
      itemStyle: {
        color: "#FFDED6",
      },
    },
    {
      value: [5, 30],
      itemStyle: {
        color: "#FFDED6",
      },
    },
    {
      value: [6, 60],
      itemStyle: {
        color: "#FFDED6",
      },
    },
  ];

  const option = {
    xAxis: {
      type: "category",
      postsFeeds: ["JAN", "FEB", "MAR", "APR", "MAY", "MAY", "JUN"],
      axisLine: {
        show: false, // 不显示X轴线
      },
      splitLine: {
        show: false, // 不显示X轴的分隔线
      },
      axisTick: {
        show: false, // 不显示刻度线
      },
    },
    yAxis: {
      type: "value",
      interval: 50,
      axisTick: {
        inside: false,
      },
      splitLine: {
        show: true,
      },
      axisLabel: {
        inside: true,
        formatter: "{value}\n",
      },
      axisLine: {
        onZero: false, // 设置onZero为false，使得在非0值处显示平行x轴
        show: false, // 不显示X轴线
      },
    },
    grid: {
      top: 110,
      left: 15,
      right: 15,
      height: 160,
    },
    dataZoom: [
      {
        type: "inside",
        throttle: 50,
      },
    ],
    series: [
      {
        name: "Fake Data",
        type: "line",
        smooth: true,
        stack: "a",
        symbol: "none",
        symbolSize: 5,
        sampling: "average",
        itemStyle: {
          color: "#F2597F",
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#FF5C38",
            },
            {
              offset: 1,
              color: "#FFFFFF",
            },
          ]),
        },
        postsFeeds: data,
      },
    ],
  };

  return (
    <div className="flex flex-col w-510px h-286px border-0.5 border-[#999999] bg-white rounded-10px  px-17px py-4px">
      <div className="text-[#292929] text-base font-semibold leading-38px">
        本周收入
      </div>
      <div className="text-[#666] text-xs font-normal leading-18px">
        单位: 元
      </div>

      <div className="w-full h-210px">
        <ReactEcharts
          option={option}
          notMerge={true}
          lazyUpdate={true}
          theme={"theme_name"}
          className="w-full h-210px transform -translate-y-80px"
        />
      </div>
    </div>
  );
};
