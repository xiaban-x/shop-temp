import Image from "next/image";
import { useTranslations } from "next-intl";
import IntroduceNav from "@/components/seller/IntroduceNav";
export default function Page(){
    const u = useTranslations('seller');
    return(
        <div>
            <div className="flex  justify-center  sm:flex-row mt-90px">
                <div className="flex flex-col ">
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
                        <div className="flex items-center justify-center mb-50px"> <Image src="/images/seller/Vector 120.svg" width={75} height={0} alt={""} /> </div>
                        {/* <div className="w-75px h-0px shrink-0 "></div> */}
                        <div className="flex flex-col items-center justify-center">
                            <div className="flex shrink-0 relative">
                                <Image src="/images/seller/Ellipse 97.png" width={48} height={48} alt="Ellipse 97" />
                                <div className="absolute text-white text-8 left-15px">2</div>
                            </div>
                            <div className=" text-gray mt-20px text-20px leading-22px font-medium">
                                {u("part8title13")}
                            </div>
                        </div>
                        {/* <div className="flex items-center justify-center text-[#E1E1E1] mb-50px  w-75px h-0px">——</div> */}
                        <div className="flex items-center justify-center mb-50px"> <Image src="/images/seller/Vector 120.svg" width={75} height={0} alt={""} /> </div>
                        <div className="flex flex-col items-center justify-center">
                            <div className="flex shrink-0 relative">
                                <Image src="/images/seller/Ellipse 97.png" width={48} height={48} alt="Ellipse 97" />
                                <div className="absolute text-white text-8 left-15px">3</div>
                            </div>
                            <div className="text-gray mt-20px text-20px leading-22px font-medium">
                                {u("part8title14")}
                            </div>
                        </div>
                    </div>
                    <div className="w-full sm:w-auto text-40px  font-bold text-center md:text-left mt-45px leading-68px">{u("part8content11")}</div>
                    <div className="text-xl sm:text-2xl md:text-26px text-center md:text-left leading-35px font-medium">{u("part8content12")}</div>
                    <div className="text-[#666] font-light leading-26px sm:text-lg md:text-22px mt-47px text-center md:text-left">{u("part8title9")}</div>
                    <div className="text-[#666] font-light leading-26px sm:text-lg md:text-22px mt-26px text-center md:text-left">{u("part8title10")}</div>
                    <div className="text-[#666] font-light leading-26px sm:text-lg md:text-22px mt-26px text-center md:text-left">{u("part8title11")}</div>
                    <div className="mt-54px md:text-left">
                    <IntroduceNav buttonText={u("part8title15")} buttonStyle={"bg-primary text-white w-155px h-50px text-18px text-center  font-normal"} role={"settled"}></IntroduceNav>
                    </div>
                </div>
                <div className="rounded-15px ml-136px bg-primary mt-148px  sm:w-400px sm:h-470px lg:w-484px lg:h-554px flex sm:items-center sm:justify-center shrink-0">
                    <Image src="/images/seller/Woman thinking about a work task.png" width={380} height={456} alt="Woman thinking about a work task" />
                </div>
            </div>
        </div>
    )}