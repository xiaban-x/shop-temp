import { useTranslations } from "next-intl";
import Image from "next/image";

export default function SalesCard() {
  
  const t = useTranslations("dashboard");
  
  return (
    <div className="w-250px h-110px shrink-0 bg-[#FFF8DD] flex flex-row justify-center items-center rounded-md">
      {/* 图标 */}
      <div className="w-53.831px h-66px">
        <Image
          src="/images/dashboard/home/side view bitcoin.png"
          width={53.831} // 图片宽度
          height={66} // 图片高度
          alt="#"
        />
      </div>
      {/* 信息 */}
      <div className="flex flex-col ml-23.46px">
        <div className="w-56px h-18px text-gray-800 font-inter text-sm font-normal">
          {t('Sales')}
        </div>
        <div className="w-56px h-18px text-gray-800 font-inter text-xl font-bold">
          2500
        </div>
      </div>
    </div>
  );
}
