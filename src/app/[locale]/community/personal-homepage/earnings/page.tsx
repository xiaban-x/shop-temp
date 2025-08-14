"use client"
import {IncomeNumberCard} from "@/components/dashboard/income/card/IncomeNumberCard";
import {ExpenditureCard} from "@/components/dashboard/income/card/ExpenditureCard";
import {WithdrawCard} from "@/components/dashboard/income/card/WithdrawCard";
import RecentIncome from "@/components/dashboard/home/card/RecentIncome";
import ReactEcharts from "echarts-for-react";
import React, {useState} from "react";
import NumberOfFans from "@/components/community/personal-homepage/NumberOfFans";
import GeneralModal from "@/components/platform/other/GeneralModal";

const Page = () => {
    const option = {
        xAxis: {
            type: 'category',
            data: ['Mon','Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                data: [150,230, 224, 218, 135, 147, 260],
                type: 'line'
            }
        ]
    }
    return(
        <div className={"pb-40px mt-40px"}>
            <div className="flex flex-row w-full text-[#292929] ">
                <div>{IncomeNumberCard(415812.0, -7525.0)}</div>
                <div className="mx-16px">{ExpenditureCard(7011.0, 7525.0)}</div>
                <div>{WithdrawCard(5001.0, 7525.0)}</div>
            </div>
            <div className={"flex space-x-30px mt-26px"}>
                <RecentIncome/>
                <NumberOfFans/>
            </div>
            
        </div>
    )
}

export default Page