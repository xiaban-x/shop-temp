import { useTranslations } from "next-intl";
import Image from "next/image";

export default function ProductCountCard() {
  
  const t = useTranslations("dashboard");
  
  return (
    <div className="w-250px h-110px shrink-0 bg-[#FFEDE9] flex flex-row justify-center items-center rounded-md">
      {/* 图标 */}
      <div className="w-71.739px h-44px">
        <Image
          src="/images/dashboard/home/smooth futuristic floral bead.png"
          width={71.739} // 图片宽度
          height={44} // 图片高度
          alt="#"
        />
      </div>
      {/* 信息 */}
      <div className="flex flex-col ml-22.26px">
        <div className="w-56px h-18px text-gray-800 font-inter text-sm font-normal">
          {t("MyProduct")}
        </div>
        <div className="w-56px h-18px text-gray-800 font-inter text-xl font-bold">
          2500
        </div>
      </div>
    </div>
  );
}
