import { Inter } from "next/font/google";
import PlatformTitleAndNav from "@/components/common/PlatformTitleAndNav";
import PlatformTitle from "@/components/common/PlatformTitle";

import React from "react";

interface PlatformLayoutProps {
  children: React.ReactNode;
  params: {
    locale: string;
  };
}

export default function PlatformLayout({
  children,
  params: { locale },
}: PlatformLayoutProps) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return (
    <html lang={locale} data-theme="myTheme">
      <body>
        <div className="h-120px">
          <PlatformTitle />
        </div>
        {children}
      </body>
    </html>
  );
}
