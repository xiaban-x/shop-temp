// import { Inter } from "next/font/google";
import PlatformTitleAndNav from "@/components/common/PlatformTitleAndNav";

// const inter = Inter({ subsets: ["latin"] });
// @ts-ignore
export default function platformLayout({ children, params: { locale } }) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return (
    <html lang={locale} data-theme="myTheme">
      <body>
        <div className={"w-full"}>
          <PlatformTitleAndNav></PlatformTitleAndNav>
          {children}
        </div>
      </body>
    </html>
  );
}
