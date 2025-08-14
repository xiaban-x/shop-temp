"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CircleDetailPage() {
    const router = useRouter()
    const pathname  = usePathname()
    useEffect(() => {
        router.push(`${pathname}/dynamic`)
    }, [router,pathname])
    
    return <div></div>
}