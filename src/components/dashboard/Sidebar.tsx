"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardSidebar() {
  const pathName = usePathname();

  const sideBarContentList = [
    {
      title: "后台首页",
      icon1: "i-my-icons-tdesigndata1",
      icon2: "i-my-icons-tdesigndata2",
      path: "/zh/dashboard",
    },
    {
      title: "商品列表",
      icon1: "i-my-icons-fluentmdl2product1",
      icon2: "i-my-icons-fluentmdl2product2",
      path: "/zh/dashboard/products",
    },
    {
      title: "个人简历",
      icon1: "i-my-icons-release1",
      icon2: "i-my-icons-release2",
      path: "/zh/dashboard/resume",
    },
    {
      title: "雇佣服务",
      icon1: "i-my-icons-hire1",
      icon2: "i-my-icons-hire2",
      path: "/zh/dashboard/hire",
    },
    {
      title: "定制服务",
      icon1: "i-my-icons-diamond1",
      icon2: "i-my-icons-diamond2",
      path: "/zh/dashboard/diamond",
    },
    {
      title: "产品定价",
      icon1: "i-my-icons-pricing1",
      icon2: "i-my-icons-pricing2",
      path: "/zh/dashboard/price",
    },
    {
      title: "评价管理",
      icon1: "i-my-icons-comment1",
      icon2: "i-my-icons-comment2",
      path: "/zh/dashboard/comment",
    },
    {
      title: "收藏历史",
      icon1: "i-my-icons-collect1",
      icon2: "i-my-icons-collect2",
      path: "/zh/dashboard/collect",
    },
    {
      title: "收益明细",
      icon1: "i-my-icons-income1",
      icon2: "i-my-icons-income2",
      path: "/zh/dashboard/income",
    },
    {
      title: "历史浏览",
      icon1: "i-my-icons-history1",
      icon2: "i-my-icons-history2",
      path: "/zh/dashboard/history",
    },
  ];

  return (
    <div className="w-150px h-827px bg-[#FFFFFF] flex flex-col jusityfy-center pt-18px border-[#B7B7B7] border-0.5 rounded-xl	">
      <div className="flex flex-row px-24px">
        {/* 目录图标 */}
        <div className="flex flex-col w-20px h-480px">
          {sideBarContentList.map((menuItem, index) => (
            <div
              className={`w-20px h-48px flex items-center justify-center`}
              key={index}
            >
              <div
                className={`${
                  menuItem.path === pathName ? menuItem.icon2 : menuItem.icon1
                }`}
              ></div>
            </div>
          ))}
        </div>
        {/* 目录内容 */}
        <div className="flex flex-col w-56px h-480px ml-15px">
          {sideBarContentList.map((menuItem, index) => (
            <Link
              href={`${menuItem.path}`}
              key={index} // 确保在数组中有唯一的键
              className={`text-sm font-normal leading-12 cursor-pointer ${
                menuItem.path === pathName ? "text-[#FF5C38]" : ""
              }`}
            >
              {menuItem.title}
            </Link>
          ))}
        </div>
      </div>

      {/* 切换用户、退出登录 */}
      <div className="flex flex-col flex-1 justify-end items-center pb-29px">
        <button className="w-117px h-34px bg-white border-[#666] border-0.5 rounded-5px">
          <span className="text-[#666] text-sm font-thin leading-18px">
            切换到用户
          </span>
        </button>
        <button className="w-117px h-34px bg-[#292929] border-[#666] border-0.5 rounded-5px mt-22px">
          <span className="text-[#FFF] text-sm font-extralight leading-18px">
            退出账号
          </span>
        </button>
      </div>
    </div>
  );
}
