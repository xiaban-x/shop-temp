"use client"

import NumberFormatter from "../../../../../utils/Amount";

export interface TradeInfo {
  amount: number;
  productInfo: string;
  tradeType: string;
  tradeStatus: string;
  operation: string;
}

interface TradeTableProps {
  tradeInfoList: TradeInfo[];
}

export const TradeTable: React.FC<TradeTableProps> = ({ tradeInfoList }) => {
  return (
    <table className="w-full">
      <thead className="w-full h-25px rounded-5px pl-21px border-b-[#D6D6D6] border-b-1px pb-5px">
        <tr>
          <th className="flex justify-start items-center text-[#666] text-xs font-extralight leading-20xp">
            收/付款金额
          </th>
          <th className="w-1/4 text-start text-[#666] text-xs font-extralight leading-20xp">
            产品信息
          </th>
          <th className="w-1/4 text-start text-[#666] text-xs font-extralight leading-20xp">
            交易类型
          </th>
          <th className="w-1/4 text-start text-[#666] text-xs font-extralight leading-20xp">
            交易状态
          </th>
          <th className=" text-[#666] text-xs font-extralight leading-20xp">
            操作
          </th>
        </tr>
      </thead>

      <tbody>
        {tradeInfoList.map((TradeInfo, index) => (
          <tr key={index} className=" relative">
            <td className={`text-start h-76px text-sm font-400 ${parseInt(NumberFormatter.format(TradeInfo.amount)) >= 0 ? "text-[#FF5C38]" : " text-[#20DC49]"}`}>
              {(parseInt(NumberFormatter.format(TradeInfo.amount)) >= 0 ? "+" : "") + NumberFormatter.format(TradeInfo.amount)}
            </td>
            <td className="text-start h-76px text-[#292929] text-sm font-400">
              {TradeInfo.productInfo}
            </td>
            <td className="text-start h-76px text-[#292929] text-sm font-400">
              {TradeInfo.tradeType}
            </td>
            <td className="text-start h-76px text-[#292929] text-sm font-400">
              {TradeInfo.tradeStatus}
            </td>
            <td className="text-center h-76px text-[#292929] text-sm font-400">
              <button className="text-primary text-sm font-normal">删除</button>
            </td>
            <div className="bg-[#D6D6D6] absolute left-0 bottom-0px h-1px w-full" />
          </tr>
        ))}
      </tbody>
    </table>
  );
};
