import Image from "next/image";
import NumberFormatter from "../../../../../utils/Amount";

export interface ProductProps {
  name: string;
  url: string;
  salesVolume: number;
  ID: string;
  increase: number;
}

export const ProductItemCard = (props: ProductProps) => {
  return (
    <div className="w-440px h-50px flex flex-row">
      <Image
        src={props.url}
        alt="Search"
        width={50} // 图片宽度
        height={50} // 图片高度
        className="w-50px h-50px rounded-full"
      />
      <div className="flex flex-col ml-10px">
        <div className="text-black text-base font-normal">{props.name}</div>
        <div className="flex flex-row">
          <div className="text-primary text-xs font-normal leading-18px">
            销量：{props.salesVolume}
          </div>
          <div className="ml-24px text-[#999] text-xs font-normal">
            ID {props.ID}
          </div>
        </div>
      </div>
      <div className="flex flex-1 justify-end items-center">
        <div className="text-primary text-xl font-medium">
          +{NumberFormatter.format(props.increase)}
        </div>
      </div>
    </div>
  );
};
