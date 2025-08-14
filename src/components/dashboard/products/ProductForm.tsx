"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Pagination from "./Pagination";
import NoSSR from "@/components/NoSSR";

export default function ProductForm() {
  const [products, setProducts] = useState([
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 0,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    {
      thumbnail: "/images/dashboard/products/Rectangle 2811.png",
      name: "3D数字商品模型",
      ID: "212561025",
      price: 284.0,
      sales: 5452,
      createTime: "2020-02-06  14:20",
      status: 1,
    },
    // 添加更多商品...
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsCountPerPage, setItemsCountPerPage] = useState(8);
  const [startIndex, setStartIndex] = useState(
    (currentPage - 1) * itemsCountPerPage
  );
  const [endIndex, setEndIndex] = useState(startIndex + itemsCountPerPage);
  const [showProductList, setShowProductList] = useState(
    products.slice(startIndex, endIndex)
  );

  const update = useCallback(() => {
    setStartIndex(() => (currentPage - 1) * itemsCountPerPage);
    setEndIndex(() => startIndex + itemsCountPerPage);
    setShowProductList(() => products.slice(startIndex, endIndex));
  }, [currentPage, itemsCountPerPage, products, startIndex, endIndex]);

  // 将 update 添加到依赖数组中
  useEffect(() => {
    console.log(itemsCountPerPage);

    update();
  }, [currentPage, itemsCountPerPage, update]);

  return (
    <div className="w-1042px flex flex-col">
      <NoSSR>
        <table className="w-full">
          <thead className="w-full h-48px bg-[#F8F8F8] rounded-5px pl-21px">
            <tr>
              <th className="w-48px text-[#666] text-sm font-400">#</th>
              <th className="text-[#666] text-sm font-400">缩略图</th>
              <th className="text-[#666] text-sm font-400">商品名称</th>
              <th className="text-[#666] text-sm font-400">ID</th>
              <th className=" flex flex-row h-48px items-center justify-center">
                <div className="text-[#666] text-sm font-400">价格</div>
                <div className="flex flex-col ml-7px">
                  <div className="i-my-icons-reverseorder w-10px h-10px"></div>
                  <div className="i-my-icons-order w-10px h-10px"></div>
                </div>
              </th>
              <th className="text-[#666] text-sm font-400">销量</th>
              <th className="text-[#666] text-sm font-400">上架时间</th>
              <th className="text-[#666] text-sm font-400">现存状态</th>
              <th className="text-[#666] text-sm font-400">操作</th>
            </tr>
          </thead>

          <tbody>
            {showProductList.map((product, index) => (
              <tr key={index} className=" relative">
                <td className="text-center h-76px">{startIndex + index + 1}</td>
                <td className="flex justify-center items-center h-76px">
                  <div className="w-36px h-36px">
                    <Image
                      src={"/images/dashboard/products/Rectangle 2811.png"}
                      alt="#"
                      width={36} // 图片宽度
                      height={36} // 图片高度
                    />
                  </div>
                </td>
                <td className="text-center h-76px text-[#292929] text-sm font-400">
                  {product.name}
                </td>
                <td className="text-center h-76px text-[#292929] text-sm font-400">
                  {product.ID}
                </td>
                <td className="text-center h-76px text-[#292929] text-sm font-400">
                  {product.price.toFixed(2)}
                </td>
                <td className="text-center h-76px text-[#292929] text-sm font-400">
                  {product.sales}
                </td>
                <td className="text-center h-76px text-[#292929] text-sm font-400">
                  {product.createTime}
                </td>
                <td className="text-center  w-68px h-76px text-[#292929] text-sm font-400 rounded-3px">
                  {product.status === 1 ? (
                    <span className={"bg-[#F4F4F4] px-8px py-4px"}>
                      <span className="i-my-icons-dotgreen w-4px h-4px" />
                      <span className="text-[#20DC49] text-sm font-normal ml-6px">
                        销售中
                      </span>
                    </span>
                  ) : (
                      <span className={"bg-[#F4F4F4] px-8px py-4px"}>
                          <span className="i-my-icons-dotorange w-4px h-4px" />
                          <span className="text-primary text-sm font-normal ml-6px">
                            未销售
                          </span>
                      </span>
                  )}
                </td>
                <td className="text-center h-76px text-[#292929] text-sm font-400 text-primary">
                  <button className="mr-2">下架</button>
                  <button className="mr-2">编辑</button>
                  <button>删除</button>
                </td>
                <div className="bg-[#D6D6D6] absolute left-0 bottom-0px h-1px w-full"></div>
              </tr>
            ))}
          </tbody>
        </table>
      </NoSSR>

      <div className="mt-20px">
        <Pagination
          currentPage={currentPage}
          total={products.length}
          onPageChange={(selectPage, itemsCountPerPage) => {
            setCurrentPage(selectPage);
            setItemsCountPerPage(itemsCountPerPage);
          }}
        />
      </div>
    </div>
  );
}
