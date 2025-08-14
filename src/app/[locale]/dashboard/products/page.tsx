"use client";

import "rsuite/dist/rsuite-no-reset.min.css";
import { DatePicker, InputGroup } from "rsuite";
import ProductForm from "@/components/dashboard/products/ProductForm";
import { UploadProduct } from "@/components/dashboard/products/card/UploadProduct";
import { useRef } from "react";

export default function DashboardProduct() {
  const messageToast = useRef(null);

  const handleUploadClose = (formData: any) => {
    // 处理从 UploadProduct 组件传递的 formData 数据
    console.log("Form Data:", formData);
    const modal: any = messageToast.current;
    modal.close();
  };

  return (
    <>
      <div className="h-full w-full flex flex-col">
        {/* 条件与上传 */}
        <div className="flex flex-row">
          <div className="w-233px h-34px flex justify-center items-center text-base border-1 rounded-5px border-[#DEDEDE]">
            <input
              type="text"
              className={"w-189px ml-2 h-3/4 outline-0"}
              placeholder="输入ID或商品名称"
            />
            <button
              className={
                "w-44px h-34px flex justify-center items-center bg-[#DEDEDE] border-1  border-[#DEDEDE] rounded-r-5px"
              }
            >
              <div className="w-19px h-19px i-my-icons-search"></div>
            </button>
          </div>
          <div className="w-342px h-34px flex flex-row ml-36px relative">
            {/* 日期选择器 */}
            <InputGroup style={{ width: 298 }}>
              <DatePicker
                format="yyyy-MM-dd"
                block
                caretAs="a"
                appearance="subtle"
                style={{ width: 149, height: 30 }}
              />
              <InputGroup.Addon>至</InputGroup.Addon>
              <DatePicker
                format="yyyy-MM-dd"
                block
                caretAs="a"
                appearance="subtle"
                style={{ width: 149 }}
              />
            </InputGroup>
            <button
              className={
                "w-40px h-34px flex justify-center items-center bg-[#DEDEDE] border-1  border-[#DEDEDE] rounded-r-5px absolute right-7px"
              }
            >
              <div className="w-19px h-19px i-my-icons-search"></div>
            </button>
          </div>
          <div className="flex flex-1 justify-end">
            <button
              onClick={() => {
                const modal: any = messageToast.current;
                modal.showModal();
              }}
              className="w-100px h-34px bg-primary rounded-3px flex justify-center items-center flex-row"
            >
              <div className="w-19px h-19px i-my-icons-upload3" />
              <div className="text-white text-sm font-400 ml-7px">上传商品</div>
            </button>
          </div>
        </div>

        {/* 商品分页 */}
        <div className="w-1042px h-48px mt-18px">
          <ProductForm />
        </div>
      </div>
      <dialog ref={messageToast} className="modal">
        <UploadProduct onClose={handleUploadClose} />
      </dialog>
        
    </>
  );
}
