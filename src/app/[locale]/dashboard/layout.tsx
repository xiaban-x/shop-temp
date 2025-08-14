// import { Inter } from "next/font/google";
import PlatformTitle from "@/components/common/PlatformTitle";
import DashboardSidebar from "@/components/dashboard/Sidebar";
import Breadcrumbs from "@/components/common/Breadcrumbs";

// const inter = Inter({ subsets: ["latin"] });
// @ts-ignore
export default function DashboardLayout({ children, params: { locale } }) {

  return (
    <html lang={locale} data-theme="myTheme">
      <body>
        <PlatformTitle />
        <div className="flex flex-col w-full h-full items-center mt-88px">
          {/* 面包屑 */}
          <div className="h-40px w-1212px">
            <Breadcrumbs />
          </div>

          {/* 主要内容 */}
          <div className="flex w-full h-full justify-center">
            <div className="flex flex-row w-1212px">
              {/* 侧边栏 */}
              <DashboardSidebar />

              {/* 右边内容 */}
              <div className="ml-18px w-1042px h-full">{children}</div>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
