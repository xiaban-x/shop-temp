import Image from "next/image";
import DetailedDescription from "@/components/platform/personnal/DetailedDescription";
import SkillTags from "@/components/platform/personnal/SkillTags";

const Page = () => {
    return (
        <div className={"flex justify-center items-center pb-100px mt-43px"}>
            <div className={"flex xl:w-1400px"}>
                {/*左边部分*/}
                <div>
                    {/*头像部分*/}
                    <div className={"flex mb-49px"}>
                        <div><Image src={"/images/platform/model/Avatar.png"} alt={"avatar"} width={67} height={67} /></div>
                        <div className={"bg-black btn w-313px h-67px rounded-full ml-21px text-16px fw-600 text-base-100 flex justify-between pl-39px pr-24px"}>
                            <span>Hi,Diana Kemmer</span>
                            <span className={"i-my-icons-more w-3px h-15px"}></span>
                        </div>
                    </div>
                    <div className={"space-y-14px"}>
                    {/*个人资料*/}
                        <div className={"p-24px rounded-20px border-[#B9CDD7] border-1px"}>
                            <div className={"pb-25px"}>个人资料</div>
                            {/*三个选择框选择*/}
                            <div className={"flex flex-col justify-center space-y-5px"}>
                                <button className={"btn btn-lg rounded-full w-353px h-67px flex justify-between items-center"}>
                                    {/*图标和文字*/}
                                    <div className={"flex justify-center items-center"}>
                                        {/*图标*/}
                                        <span className={"bg-base-100 rounded-full w-40px h-40px flex justify-center items-center"}>
                                            <i className={"i-my-icons-earth"}></i>
                                        </span>
                                        {/*文字*/}
                                        <div className={"flex flex-col items-start ml-13px"}>
                                            <div>English</div>
                                            <div className={"text-12px text-[#999] fw-100 mt-5px"}>我会的语言，擅长的语言</div>
                                        </div>
                                    </div>
                                    {/*箭头*/}
                                    <div>{'>'}</div>
                                </button>
                                <button className={"btn btn-lg rounded-full w-353px h-67px flex justify-between items-center"}>
                                    {/*图标和文字*/}
                                    <div className={"flex justify-center items-center"}>
                                        {/*图标*/}
                                            <i className={"i-my-icons-address w-40px h-40px m0"}></i>
                                        {/*文字*/}
                                        <div className={"flex flex-col items-start ml-13px"}>
                                            <div>中国大陆</div>
                                            <div className={"text-12px text-[#999] fw-100 mt-5px"}>我所在的地区</div>
                                        </div>
                                    </div>
                                    {/*箭头*/}
                                    <div>{'>'}</div>
                                </button>
                                <button className={"btn btn-lg rounded-full w-353px h-67px flex justify-between items-center"}>
                                    {/*图标和文字*/}
                                    <div className={"flex justify-center items-center"}>
                                        {/*图标*/}
                                            <i className={"i-my-icons-profession w-40px h-40px m0"}></i>
                                        {/*文字*/}
                                        <div className={"flex flex-col items-start ml-13px"}>
                                            <div>Java开发</div>
                                            <div className={"text-12px text-[#999] fw-100 mt-5px"}>我的职业</div>
                                        </div>
                                    </div>
                                    {/*箭头*/}
                                    <div>{'>'}</div>
                                </button>
                            </div>
                        </div>
                        {/*详细描述*/}
                        <div className={"p-24px rounded-20px border-[#B9CDD7] border-1px"}>
                            <DetailedDescription></DetailedDescription>
                        </div>
                        {/*技能标签*/}
                        <div className={"w-401px p-24px pr-10px rounded-20px border-[#B9CDD7] border-1px"}>
                            <SkillTags></SkillTags>
                        </div>
                    </div>
                </div>
                {/*右边部分*/}
                <div className={"w-full h-370px ml-55px rounded-20px bg-[#F3F5F6] flex justify-between pt-66px pr-78px pb-66px pl-73px"}>
                    {/*左侧文字部分*/}
                    <div>
                        <div className={"text-30px fw-600"}>成为商家</div>
                        <div className={"mt-27px mb-14px text-18px"}>更快让你的商品获得变现</div>
                        <div className={"text-18px"}>
                            <span>已有</span>
                            <span className={"text-primary"}>25021</span>
                            <span>成为商家</span>
                        </div>
                        <div className={"btn btn-xs bg-primary rounded-full w-169px h-50px text-20px text-base-100 fw-500 mt-55px"}>成为商家</div>
                    </div>
                    <div>
                        <Image src={"/images/platform/personal/BecomeMerchant.png"} alt={"become merchant"} width={326} height={238}></Image>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Page
