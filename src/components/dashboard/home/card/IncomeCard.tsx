import { useTranslations } from "next-intl";
import Image from "next/image";

export default function IncomeCard() {

  const t = useTranslations("dashboard");

  return (
    <div className="w-250px h-206px border-1 border-[#B9B9B9] rounded-10px flex flex-col items-center">
      {/* 头部信息 */}
      <div className="flex flex-row items-center justify-start w-full px-16px pt-19px">
        <div className="i-my-icons-myincome w-14px h-14px" />
        <div className="ml-2px text-sm">{t('MyIncome')}</div>
      </div>

      {/* 收益信息 */}
      <div className="flex flex-row flex-1 justify-center items-center">
        <div className="w-23px h-23px">
          <Image
            src="/images/dashboard/home/Yellow dollar coin.png"
            width={23} // 图片宽度
            height={23} // 图片高度
            alt="#"
          />
        </div>
        <div className="ml-2 text-2xl	 font-medium">26505.00</div>
      </div>
      <div className="w-201px h-39px mb-31px">
        <button className="btn btn-active btn-primary w-full h-full">
          <div className="text-sm	text-white font-extralight">{t('Withdraw')}</div>
        </button>
      </div>
    </div>
  );
}
