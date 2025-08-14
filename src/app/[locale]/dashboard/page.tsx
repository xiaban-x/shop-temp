import CollectCountCard from "@/components/dashboard/home/card/CollectCountCard";
import DemandCard from "@/components/dashboard/home/card/DemandCard";
import IncomeCard from "@/components/dashboard/home/card/IncomeCard";
import PersonalInfoCard from "@/components/dashboard/home/card/PersonalInfoCard";
import ProductCountCard from "@/components/dashboard/home/card/ProductCountCard";
import RecentIncome from "@/components/dashboard/home/card/RecentIncome";
import SalesCard from "@/components/dashboard/home/card/SalesCard";
import ProductSalesList from "@/components/dashboard/home/product/ProductSalesList";

export default function Dashboard() {

  return (
    <div className="flex flex-col">
      <div className="flex flex-row">
        <div className=" mr-7px">
          <ProductCountCard />
        </div>
        <div className=" mx-7px">
          <SalesCard />
        </div>
        <div className=" mx-7px">
          <DemandCard />
        </div>
        <div className=" ml-7px">
          <CollectCountCard />
        </div>
      </div>
      <div className="flex flex-row mt-11px">
        {/* 我的商品 */}
        <ProductSalesList />

        {/* 我的信息 */}
        <div className="flex flex-col ml-13px">
          {/* 头像 */}
          <PersonalInfoCard />

          {/* 我的收益 */}
          <div className=" my-15px">
            <IncomeCard />
          </div>

          {/* 近期收益 */}
          <RecentIncome />
        </div>
      </div>
    </div>
  );
}
