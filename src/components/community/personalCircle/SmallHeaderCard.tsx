import Image from "next/image";

export const SmallHeaderCard = () => {
  return (
    <div className="flex flex-row bg-white w-83% h-64px items-center fixed z-99 mr-20px">
      <Image
        src={"/images/community/circle/CirclePic.png"}
        alt={"pic"}
        width={36}
        height={36}
        className={"w-36px h-36px ml-23px"}
      />
      <div className="text-zinc-800 text-2xl font-semibold font-['Inter'] ml-18px">
        新智元
      </div>

      <div className="flex flex-1 justify-end">
        <div className="w-[120px] h-8 rounded-[3px] border min-h-0 border-primary mr-25px flex items-center justify-center btn bg-white">
          <div className="text-orange-600 text-sm font-medium font-['PingFang SC']">
            圈子设置{" "}
          </div>
        </div>
      </div>
    </div>
  );
};
