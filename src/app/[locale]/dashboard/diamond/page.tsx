import { DiamondCard } from "@/components/dashboard/diamond/card/DiamondCard";
import { HiredServiceCard } from "@/components/dashboard/diamond/card/HiredServiceCard";
import { Chatroom } from "@/components/dashboard/hire/card/Chatroom";
import { PersonInfo } from "@/components/dashboard/hire/card/FigureCard";
import Image from "next/image";

export default function DashboardDiamond() {
  const data: PersonInfo[] = [
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
    {
      avatar: "/images/dashboard/hire/Rectangle 2798.png",
      name: "宋晓锋",
      language: "英语",
      location: "英国",
      type: "图形设计",
      motto: "我科技设计这个项目，请考虑下我，我可以发送我的作品项目给你",
    },
  ];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex flex-row">
        <DiamondCard />
        <div className="ml-12px">
          <HiredServiceCard />
        </div>
      </div>
      <div className="w-full h-60px flex flex-row mt-61px">
        {data.map((item, index) => (
          <div
            key={index}
            className={`w-50px h-50px ${index !== 0 ? "ml-13px" : ""} relative`}
          >
            <Image src={item.avatar} alt="#" width={50} height={50} />
            <div
              className="bg-primary w-18px h-18px rounded-full flex justify-center items-center 
            absolute top-0 right-0 text-white text-xs font-normal transform translate-x-6px -translate-y-6px"
            >
              7
            </div>
          </div>
        ))}
        <div className="flex flex-row items-center h-full ml-22px">
          <div className="text-[#292929] text-sm font-medium">已有</div>
          <div className="text-primary text-sm font-medium">{data.length}</div>
          <div className="text-[#292929] text-sm font-medium">
            人与你取得联系
          </div>
        </div>
      </div>
      <div className="mt-27px">
        <Chatroom />
      </div>
    </div>
  );
}
