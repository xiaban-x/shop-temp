import Image from "next/image";

export interface CollectCardProps {
  title: string;
  url: string;
}

export const ProductCard: React.FC<CollectCardProps>=({title, url}) => {
  return (
    <div className="flex flex-col w-236px h-340px bg-white border-[#999] border-0.5 rounded-10px p-25px">
      <div className="mt-5px text-[#292929] text-base font-600">
        {title}
      </div>
      <Image
        src={url}
        alt="Search"
        width={185} // 图片宽度
        height={235} // 图片高度
        className="mt25px"
      />
    </div>
  );
}
