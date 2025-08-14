import Image from "next/image";

export interface DigitalGoodGroupItemProps {
  url: string;
  title: string;
  time: string;
  desc: string;
  star: number;
}

export const DigitalGoodGroupItemCard = (
  props: DigitalGoodGroupItemProps
) => {
  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < props.star; i++) {
      stars.push(
        <div className="flex items-center">
          <div key={i} className="w-14px h-14px ml-8px i-my-icons-star" />
        </div>
      );
    }
    return stars;
  };
  return (
    <div className="w-275px h-45px flex flex-row">
      <Image
        src={props.url}
        alt="Search"
        width={45} // 图片宽度
        height={45} // 图片高度
      />
      <div className="flex flex-col ml-8px">
        <div className="flex flex-row">
          <div className="w-112px text-[#292929] text-base font-normal">
            {props.title}
          </div>
          <div className="flex flex-row items-center w-100px">
            {renderStars()}
          </div>
        </div>
        <div className="flex flex-row">
          <div className="text-[#000] text-xs font-extralight">
            {props.time}
          </div>
          <div className="text-[#000] text-xs font-normal ml-8px">
            {props.desc}
          </div>
        </div>
      </div>
    </div>
  );
};
