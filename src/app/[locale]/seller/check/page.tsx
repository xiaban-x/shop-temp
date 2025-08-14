import Image from "next/image";
import { useTranslations } from "next-intl";
import IntroduceNav from "@/components/seller/IntroduceNav";
export default function Page() {
    const u = useTranslations('seller');
    return (
        <div className="">
            <div className="bg-[#F5F5F5] mt-90px h-940px flex justify-center">
                <div className="">
            
                    
                <div className="flex items-center  mt-78px">
                        <div className="flex flex-col ">
                            <div className="flex shrink-0 relative">
                                <Image src="/images/seller/Ellipse 96.png" width={48} height={48} alt="Ellipse 96" />
                                <div className="absolute text-white text-8 left-15px">1</div>
                            </div>
                            <div className="mt-20px text-20px leading-22px font-medium ">
                                {u("part8title12")}
                            </div>
                        </div>
                        {/* <div className="flex items-center justify-center text-[#E1E1E1] mb-50px  w-75px h-0px">——</div> */}
                        <div className="flex items-center justify-center mb-50px"> <Image src="/images/seller/Vector 120(1).svg" width={75} height={0} alt={""} /> </div>
                        {/* <div className="w-75px h-0px shrink-0 "></div> */}
                        <div className="flex flex-col items-center justify-center">
                            <div className="flex shrink-0 relative">
                                <Image src="/images/seller/Ellipse 96.png" width={48} height={48} alt="Ellipse 96" />
                                <div className="absolute text-white text-8 left-15px">2</div>
                            </div>
                            <div className=" mt-20px text-20px leading-22px font-medium">
                                {u("part8title13")}
                            </div>
                        </div>
                        {/* <div className="flex items-center justify-center text-[#E1E1E1] mb-50px  w-75px h-0px">——</div> */}
                        <div className="flex items-center justify-center mb-50px"> <Image src="/images/seller/Vector 120(1).svg" width={75} height={0} alt={""} /> </div>
                        <div className="flex flex-col items-center justify-center">
                            <div className="flex shrink-0 relative">
                                <Image src="/images/seller/Ellipse 96.png" width={48} height={48} alt="Ellipse 96" />
                                <div className="absolute text-white text-8 left-15px">3</div>
                            </div>
                            <div className=" mt-20px text-20px leading-22px font-medium">
                                {u("part8title14")}
                            </div>
                        </div>
                    </div>

                    <div className="w-1000px h-420px bg-[#FFF] shrink-0 rounded-15px mt-50px ">
                        <div className="text-20px text-[#FF5C38] flex items-center p-2%">
                            <div><Image src="/images/seller/KHCFDC_提示 1.png" width={20} height={20} alt="KHCFDC_提示 1" className="shrink-0" /></div>
                            <div>{u("part8content18")}</div>
                        </div>
                        <div className="flex flex-col items-center justify-center mt-67px">
                            <div><Image src="/images/seller/Group 610.png" width={90} height={90} alt="Group 610" className="shrink-0 " /></div>
                            <div><IntroduceNav buttonText={u("part8title24")} buttonStyle={"rounded-5px b-solid b-1px b-[#DCDCDC] shrink-0 text-16px text-[#999] leading-35px w-103px mt-83px"} role={"check"}></IntroduceNav></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}