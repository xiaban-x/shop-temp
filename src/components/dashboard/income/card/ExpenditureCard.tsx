import NumberFormatter from "../../../../../utils/Amount";
import { TransactionDetailsCard } from "./TransactionDetails";

export const ExpenditureCard = (
  payoutNumber: number,
  monthPayoutNumber: number
) => {
  return (
    <div className="w-337px h-116px bg-#fff border border-#dbdbdb rounded-3px flex flex-col pt-20px px-18px">
      {/* 头部信息 */}
      <div className="flex flex-row">
        <div className="w-20px h-20px">
          <div className="i-my-icons-expenditur w-full h-full" />
        </div>
        <div className="ml-11px text-[#292929] text-lg font-600">支出</div>
        <div className="flex-1 flex justify-end items-center h-full">
          <TransactionDetailsCard />
        </div>
      </div>

      {/* 具体金额 */}
      <div className="flex flex-row mt-13px flex items-center">
        <div className=" text-18px fw-600 leading-18px">
          -{NumberFormatter.format(payoutNumber)}
        </div>
      </div>

      {/* 本月支出 */}
      <div className="flex flex-row mt-7px">
        <div className="text-[#292929] text-xs font-normal">本月消费</div>
        <div className="text-[#20D047] text-xs font-medium ml-4px">
          -{NumberFormatter.format(monthPayoutNumber)}
        </div>
      </div>
    </div>
  );
};
