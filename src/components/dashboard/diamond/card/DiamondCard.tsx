import Image from "next/image";

export const DiamondCard = () => {
  return (
    <div className="flex flex-col w-718px h-250px bg-[#922108] rounded-10px px-23px py-17px">
      <div className="w-full h-48px flex flex-row">
        <Image
          src="/images/dashboard/home/hand with box.png"
          alt="#"
          width={48} // 图片宽度
          height={48} // 图片高度
        />
        <div className="text-white text-xl font-normal ml-10px pt-6px">
          定制服务
        </div>
        <div className="flex flex-1 justify-end items-center">
          <div className="i-my-icons-more2 w-6px h-26px"></div>
        </div>
      </div>

      <div className="flex flex-row mt-20px">
        {/* 服务需求 */}
        <div className="flex flex-col">
          <div className="text-white text-sm font-semibold">服务需求</div>
          <div className="bg-white w-328px h-106px mt-13px rounded-11px flex flex-col px-24px py-8px">
            <div className="h-10px flex flex-1 justify-start items-start text-xl font-bold">
              “
            </div>
            <div className="text-[#292929] text-sm font-normal">
              我需要设计一个响应式网站，网站上需要呈现
              我的产品跟产品参数，并且我希望设计师是福建本地的
            </div>
            <div className="h-10px flex-1 flex justify-end items-end text-xl font-bold">
              ”
            </div>
          </div>
        </div>
        {/* 其他需求 */}
        <div className="flex flex-col ml-12px">
          <div className="text-white text-sm font-semibold">其他需求</div>
          <div className="bg-white w-328px h-106px mt-13px rounded-11px flex flex-row justify-center items-center px-24px py-8px">
            <div className="h-34px bg-[#FFEFEC] flex flex-row justify-center items-center rounded-30px px-16px py-8px">
              <div className="i-my-icons-earchred"></div>
              <div className="text-primary text-sm font-normal">英语</div>
            </div>
            <div className="h-34px bg-[#FFEFEC] flex flex-row justify-center items-center rounded-30px px-16px py-8px ml-12px">
              <div className="i-my-icons-locationred"></div>
              <div className="text-primary text-sm font-normal">英国</div>
            </div>
            <div className="h-34px bg-[#FFEFEC] flex flex-row justify-center items-center rounded-30px px-16px py-8px ml-12px">
              <div className="text-primary text-sm font-normal">资深</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
