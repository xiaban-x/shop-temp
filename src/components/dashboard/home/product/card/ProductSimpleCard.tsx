import { useTranslations } from "next-intl";
import Image from "next/image";

export default function ProductSimpleCard() {
  return (
    <div className="w-full h-131px py-24px">
      <div className="pr-21px flex flex-row items-center">
        {/* 商品图片 */}
        <div className="w-129px h-83px bg-white rounded-15px">
          <Image
            src="/images/dashboard/home/Rectangle 2781.png"
            width={129} // 图片宽度
            height={83} // 图片高度
            alt="#"
          />
        </div>

        {/* 商品信息 */}
        <div className="flex flex-col justify-center ml-18px">
          <div className="text-base	font-semibold">
            3D数字商品，3D数字商品，3D数字商品，3D数字商品
          </div>
          <div className="flex flex-row mt-13px">
            <div className="text-[#FF5C38] text-sm font-semibold">2852.00</div>
            <div className="text-[#292929] text-sm font-normal ml-26px">
              2023.10.27
            </div>
          </div>
        </div>

        <div className="flex flex-1 justify-end">
          <div className="flex flex-col w-62px h-54px bg-[#FFEEEA] border-[#FF5C38] border-0.5px rounded-5px p-6px">
            <div className="text-[#292929] text-xs font-blod">销量</div>
            <div className="text-[#FF5C38] text-base font-semibold mt-1px">
              52210
            </div>
          </div>
        </div>
      </div>

      <div className="i-my-icons-line w-700px h-6px"></div>
    </div>
  );
}
