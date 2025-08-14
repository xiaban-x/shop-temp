import { ServiceCommentItemCard } from "./ServiceCommentItemCard";

export const ServiceCommentCard = () => {
  const serviceCommentItemPropsList = [
    {
      name: "我的城市没有海",
      date: "2020.05.23",
      stars: 1,
      serviceContent: "软件开发",
      content:
        "你平时能积极参加体育锻炼和有益的文娱活动。但容易受到不良思想的影响,要提高自身的分析辨别能力",
      images: [
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
      ],
    },
    {
      name: "我的城市没有海",
      date: "2020.05.23",
      stars: 3,
      serviceContent: "软件开发",
      content:
        "你平时能积极参加体育锻炼和有益的文娱活动。但容易受到不良思想的影响,要提高自身的分析辨别能力",
      images: [
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
      ],
    },
    {
      name: "我的城市没有海",
      date: "2020.05.23",
      stars: 3,
      serviceContent: "软件开发",
      content:
        "你平时能积极参加体育锻炼和有益的文娱活动。但容易受到不良思想的影响,要提高自身的分析辨别能力",
      images: [
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
      ],
    },
    {
      name: "我的城市没有海",
      date: "2020.05.23",
      stars: 5,
      serviceContent: "软件开发",
      content:
        "你平时能积极参加体育锻炼和有益的文娱活动。但容易受到不良思想的影响,要提高自身的分析辨别能力",
      images: [
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
        "/images/dashboard/comment/Rectangle 2842 2.png",
      ],
    },
  ];
  return (
    <div className="flex flex-col w-full h-full  rounded-10px p-23px">
      <div className="flex flex-row w-full h-24px">
        <div className="text-black text-base font-normal">服务评价</div>
        <div className="flex flex-row ml-7px items-end">
          <div className="text-black text-xs font-extralight">共有</div>
          <div className="text-primary text-xs font-extralight">5120</div>
          <div className="text-black text-xs font-extralight">人点评</div>
        </div>
      </div>

      {/* 条件 */}
      <div className="flex flex-row w-full h-30px mt-32px">
        <div className="text-black text-sm font-extralight flex items-center">
          服务评价
        </div>
        <select
          name="serviceType"
          className="w-161px h-30px bg-[#F8F8F8] rounded-34px outline-0 ml-8px px-13px text-[#999] text-sm font-extralight"
        >
          <option value="0" hidden>
            选择评价类型
          </option>
          <option value="1">好评</option>
          <option value="2">中评</option>
          <option value="3">差评</option>
        </select>

        <div className="text-black text-sm font-extralight flex items-center ml47px">
          服务类型
        </div>
        <select
          name="commentType"
          className="w-161px h-30px bg-[#F8F8F8] rounded-34px outline-0 ml-8px px-13px text-[#999] text-sm font-extralight"
        >
          <option value="0" hidden>
            选择服务类型
          </option>
          <option value="1">好评</option>
          <option value="2">中评</option>
          <option value="3">差评</option>
        </select>
      </div>

      {/* 服务详情 */}
      <div className="flex flex-col h-475px overflow-y-auto mt-33px">
      {serviceCommentItemPropsList.map((item, index) => (
          <div
            key={index}
            className={`${index !== 0 ? "mt-40px" : ""}`}
          >
            {ServiceCommentItemCard(item)}
          </div>
        ))}
      </div>
    </div>
  );
};
