"use client"

import { ExpenditureCard } from "@/components/dashboard/income/card/ExpenditureCard";
import { IncomeNumberCard } from "@/components/dashboard/income/card/IncomeNumberCard";
import { ThreeProduct } from "@/components/dashboard/income/card/ThreeProduct";
import {
  TradeInfo,
  TradeTable,
} from "@/components/dashboard/income/card/TradeTable";
import { WeekIncomeCard } from "@/components/dashboard/income/card/WeekIncomeCard";
import { WithdrawCard } from "@/components/dashboard/income/card/WithdrawCard";

export default function DashboardIncome() {
  const tradeInfoList: TradeInfo[] = [
    {
      amount: 100,
      productInfo: "Product 1",
      tradeType: "Buy",
      tradeStatus: "Completed",
      operation: "View",
    },
    {
      amount: -200,
      productInfo: "Product 2",
      tradeType: "Sell",
      tradeStatus: "Pending",
      operation: "Edit",
    },
  ];

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row w-full">
        <div>{IncomeNumberCard(415812.0, -7525.0)}</div>
        <div className="mx-16px">{ExpenditureCard(7011.0, 7525.0)}</div>
        <div>{WithdrawCard(5001.0, 7525.0)}</div>
      </div>
      <div className="flex flex-row w-full mt-22px">
        <div><WeekIncomeCard></WeekIncomeCard></div>
        <div className="ml-22px">{ThreeProduct()}</div>
      </div>

      <div className="text-[#292929] text-base font-semibold leading-38px mt-20px">
        交易中心
      </div>

      <div className="w-full mt-10px">
        <TradeTable tradeInfoList={tradeInfoList} />
      </div>
      <button className="flex justify-end flex-row mt-16px">
        <div className="text-[#292929] text-sm font-normal">更多明细</div>
        <div className="w-5px h-full flex justify-center items-center ml-9.5px">
          <div className="text-[#292929] text-sm font-normal i-my-icons-rightarrow" />
        </div>
      </button>
    </div>
  );
}
