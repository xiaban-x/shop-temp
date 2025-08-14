"use client"

import { useEffect } from 'react';
import { useRouter} from 'next/navigation';
const CommunityRootPage: React.FC = () => {
    const router = useRouter();

    useEffect(() => {
        // 在组件加载完成后执行重定向
        const userLanguage = navigator.language;
        if(userLanguage.includes('zh')){
            router.push('/zh/community/homepage'); // 重定向到/zh/platform/homepage/page.tsx
        }
        else{
            router.push('/en/community/homepage'); // 重定向到/en/platform/homepage/page.tsx
        }
    }, [router]);

    return null; // 在重定向期间，不需要在这个组件中渲染任何内容，因此返回 null
};

export default CommunityRootPage;
