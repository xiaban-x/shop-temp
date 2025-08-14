import NumberFormatter from "../../../../../utils/Amount";
import { TransactionDetailsCard } from "./TransactionDetails";

export const WithdrawCard = (withdrawNumber: number, monthWithdrawNumber: number) => {
    const formatNumber = (number: number) => {
        return number.toLocaleString("en-US", {
          style: "decimal",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
      };
      return (
        <div className="w-337px h-116px bg-#fff border border-#dbdbdb rounded-3px flex flex-col pt-20px px-18px">
          {/* 头部信息 */}
          <div className="flex flex-row">
            <div className="w-20px h-20px">
              <div className="i-my-icons-withdraw w-full h-full" />
            </div>
            <div className="ml-11px text-lg font-600">提现</div>
            <div className="flex-1 flex justify-end items-center h-full">
              <TransactionDetailsCard />
            </div>
          </div>
    
          {/* 具体金额 */}
          <div className="flex flex-row mt-13px flex items-center">
            <div className="text-18px fw-600 leading-18px">
              -{NumberFormatter.format(withdrawNumber)}
            </div>
          </div>
    
          {/* 本月提现 */}
          <div className="flex flex-row mt-7px">
            <div className="text-xs font-normal">本月提现</div>
            <div className="text-xs font-medium ml-4px">
              -{NumberFormatter.format(monthWithdrawNumber)}
            </div>
          </div>
        </div>
      );
}