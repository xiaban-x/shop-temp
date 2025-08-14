import Image from "next/image";

export const HiredServiceCard = () => {
  return (
    <div className="w-312px h-250px bg-[#922108] rounded-10px flex flex-col px-23px py-17px">
      <div className="w-full h-49px flex flex-row">
        <Image
          src="/images/dashboard/hire/hand with pen writing.png"
          alt="#"
          width={49} // 图片宽度
          height={49} // 图片高度
        />
        <div className="text-white text-lg font-semibold ml-10px pt-10px">
          已雇佣服务
        </div>
      </div>

      <div className="mt-18px text-white text-sm font-normal">
        暂时还未雇佣新的项目或服务
      </div>

      <div className="mt-50px">
        <button className="w-114px h-36px rounded-30px bg-white flex flex-row justify-center items-center">
          <div className="i-my-icons-hirered w-22px h-22px" />
          <div className="text-primary text-base font-extralight ml-3px">去雇佣</div>
        </button>
      </div>
    </div>
  );
};
