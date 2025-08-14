import { useTranslations } from "next-intl";
import Image from "next/image";

export default function DemandCard() {
  
  const t = useTranslations("dashboard");

  return (
    <div className="w-250px h-110px shrink-0 bg-[#E8FFDD] flex flex-row justify-center items-center rounded-md">
      {/* 图标 */}
      <div className="w-61.269px h-54px">
        <Image
          src="/images/dashboard/home/glass part of pie chart.png"
          width={61.269} // 图片宽度
          height={54} // 图片高度
          alt="#"
        />
      </div>
      {/* 信息 */}
      <div className="flex flex-col ml-25.73px">
        <div className="w-56px h-18px text-gray-800 font-inter text-sm font-normal">
          {t("ReleaseDemand")}
        </div>
        <div className="w-56px h-18px text-gray-800 font-inter text-xl font-bold">
          2500
        </div>
      </div>
    </div>
  );
}
