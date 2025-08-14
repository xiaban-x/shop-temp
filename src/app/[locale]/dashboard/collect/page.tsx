"use client";

import { ProductCard } from "@/components/dashboard/collect/card/ProductCard";
import ServiceCard from "@/components/dashboard/collect/card/ServiceCard";
import Image from "next/image";
import { useState } from "react";

export default function DashboardCollect() {
  // 商品收藏
  const [productCurrentPage, setProductCurrentPage] = useState(1);

  const productList = [
    {
      title: "自定义分组名称",
      url: "/images/dashboard/collect/Rectangle 2860.png",
    },
    {
      title: "自定义分组名称",
      url: "/images/dashboard/collect/Rectangle 2860.png",
    },
    {
      title: "自定义分组名称",
      url: "/images/dashboard/collect/Rectangle 2860.png",
    },
    {
      title: "自定义分组名称",
      url: "/images/dashboard/collect/Rectangle 2860.png",
    },
    {
      title: "自定义分组名称",
      url: "/images/dashboard/collect/Rectangle 2860.png",
    },
    {
      title: "自定义分组名称",
      url: "/images/dashboard/collect/Rectangle 2860.png",
    },
  ];

  const [showProductList, setShowProductList] = useState(
    productList.slice(0, 4)
  );

  const getProductNewPage = (page: number): number => {
    let newPage = page;
    // 当前页大于最大页
    if ((page - 1) * 4 >= serviceList.length) {
      newPage = page - 1;
    }
    // 当前页小于最小页
    else if (page < 1) {
      newPage = 1;
    }
    return newPage;
  };

  const productPreOrNextGroup = (targetPage: number) => {
    const newPgae = getProductNewPage(targetPage);
    setProductCurrentPage(newPgae);
    const startIndex = (newPgae - 1) * 4;
    const endIndex = startIndex + 4;
    setShowProductList(productList.slice(startIndex, endIndex));
  }

  // 服务收藏

  const [serviceCurrentPage, setServiceCurrentPage] = useState(1);

  const serviceList = [1, 2, 3, 4, 5];

  const [showServiceList, setShowServiceList] = useState(
    serviceList.slice(0, 3)
  );

  const getServiceNewPage = (page: number): number => {
    let newPage = page;
    // 当前页大于最大页
    if ((page - 1) * 3 >= serviceList.length) {
      newPage = page - 1;
    }
    // 当前页小于最小页
    else if (page < 1) {
      newPage = 1;
    }
    return newPage;
  };

  const servicePreOrNextGroup = (targetPage: number) => {
    const newPgae = getServiceNewPage(targetPage);
    setServiceCurrentPage(newPgae);
    const startIndex = (newPgae - 1) * 3;
    const endIndex = startIndex + 3;
    setShowServiceList(serviceList.slice(startIndex, endIndex));
  }

  return (
    <div className="flex flex-col">
      {/* 头部 */}
      <div className="flex flex-row mt-11px">
        <Image
          src="/images/dashboard/collect/four lenses of different sizes.png"
          alt="Search"
          width={35} // 图片宽度
          height={30} // 图片高度
          className="w-35px h-30px"
        />
        <div className="text-[#000] text-base font-500 ml-13px flex items-center">
          商品收藏
        </div>
        <div className=" flex-1 flex flex-row justify-end">
          <button
            onClick={() => productPreOrNextGroup(productCurrentPage - 1)}
            className="w-73px h-28px border-primary border-0.5 rounded-26px bg-[#FFEEEA] text-sm text-primary"
          >
            上一组
          </button>
          <button
            onClick={() => productPreOrNextGroup(productCurrentPage + 1)}
            className="w-73px h-28px border-primary border-0.5 rounded-26px ml-9px bg-[#FFEEEA] text-sm text-primary"
          >
            下一组
          </button>
        </div>
      </div>

      <div className="mt-25px flex flex-row w-full">
        {showProductList.map((item, index) => (
          <div key={index} className={`${index === 0 ? "" : "ml-33px"} `}>
            <ProductCard title={item.title} url={item.url} />
          </div>
        ))}
      </div>

      <div className="flex flex-row mt-43px">
        <Image
          src="/images/dashboard/collect/four lenses of different sizes.png"
          alt="Search"
          width={35} // 图片宽度
          height={30} // 图片高度
          className="w-35px h-30px"
        />
        <div className="text-[#000] text-base font-500 ml-13px flex items-center">
          服务收藏
        </div>
        <div className=" flex-1 flex flex-row justify-end">
          <button
            onClick={() => servicePreOrNextGroup(serviceCurrentPage - 1)}
            className="w-73px h-28px border-primary border-0.5 rounded-26px bg-[#FFEEEA] text-sm text-primary"
          >
            上一组
          </button>
          <button
            onClick={() => servicePreOrNextGroup(serviceCurrentPage + 1)}
            className="w-73px h-28px border-primary border-0.5 rounded-26px ml-9px bg-[#FFEEEA] text-sm text-primary"
          >
            下一组
          </button>
        </div>
      </div>

      <div className="mt-5px">
        {showServiceList.map((item, index) => (
          <div key={index} className="mt-12px">
            <ServiceCard />
          </div>
        ))}
      </div>
    </div>
  );
}
