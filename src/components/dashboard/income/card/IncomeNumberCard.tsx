import NumberFormatter from "../../../../../utils/Amount";
import { TransactionDetailsCard } from "./TransactionDetails";
import GeneralModal from "@/components/platform/other/GeneralModal";
import React, {useState} from "react";

export const IncomeNumberCard = (
  incomeNumber: number,
  monthIncomeNumber: number
) => {
  // 可能不需要
  const newIncomeNumber = NumberFormatter.format(incomeNumber);
  const newMonthIncomeNumber = NumberFormatter.format(monthIncomeNumber);
  const [showWithdraw,setShowWithdraw] = useState<boolean>(false);
  const [showFinishDraw, setShowFinishDraw] = useState<boolean>(false);
  
  const handleWithdraw = () => {
      setShowWithdraw(false)
      setShowFinishDraw(true)
  }
  return (
    <div className="w-337px h-116px bg-#fff border border-#dbdbdb rounded-3px flex flex-col pt-20px px-18px">
      {/* 头部信息 */}
      <div className="flex flex-row items-center">
          <div className="i-my-icons-income w-20px h-20px" />
        <div className="ml-11px font-600">收入</div>
        <div className="flex-1 flex justify-end items-center h-full">
          <TransactionDetailsCard />
        </div>
      </div>

      {/* 具体金额 */}
      <div className="flex flex-row mt-10px flex items-center justify-between">
        <div className=" text-18px fw-600 leading-18px">
          {(parseInt(newIncomeNumber) >= 0 ? "+" : "") + newIncomeNumber}
        </div>
        <button className="w-76px h-24px btn btn-primary btn-xs rounded-full text-white text-xs font-normal"
                onClick={() => setShowWithdraw(true)}>
          立即提现
        </button>
      </div>

      {/* 本月收入 */}
      <div className="flex flex-row mt-7px">
        <div className="text-[#292929] text-xs font-normal">本月收入</div>
        <div className="text-primary text-xs font-medium ml-4px">
          {(parseInt(newMonthIncomeNumber) >= 0 ? "+" : "") +
            newMonthIncomeNumber}
        </div>
      </div>
        <GeneralModal isOpen={showWithdraw} type={3}>
            <div className={"pt-24px px-31px pb-40px"}>
                <div>
                    <span className={"text-[#000] text-4 font-not-italic font-500 lh-normal"}>默认提现到</span>
                    <span className={"w-19px h-19px i-my-icons-wechat ml-5px"}></span>
                </div>
                <div className={"text-[#292929] text-3 font-not-italic font-400 lh-normal mt-12px"}>可提现金额：￥6246.00</div>
                <div className={"text-[#000] text-5 font-not-italic font-500 lh-normal mt-34px"}>输入提现金额</div>
                <div className={"border-b border-#e6e6e6 pb-2px"}>
                    <span className={"text-[#000] text-6 font-not-italic font-600 lh-normal focus:border-none"}>￥</span>
                    <input type="text" className={"w-300px ml-6px border-transparent"} />
                    <button className={'text-primary text-14px fw-500'}>全部提现</button>
                </div>
                <div className={"w-full flex justify-end mt-45px"}>
                    <button className={"w-95px h-24px btn btn-xs border-primary text-12px fw-500 bg-transparent text-primary rounded-full"}
                            onClick={() => setShowWithdraw(false)}>取消</button>
                    <button className={"w-95px h-24px btn btn-xs btn-primary text-12px fw-500 text-#fff ml-11px rounded-full"}
                            onClick={() => handleWithdraw()}>确认</button>
                </div>
            </div>
        </GeneralModal>
        <GeneralModal isOpen={showFinishDraw} type={3}>
            <div className={"flex flex-col items-center"}>
                <div className={"mt-74px"}>
                    <span className={"w-19px h-19px i-my-icons-green_draw"}></span>
                    <span className={"fw-500 text-#000 ml-9px"}>提现成功</span>
                </div>
                <div className={"text-#666 text-12px mt-15px"}>提现金额：￥6246.00</div>
                <div className={"w-95px h-24px mt-64px btn btn-xs bg-transparent border-primary text-primary text-12px fw-500 rounded-full"}
                     onClick={() => setShowFinishDraw(false)}>返回</div>
            </div>
        </GeneralModal>
    </div>
  );
};
