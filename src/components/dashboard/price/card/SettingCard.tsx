import Image from "next/image";

export const SettingCard = ({showDialog}: any) => {
  return (
    <div className="flex flex-col justify-center items-center bg-[#F8F8F8] w-1042px h-305px border-[#999] border-0.5px rounded-10px">
      <Image
        src="/images/dashboard/home/Pile of yellow coins.png"
        alt="Search"
        width={64} // 图片宽度
        height={68} // 图片高度
        className="w-64px h-68px"
      />
      <div className="text-[#292929] text-base font-400 flex flex-row mt-20px">
        还未设置会员定价标准，
        <button onClick={() => showDialog()} className="text-primary">去设置</button>
      </div>
    </div>
  );
}
