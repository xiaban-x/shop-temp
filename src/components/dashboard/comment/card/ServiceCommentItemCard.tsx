import Image from "next/image";

export interface ServiceCommentItemProps{
  name: string;
  date: string;
  stars: number;
  serviceContent: string;
  content: string;
  images: string[];
}

export const ServiceCommentItemCard = (props: ServiceCommentItemProps) => {
  const images = [
    "/images/dashboard/comment/Rectangle 2842 2.png",
    "/images/dashboard/comment/Rectangle 2842 2.png",
    "/images/dashboard/comment/Rectangle 2842 2.png",
    "/images/dashboard/comment/Rectangle 2842 2.png",
  ];

  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < props.stars; i++) {
      stars.push(
        <div className="flex items-center">
          <div key={i} className="w-14px h-14px ml-8px i-my-icons-star" />
        </div>
      );
    }
    return stars;
  };

  return (
    <div className="flex flex-col w-full">
      {/* 基本信息 */}
      <div className="flex flex-row">
        <Image
          src="/images/dashboard/comment/Rectangle 2842 2.png"
          alt="#"
          width={60} // 图片宽度
          height={60} // 图片高度
        />
        <div className="flex flex-col ml-11px justify-center">
          <div className="text-[#292929] text-base font-normal">
            我的城市没有海
          </div>
          <div className="text-[#666] text-xs font-extralight mt-4px">
            2020.05.23
          </div>
        </div>

        <div className="flex flex-row items-center ml-13px mb-20px">
          {/* 评分 */}
          <div className="flex flex-row w-max items-center w-100px">
            {renderStars()}
          </div>

          <button className="text-primary ml-37px text-sm font-normal">回复Ta</button>

          <button className="text-primary ml-28px text-sm font-normal">
            删除此评论
          </button>
        </div>
      </div>

      {/* detail */}
      <div className="flex flex-row mt-17px">
        <div className="text-[#292929] text-sm font-normal">服务内容：</div>
        <div className="text-primary text-sm font-normal">软件开发</div>
      </div>

      <div className="w-full text-[#292929] text-sm font-normal mt-12px">
        你平时能积极参加体育锻炼和有益的文娱活动。但容易受到不良思想的影响,要提高自身的分析辨别能力
      </div>

      <div className="flex flex-row flex-wrap w-full h-50px mt-10px">
        {images.map((image, index) => (
          <Image
            key={index}
            src={image}
            alt="#"
            width={50} // 图片宽度
            height={50} // 图片高度
            className={`w-50px h-50px ${index !== 0 ? "ml-8px" : ""}`}
          />
        ))}
      </div>
    </div>
  );
};
