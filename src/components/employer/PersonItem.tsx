"use client";
import Image from "next/image";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export type EmployerPersonInfo = {
  userName: string;
  description: string;
  rate: number;
  price: number;
  sales: number;
  location: string;
  avatar: string;
  images: Array<{ src: string }>;
};

export default function PersonItem(item: EmployerPersonInfo, { ...rest }: any) {
  const [showIcons, setShowIcons] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const routerDetail = () => {
    console.log(pathname);
    router.push(pathname.slice(0, 18) + "/detail");
  };
  return (
    <div className="relative" {...rest}>
      <div
        className="relative"
        onMouseEnter={() => {
          setShowIcons(true);
          setShowButton(true);
        }}
        onMouseLeave={() => {
          setShowIcons(false);
          setShowButton(false);
        }}
      >
        <Image
        className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
          src={"/images/platform/model/ProductPic.png"}
          alt={"pic"}
          width={265}
          height={211}
          onClick={() => routerDetail()}
        />

        {/* 购买按钮 */}
        {showButton && (
          <>
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
              <div
                className="btn btn-circle bg-white shadow px-4 py-2"
                // onClick={() => routerDetail()}
              >
                <span className="i-my-icons-toleft text-24px" />
              </div>
            </div>


            <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
              <div
                className="btn btn-circle bg-white shadow px-4 py-2"
                // onClick={() => routerDetail()}
              >
                <span className="i-my-icons-toright text-24px" />
              </div>
            </div>
          </>
        )}

        {/* 图标 */}
        {showIcons && (
          <div className="absolute top-3 right-3">
            <div className="flex gap-2">
              <span className="w-79px h-29px bg-base-100 flex items-center justify-center bg-opacity-70 rounded-full p-1">
                ¥{item.price}起
              </span>
            </div>
          </div>
        )}
      </div>

      {/*头像和简介*/}
      <div className={"flex items-center mt-17px mb-14px"}>
        <Image
          src={"/images/platform/model/Avatar.png"}
          alt={"avatar"}
          width={33}
          height={33}
        ></Image>
        <div className={"text-base-302 text-[12px] fw-400 ml-5px"}>
          {item.userName}
        </div>
      </div>
      <div className="overflow-hidden w-265px whitespace-nowrap truncate">
        {item.description}
      </div>

      <div
        className={"text-#999 fw-600 mb-30px text-[14px] flex flex-row gap-4"}
      >
        <span>评分 {item.rate}</span>
        <span>销量 {item.sales}</span>
      </div>
    </div>
  );
}
