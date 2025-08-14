import { useState } from "react";
import { ProductItemCard, ProductProps } from "./ProductItemCard";

export const ThreeProduct = () => {
  const [propsList, setPropsList] = useState([
    {
      url: "/images/dashboard/price/man and woman working at table with laptop.png",
      name: "C4D插件，3DMAX插件",
      salesVolume: 75,
      ID: "25435510",
      increase: 28,
    },
    {
      url: "/images/dashboard/price/man and woman working at table with laptop.png",
      name: "C4D插件，3DMAX插件",
      salesVolume: 75,
      ID: "25435510",
      increase: 28,
    },
    {
      url: "/images/dashboard/price/man and woman working at table with laptop.png",
      name: "C4D插件，3DMAX插件",
      salesVolume: 75,
      ID: "25435510",
      increase: 28,
    },
  ]);

  return (
    <div className="flex flex-col w-510px h-286px border-0.5 border-[#999999] bg-white rounded-10px  px-17px py-4px">
      <div className="text-[#292929] text-base font-semibold leading-38px">
        数字商品销量前3名
      </div>
      <div className="text-[#666] text-xs font-normal leading-18px">
        单位: 个
      </div>

      {propsList.map((item, index) => (
        <div key={index} className="flex flex-col">
          <div className="my-10px">{ProductItemCard(item)}</div>
          {index !== 2 && <div className="h-1px bg-[#999] w-full" />}
        </div>
      ))}
    </div>
  );
};
