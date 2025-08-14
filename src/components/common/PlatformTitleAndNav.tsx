import NavSecondaryEncapsulation from "@/components/common/NavSecondaryEncapsulation";
import PlatformTitle from "@/components/common/PlatformTitle";

export default function PlatformTitleAndNav() {
    return (
        <div className={"w-full bg-base-100"}>
            <div className={"fixed z-102"}>
                <PlatformTitle></PlatformTitle>
            </div>
            <div className={"fixed top-80px bg-opacity-100 z-101 h-1px w-full border-[#D0D0D0] border-0.5px"}></div>
            <div
                className={"hidden md:flex w-full items-center justify-center fixed top-82px bg-opacity-100  bg-base-100 z-100"}>
                <NavSecondaryEncapsulation></NavSecondaryEncapsulation>
            </div>
        </div>
    )
}
