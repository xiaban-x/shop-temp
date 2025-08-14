"use client";
import "rsuite/dist/rsuite-no-reset.min.css";
import "./i.css"
import DatePicker from "rsuite/DatePicker";
import Image from "next/image";
import ProductSimpleCard from "./card/ProductSimpleCard";
import { UploadProduct } from "../../products/card/UploadProduct";
import { useRef, useState } from "react";

export default function ProductSalesList() {
  const messageToast = useRef(null);

  const handleUploadClose = (formData: any) => {
    // 处理从 UploadProduct 组件传递的 formData 数据
    console.log("Form Data:", formData);
    const modal: any = messageToast.current;
    modal.close();
  };

  //是否显示价格区间
  const [showPrices, setShowPrice] = useState(false);
  const [price, setPrice] = useState([0, 0]);
  const [priceList, setPriceList] = useState([
    [0, 10],
    [10, 30],
    [30, 50],
    [50, 100],
    [100, 9999999],
  ]);

  const getPrice = (index: number) => {
    const curPrice = priceList[index];
    setPrice(curPrice);
  };

  const removePriceHandle = () => {
    setPrice([0, 0]);
  };

  return (
    <>
      <div className="flex flex-col w-779px h-706px px-21px pt-14px border-[#B9B9B9] border-1 rounded-xl">
        {/* 头部信息 */}
        <div className="flex flex-row ">
          {/* logo和名称 */}
          <div className="flex flex-row">
            {/* logo */}
            <div className="w-40px h-40px">
              <Image
                src="/images/dashboard/home/hand with box.png"
                width={40} // 图片宽度
                height={40} // 图片高度
                alt="#"
              />
            </div>
            {/* 名称 */}
            <div className="text-[#292929] text-base font-bold pt-12px pb-9px ml-11px">
              我的商品
            </div>
          </div>

          <div className="flex flex-1 flex-row justify-end items-center">
            {/* 条件信息 */}
            {/* 商品上传 */}
            <button className="w-100px h-30px rounded-full border border-gray-300 items-center shrink-0 flex flex-row">
              <div className="i-my-icons-upload2 ml-8px"></div>
              <div
                onClick={() => {
                  const modal: any = messageToast.current;
                  modal.showModal();
                }}
                className="text-[#292929] text-sm	font-normal w-56px h-17px ml-6px"
              >
                我的商品
              </div>
            </button>
            {/* 价格筛选 */}
            <div className="relative">
              <button
                onClick={() => setShowPrice(!showPrices)}
                className="w-120px h-30px rounded-full border border-gray-300 items-center shrink-0 flex flex-row ml-2 "
              >
                {price[0] === 0 && price[1] === 0 ? (
                  <>
                    <div className="i-my-icons-materialsymbols ml-6px h-6 w-6"></div>
                    <div className="text-[#292929] text-sm	font-normal w-56px h-17px ml-6px">
                      价格筛选
                    </div>
                  </>
                ) : (
                  <div className="indicator w-full h-full flex justify-center items-center">
                    <div className="indicator flex flex-wrap">
                      <div
                        onClick={removePriceHandle}
                        className="indicator-item mt-5px w-6px h-6px i-my-icons-errortopright cursor-pointer"
                      />
                      <div
                        className={`flex bg-[#ECECEC] rounded-5px h-24px justify-center mx-3px my-2px items-center w-max`}
                      >
                        {price[0] !== 100
                          ? price[0] + "-" + price[1]
                          : price[0] + "以上"}
                      </div>
                    </div>
                    {/* <span className="indicator-item badge badge-secondary w-5.5px h-5.5px"></span>
                    <div className="w-full h-full flex justify-center items-center">
                      <div
                        className={`flex bg-[#ECECEC] rounded-5px h-24px justify-center mx-3px my-2px items-center w-max`}
                      ></div>
                    </div> */}
                  </div>
                )}
                <div className="ml-1 mr-10px">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                  >
                    <path d="M1 1L5 5L9 1" stroke="#292929" />
                  </svg>
                </div>
              </button>
              {showPrices && (
                <div className="absolute bg-white w-140px h-94px bottom--100px rounded-5px shadow-md flex p-6px flex-wrap">
                  {priceList.map((item, index) => (
                    <button
                      onClick={() => getPrice(index)}
                      key={index}
                      className={`flex bg-[#ECECEC] rounded-5px h-24px justify-center mx-3px my-2px items-center ${
                        priceList.length - 1 === index ? "w-70px" : "w-56px"
                      }`}
                    >
                      {index < priceList.length - 1
                        ? item[0] + "-" + item[1]
                        : item[0] + "以上"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 发布时间 */}
            <div className="w-123px h-30px rounded-full border border-gray-300 items-center shrink-0 flex flex-row ml-2 overflow-hidden relative">
              <div className="w-2px h-full bg-white absolute left-0 z-999"></div>
              <div className="w-2px h-full bg-white absolute right-0 z-999"></div>
              <DatePicker
                appearance="default"
                placeholder="发布时间"
                preventOverflow
                oneTap
                className="custom-datepicker"
                style={{
                  width: 200,
                  opacity: 0.95,
                  color: '#ff0000',  // 设置字体颜色，这里使用红色 (#ff0000) 作为示例
                }}
              />
            </div>
            {/* 搜索产品 */}
            <div className="w-190px h-30px flex justify-center items-center text-base border-1 rounded-full ml-2 border-[#DEDEDE]">
              <div>
                <input
                  type="text"
                  className={"w-144px h-3/4 ml-2 outline-0	"}
                  placeholder={"搜索产品"}
                />
              </div>
              <button
                className={
                  "w-38px h-30px flex justify-center items-center bg-[#D9D9D9] border-1  border-[#DEDEDE] rounded-r-full"
                }
              >
                <Image
                  src={"/images/common/Search.png"}
                  alt={"search"}
                  height={19}
                  width={19}
                ></Image>
              </button>
            </div>
          </div>
        </div>
        {/* 商品列表信息 */}
        <div className="flex flex-col mt-4px h-706px overflow-y-auto">
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
          <ProductSimpleCard />
        </div>
      </div>
      <dialog ref={messageToast} className="modal">
        <UploadProduct onClose={handleUploadClose} />
      </dialog>
    </>
  );
}
