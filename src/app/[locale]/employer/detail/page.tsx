import Breadcrumbs from "@/components/common/Breadcrumbs";
import Image from "next/image";
import PersonItem, {
  EmployerPersonInfo,
} from "@/components/employer/PersonItem";

export default function EmployerPage() {
  const item: EmployerPersonInfo = {
    userName: "没有春天",
    description:
      "我会做网站 ui 设计、仪表板、移动应用程序、UI UX 设计、UI UX 设计",
    rate: 4.5,
    price: 100,
    // 销量
    sales: 100,
    location: "北京市朝阳区",
    avatar: "/images/employer/banner.png",
    images: [
      {
        src: "/images/employer/banner.png",
      },
      {
        src: "/images/employer/banner.png",
      },
    ],
  };
  return (
    <div className="flex justify-center">
      <div className="w-1080px">
        <Breadcrumbs />
        <h1 className="text-30px py-2">
          {/* 描述 */}
          {item.description}
        </h1>
        <div className="flex flex-row gap-160px">
          <div className="relative">
            <div className="relative">
              <Image
                className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                src={"/images/platform/model/ProductPic.png"}
                alt={"pic"}
                width={265}
                height={211}
              />

              {/* 购买按钮 */}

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

              {/* 图标 */}

              <div className="absolute top-3 right-3">
                <div className="flex gap-2">
                  <span className="w-79px h-29px bg-base-100 flex items-center justify-center bg-opacity-70 rounded-full p-1">
                    ¥{item.price}起
                  </span>
                </div>
              </div>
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
              className={
                "text-#999 fw-600 mb-30px text-[14px] flex flex-row gap-4"
              }
            >
              <span>评分 {item.rate}</span>
              <span>销量 {item.sales}</span>
            </div>
          </div>

          <div className="flex flex-col rounded-10px w-438px">
            <div className="grid grid-cols-3">
              {[
                ["基础版", 25],
                ["专业", 35],
                ["高级版", 64],
              ].map((item, index) => (
                <div key={index}>
                  <span className="text-20px">{item[0]}</span>
                  <span className="text-20px">{item[1]}/月</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
