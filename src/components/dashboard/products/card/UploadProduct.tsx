"use client"

import Image from "next/image";
import React, { useState } from "react";

export const UploadProduct = ({ onClose }: any) => {
  // 初始化表单数据的状态
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [saleNow, setSaleNow] = useState("");
  const [productFiles, setProductFiles] = useState<any[]>([]);
  const [fileNames, setFileNames] = useState<any[]>([]);

  // 处理输入框变化事件
  const handleNameChange = (e: any) => {
    setProductName(e.target.value);
  };
  
  const handleSaleNowChange = (e: any) => {
    setSaleNow(e.target.value);
  };

  const handlePriceChange = (e: any) => {
    setProductPrice(e.target.value);
  };

  // 处理文件选择事件
  const handleFileChange = (e: any) => {
    // 获取文件对象
    const newFiles = Array.from(e.target.files);
    setProductFiles([...newFiles, ...newFiles]);

    // 获取文件名数组
    const names = newFiles.map((file: any) => file.name);
    setFileNames((prevNames) => [...prevNames, ...names]);
  };

  // 处理表单提交
  const handleSubmit = (e: any) => {
    e.preventDefault();

    // 在这里可以执行上传商品的逻辑，将数据传递给父组件或其他处理
    const formData = {
      name: productName,
      price: productPrice,
      files: productFiles,
    };

    // 关闭上传商品组件
    onClose(formData);
  };

  const handleCancel = () => {
    setProductName("");
    setProductPrice("");
    setProductFiles([]);
    setFileNames([]);
    onClose();
  };

  return (
    <div className="w-1073px h-823px bg-white rounded-20px flex flex-col relative">
      <div className="w-full flex flex-row px-30px py-17px">
        <div className="text-#[292929] text-base font-normal flex items-center">
          新增商品单
        </div>
        <button className="flex flex-1 justify-end" onClick={onClose}>
          <div className="i-my-icons-cicleerror w-32px h-32px" />
        </button>
      </div>
      <div className="w-full h-0.5px bg-[#AEAEAE]"></div>
      <div className="flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full h-full items-center flex flex-col max-w-573px pt-41px"
        >
          {/* 商品名称输入框 */}
          <div className="flex flex-row">
            <label className="text-[#292929] text-base font-normal relative">
              <div className="absolute left--70px h-38px flex items-center">
                商品名称
              </div>
              <input
                type="text"
                value={productName}
                onChange={handleNameChange}
                className="w-212px h-38px border-[#999] border-0.5px rounded-3px outline-0 p-2"
              />
            </label>

            {/* 商品价格输入框 */}
            <label className="ml-100px">
              价格
              <input
                type="text"
                value={productPrice}
                onChange={handlePriceChange}
                className="w-212px h-38px border-[#999] border-0.5px rounded-3px ml-14px outline-0 p-2"
              />
            </label>
          </div>

          {/* 是否立即销售输入框 */}
          <label className="text-[#292929] text-base font-normal w-full relative mt-20px">
            <div className="absolute left--100px h-38px flex items-center">
              是否立即销售
            </div>
            <input
              type="text"
              value={saleNow}
              onChange={handleSaleNowChange}
              className="w-212px h-38px border-[#999] border-0.5px rounded-3px outline-0 p-2"
            />
          </label>

          {/* 文件上传输入框 */}
          <label className="mt-20px relative w-full bg-[#FFF5F2] border-[#FFC0B2] w-573px h-233px rounded-10px cursor-pointer">
            <div className="absolute left--70px h-38px flex items-center">
              上传商品
            </div>
            <input
              type="file"
              className="hidden"
              onChange={handleFileChange}
              multiple
            />
            <div className="w-full flex flex-col px-105px">
              <div className="i-my-icons-cloud w-58px h-58px mt-26px ml-77px"></div>
              <div className="text-[#F8B1A1] text-sm font-normal ml-23px mt-5px">
                在这里，上传你的数字商品
              </div>
              <div className="w-214px h-52px bg-primary rounded-10px mt-30px flex justify-center items-center text-base font-normal text-white">
                点击上传
              </div>

              <div className="flex flex-row text-sm font-normal mt-10px">
                <div className="text-primary">点击上传</div>
                <div className="text-[#F8B1A1]">或将文件拖入到此区域上传</div>
              </div>
            </div>
          </label>

          <div className="flex flex-col text-sm font-normal mt-10px w-full">
            <div className="text-[#999] text-sm font-normal mt-22px mb-12px">
              已上传
            </div>
            {fileNames.map((name, index) => (
              <div
                key={index}
                className="w-full h-48px bg-[#F7F7F7] rounded-5px flex flex-row p-6px"
              >
                <Image
                  src="/images/dashboard/home/hand with box.png"
                  width={36} // 图片宽度
                  height={36} // 图片高度
                  alt="#"
                />
                <div className="ml-16px text-[#292929] text-sm font-normal">
                  {name}
                </div>
              </div>
            ))}
          </div>

          {/* 提交按钮 */}
          <div className=" absolute bottom-37px right-31px">
            <button
              onClick={handleCancel}
              className="w-86px h-34px bg-white rounded-3px text-black text-sm font-normal border-[#DFDFDF] border-1"
            >
              取消
            </button>
            <button
              type="submit"
              className="w-86px h-34px bg-primary rounded-3px text-white text-sm font-normal ml-14px"
            >
              提交
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
