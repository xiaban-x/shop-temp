import { usePathname, useRouter } from "next/navigation";

export function useNavigation() {
    const router = useRouter();
    const pathname = usePathname()

    const handlePush =(start: number, end: number, addUrl: string) => {
        console.log(pathname);
        const path = pathname.split("/") as string[]
        const url = path.slice(start, end).join("/")
        
        router.push(url + addUrl);
    }

    return { router, pathname, handlePush };
}

// 跳转路径，
export default useNavigation
