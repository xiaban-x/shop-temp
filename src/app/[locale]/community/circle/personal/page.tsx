"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Personal() {
    const router = useRouter()
    const pathname  = usePathname()
    useEffect(() => {
        router.push(`${pathname}/course`)
    }, [router,pathname])
    
    return <div></div>
}