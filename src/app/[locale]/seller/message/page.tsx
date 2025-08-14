import Image from "next/image";
import { useTranslations } from "next-intl";
import Form from "@/components/seller/Form";
import ButtonCount from "@/components/seller/ButtonCount";
export default function Page() {
    const u = useTranslations('seller');
    return (
        <div className="bg-[#F5F5F5] h-1220px mt-90px">
            <div className="flex justify-center">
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
                    <div className="text-26px font-600 mt-30px mb-20px leading-35px font-medium"> {u("part8content13")}</div>

                    <div className="w-1000px h-814px bg-[#FFF] shrink-0 rounded-15px flex">
                        <div className="ml-43px">
                            <div className="text-20px font-500px mb-48px mt-39px">
                                {u("part8title16")}
                            </div>

                            <div><Form name1={u("part8title18")} name1ms={u("part8content14")} nickname1={u("part8title19")} nickname1ms={u("part8content15")} pic1={u("part8title20")} phone1={u("part8title21")} phone1ms={u("part8content16")} code1={u("part8title22")} cdoe1ms={u("part8content17")} submit1={u("part8title23")} code2={u("part8title17")}></Form></div>
                        </div>
                        {/* <div className="ml-14px mt-570px">
                            <ButtonCount code={u("part8title17")}></ButtonCount>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    )
}