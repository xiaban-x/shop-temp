import React from "react";
import LeftNav from "@/components/community/common/LeftNav";
import TopStatusBar from "@/components/community/common/TopStatusBar";

export default function modelLayout({children}:any) {
    return ( 
        <div className={"w-full h-full bg-#EBEDF0"}>
            {/*顶部状态栏*/}
            <TopStatusBar></TopStatusBar>
            <div className={"flex w-full h-full"}>
                <div>
                    {/*左侧导航栏推荐*/}
                    <LeftNav></LeftNav>
                </div>
                <div className={" bg-#EBEDF0 h-full w-full"}>
                    <div className={"pl-70px pt-40px bg-#EBEDF0"}>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
