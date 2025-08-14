import Breadcrumbs from "@/components/common/Breadcrumbs";
import Image from "next/image";
import PersonItem, {
  EmployerPersonInfo,
} from "@/components/employer/PersonItem";

export default function EmployerPage() {
  const mook1: EmployerPersonInfo = {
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
  const data = [
    {
      name: "图形与设计",
      children: [mook1, mook1, mook1, mook1, mook1],
    },
    {
      name: "编程与技术",
      children: [mook1, mook1, mook1, mook1],
    },
    {
      name: "数字营销",
      children: [mook1, mook1, mook1, mook1],
    },
    {
      name: "视频与动画",
      children: [mook1, mook1, mook1, mook1],
    },
    {
      name: "写作与翻译",
      children: [mook1, mook1, mook1, mook1],
    },
  ];

  return (
    <>
      <div className="w-full flex min-h-500px flex-col items-center justify-center relative">
        <Image
          className="absolute t-88px min-h-500px object-cover w-auto"
          src="/images/employer/banner.png"
          width={2500}
          height={1667}
          alt="banner"
        />
        <span className="text-white text-40px z-100 mb-60px">
          我有需求，找服务人员
        </span>
        <div className="z-100 join md:w-550px">
          <input
            className="input join-item flex-1"
            type="text"
            placeholder="你需要什么服务呢？"
          />
          <button className="btn join-item btn-primary text-white">搜索</button>
        </div>
      </div>
      <div className="p-8">
        <Breadcrumbs />
      </div>
      <ul className="menu flex flex-row flex-wrap justify-center border border-#DADADA my-4 p-0">
        {[
          {
            name: "图形与设计",
            children: [
              {
                name: "1",
              },
            ],
          },
          {
            name: "编程与技术",
            children: [
              {
                name: "1",
              },
            ],
          },
          {
            name: "数字营销",
            children: [
              {
                name: "1",
              },
            ],
          },
          {
            name: "视频与动画",
            children: [
              {
                name: "1",
              },
            ],
          },
          {
            name: "写作与翻译",
            children: [
              {
                name: "1",
              },
            ],
          },
        ].map((item, index) => (
          <li key={index}>
            <details>
              <summary className="text-20px font-bold hover:bg-primary hover-text-white rounded-0 p-4">
                {item.name}
              </summary>
              <ul>
                {item.children.map((item2, index) => (
                  <li key={index}>
                    <a>{item2.name}</a>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ul>

      {/* 剧中 */}
      <div className="flex flex-col items-center justify-center my-16">
        <p className="p-4">
          <span className="text-30px pr-2">
            根据你的需求，找到并适合的专业人才为你服务
          </span>
          <span className="text-red text-20px">未找到？也可专业化定制</span>
        </p>
      </div>

      <div>
        {data.map((item, index) => (
          <div key={index} className="px-16 border-b border-b-#DBDBDB">
            {/* 大标题 */}
            {/* 两端对齐 */}
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-600 pb-4 pt-8">{item.name}</h2>

              <div className="flex flex-row gap-4">
                <div
                  className="btn btn-circle bg-white shadow px-4 py-2"
                  // onClick={() => routerDetail()}
                >
                  <span className="i-my-icons-toleft text-24px" />
                </div>

                <div
                  className="btn btn-circle bg-white shadow px-4 py-2"
                  // onClick={() => routerDetail()}
                >
                  <span className="i-my-icons-toright text-24px" />
                </div>
              </div>
            </div>
            {/* 宫格 */}
            <div className="grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
              {item.children.map((item2, index) => (
                <PersonItem key={index} {...item2} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
