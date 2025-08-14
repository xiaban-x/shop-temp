"use client";

import Image from "next/image";
import {
  DigitalGoodGroupItemCard,
  DigitalGoodGroupItemProps,
} from "./DigitalGoodGroupItemCard";
import { useState } from "react";

export interface DigitalGoodGroupProps {
  digitalGoodGroup: DigitalGoodGroupItemProps[];
}

export const DigitalGoodCard = (
  digitalGoodGroupProps: DigitalGoodGroupProps
) => {
  const [currentPage, setCurrentPage] = useState(1);

  const getDigitalGoodNewPage = (page: number): number => {
    let newPage = page;
    // 当前页大于最大页
    if ((page - 1) * 6 >= digitalGoodGroupProps.digitalGoodGroup.length) {
      newPage = page - 1;
    }
    // 当前页小于最小页
    else if (page < 1) {
      newPage = 1;
    }
    return newPage;
  };

  const itemsPerPage = 6; // 每页显示的数量
  let startIndex = (currentPage - 1) * itemsPerPage;
  let endIndex = startIndex + itemsPerPage;

  const digitalGoodPreOrNextGroup = (targetPage: number) => {
    const newPgae = getDigitalGoodNewPage(targetPage);
    setCurrentPage(newPgae);
    startIndex = (newPgae - 1) * 3;
    endIndex = startIndex + 3;
  };

  const displayedItems = digitalGoodGroupProps.digitalGoodGroup.slice(
    startIndex,
    endIndex
  );

  return (
    <div className="w-1042px h-196px bg-white border-0.5 border-[#999] rounded-10px flex flex-row p-24px ">
      <div className="flex flex-col w-176px h-full">
        <div className="text-black text-base font-bold">数字商品评分</div>
        <div className="flex flex-row mt-20px">
          <div className="text-primary text-40px font-medium leading-10	flex items-center pt-15px">
            5.8
          </div>
          <Image
            src="/images/dashboard/comment/thumbs up.png"
            alt="Search"
            width={74} // 图片宽度
            height={74} // 图片高度
            className={"ml-8px w-74px h-74px"}
          />
        </div>
        <div className="flex flex-row mt-8px text-xs font-normal">
          <div className="text-black">共有</div>
          <div className="text-primary">5120</div>
          <div className="text-black">人点评</div>
        </div>
      </div>
      <div className="i-my-icons-verticalline w-2px h-full" />
      {/* 商品列表 */}
      <div className="ml-32px flex flex-wrap max-w-624px">
        {displayedItems.map((item, index) => (
          <div
            key={index}
            className={`mb-8px mr-12px ${index % 2 !== 0 ? "ml-40px" : ""}`}
          >
            {DigitalGoodGroupItemCard(item)}
          </div>
        ))}
      </div>

      {/* 分页 */}
      <div className="flex flex-col flex-1 items-end">
        <button
          onClick={() => digitalGoodPreOrNextGroup(currentPage - 1)}
          className="w-73px h-28px bg-[#FFEEEA] border-primary border-0.5 rounded-26px flex items-center justify-center"
        >
          <div className="text-primary text-sm	font-normal">上一组</div>
        </button>
        <button
          onClick={() => digitalGoodPreOrNextGroup(currentPage + 1)}
          className="w-73px h-28px bg-[#FFEEEA] border-primary border-0.5 rounded-26px flex items-center justify-center mt-9px"
        >
          <div className="text-primary text-sm	font-normal">下一组</div>
        </button>
      </div>
    </div>
  );
};
