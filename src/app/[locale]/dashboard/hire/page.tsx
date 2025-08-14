"use client";

import { Chatroom } from "@/components/dashboard/hire/card/Chatroom";
import {
  FigureCard,
  PersonInfo,
} from "@/components/dashboard/hire/card/FigureCard";
import Image from "next/image";
import { useState } from "react";

export default function DashboardHire() {
  const data: PersonInfo[] = [
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);

  const [showPersonCardList, setShowPersonCardList] = useState(
    data.slice(0, 4)
  );

  const getPersonCardNewPage = (page: number): number => {
    let newPage = page;
    // 当前页大于最大页
    if ((page - 1) * 4 >= data.length) {
      newPage = page - 1;
    }
    // 当前页小于最小页
    else if (page < 1) {
      newPage = 1;
    }
    return newPage;
  };

  const personCardPreOrNextGroup = (targetPage: number) => {
    const newPgae = getPersonCardNewPage(targetPage);
    setCurrentPage(newPgae);
    const startIndex = (newPgae - 1) * 4;
    const endIndex = startIndex + 4;
    setShowPersonCardList(data.slice(startIndex, endIndex));
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="w-full h-60px flex flex-row">
        {data.map((item, index) => (
          <div
            key={index}
            className={`w-50px h-50px ${index !== 0 ? "ml-13px" : ""} relative`}
          >
            <Image src={item.avatar} alt="#" width={50} height={50} />
            <div
              className="bg-primary w-18px h-18px rounded-full flex justify-center items-center 
            absolute top-0 right-0 text-white text-xs font-normal transform translate-x-6px -translate-y-6px"
            >
              7
            </div>
          </div>
        ))}
        <div className="flex flex-row items-center h-full ml-22px">
          <div className="text-[#292929] text-sm font-medium">已有</div>
          <div className="text-primary text-sm font-medium">{data.length}</div>
          <div className="text-[#292929] text-sm font-medium">
            人与你取得联系
          </div>
        </div>
      </div>

      {/* 人物信息 */}
      <div className="flex flex-row mt-55px">
        {showPersonCardList.map((item, index) => (
          <div key={index} className={`${index !== 0 ? "ml-34px" : ""}`}>
            <FigureCard
              personInfo={item}
              colorIndex={index % 4} // 使用 index % 4 循环使用颜色
            />
          </div>
        ))}

        <div className="flex flex-row flex-1 justify-end items-end">
          <button
            onClick={() => {
              personCardPreOrNextGroup(currentPage - 1);
            }}
            className="w-22px h-22px border-[#292929] border-1px rounded-full flex justify-center items-center"
          >
            <div className="i-my-icons-toleft w-11px" />
          </button>
          <button
            onClick={() => {
              personCardPreOrNextGroup(currentPage + 1);
            }}
            className="ml-5px w-22px h-22px border-[#292929] border-1px rounded-full flex justify-center items-center"
          >
            <div className="i-my-icons-toright w-11px" />
          </button>
        </div>
      </div>

      <div className="mt-27px">
        <Chatroom />
      </div>
    </div>
  );
}
