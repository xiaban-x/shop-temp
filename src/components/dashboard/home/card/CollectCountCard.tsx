import { useTranslations } from "next-intl";
import Image from "next/image";

export default function CollectCountCard() {
  const t = useTranslations("dashboard");

  return (
    <div className="w-250px h-110px shrink-0 bg-[#DDEFFF] flex flex-row justify-center items-center rounded-md">
      {/* 图标 */}
      <div className="w-61px h-61px">
        <Image
          src="/images/dashboard/home/trust.png"
          width={61} // 图片宽度
          height={61} // 图片高度
          alt="#"
        />
      </div>
      {/* 信息 */}
      <div className="flex flex-col ml-25px">
        <div className="w-56px h-18px text-gray-800 font-inter text-sm font-normal">
          {t("MyCollection")}
        </div>
        <div className="w-56px h-18px text-gray-800 font-inter text-xl font-bold">
          2500
        </div>
      </div>
    </div>
  );
}
