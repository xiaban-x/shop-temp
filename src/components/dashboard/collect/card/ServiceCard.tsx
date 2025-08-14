import Image from "next/image";

export default function ServiceCard() {
  return (
    <div className="flex flex-row p-15px border-[#999] border-0.5px rounded-10px w-1042px h-100px">
      <Image
        src="/images/dashboard/collect/Rectangle 2860 2.png"
        alt="#"
        width={70} // 图片宽度
        height={70} // 图片高度
        className="w-70px h-70px"
      />

      {/* 信息 */}
      <div className="flex flex-col ml-15px">
        <div className="text-[#292929] text-base font-600 leading-38px">
          我会做网站 ui 设计、仪表板、移动 应用程序、UI UX 设计、UIUX 设计
        </div>
        <div className="flex flex-row">
          <div className="text-[#666] text-xs font-400 leading-24px">
            收藏时间： 2024-06-03 14:30
          </div>
          <div className="text-[#666] text-xs font-400 leading-24px ml-36px">
            对方信息： 英国 英语
          </div>
        </div>
      </div>

      {/* 删除按钮 */}
      <div className="flex justify-end items-center flex-1 h-full">
        <div className="w-38px h-38px bg-[#F1F1F1] rounded-full flex justify-center items-center">
            <button className="i-my-icons-delete w-20.118px h-20.118px"></button>
        </div>
      </div>
    </div>
  );
}
