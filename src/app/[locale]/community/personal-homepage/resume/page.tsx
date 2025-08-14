"use client"

import React, {useEffect, useState} from "react";
import Image from "next/image";
import {DatePicker, InputGroup} from "rsuite";
import "rsuite/dist/rsuite-no-reset.min.css";

interface ProfessionalInformation {
    skill: string;
    profession: string;
    startTime: Date | undefined;
    endTime: Date | undefined;
    proficiency: string;
    technology_stack: string[];
    caseCovers: string[];
    introduce: string;
}

interface BaseInfo{
    name:string,
    location: string,
    language: string
}
const Page = () => {
    const [resumeCard,setResumeCard] = useState<string[] | null>()
    const [showResumeList,setShowResumeList] = useState<boolean>(resumeCard != null && resumeCard!.length!==0)
    const [countdown, setCountdown] = useState(3);

    const [step,setStep] = useState<number>(1)
    const [baseInfoFormData, setBaseInfoFormData] = useState({
        name: '',
        location: '',
        language: ''
    });
    const [baseInfos, setBaseInfos] = useState<BaseInfo[]>([baseInfoFormData]);
    const handleBaseInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setBaseInfoFormData({
            ...baseInfoFormData,
            [name]: value
        });
    };
    const handleBaseInfoSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(baseInfoFormData)
        setStep(3)
    };

    const handleBack = () => {
        setStep(step-1)
    };
    const [professionalInfoFormData, setProfessionalInfoFormData] = useState<ProfessionalInformation>({
        skill: '',
        profession: '',
        startTime: undefined,
        endTime: undefined,
        proficiency: "",
        technology_stack: [],
        caseCovers: [],
        introduce: ""
    });
    const [professionalInfos,setProfessionalInfos]= useState<ProfessionalInformation[]>([professionalInfoFormData])
    const handleProfessionalInfoChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>) => {
        const { name,value } = e.target;
        setProfessionalInfoFormData({
            ...professionalInfoFormData,
            [name]: value
        });
    };
    const handleProfessionalInfoSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (resumeCard !== null && resumeCard !== undefined) {
            setResumeCard(prevResumeCard => [...prevResumeCard!, professionalInfoFormData.skill]);
        } else {
            setResumeCard([professionalInfoFormData.skill]);
        }
        console.log(resumeCard)
        setIsFinishFillingIn(true);
    };

    const IconText = (icon:string,content:string) => {
        return(
            <div>
                <span className={icon}></span>
                <div className={"mt-10px w-154px"}>{content}</div>
            </div>
        )
    }
    const [images, setImages] = useState<string[]>([]);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files) {
            const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
            setImages((prevImages) => [...prevImages, ...newImages]);
        }
    };
    
    const [isFinishFillingIn, setIsFinishFillingIn] = useState(false);
    
    const continueToAdd = () => {
        setShowResumeList(false);
        setCountdown(3);
        setStep(1)
        setIsFinishFillingIn(false);
    }
    const NoResume = () => {
        return(
            <div className={"flex items-center mt-38px"}>
                {resumeCard!.map((content,index)=>(
                    <div key={index} className={"w-401px h-115px bg-#fff  pt-19px pl-21px pr-8px pb-14px"}>
                        <div className={"w-full flex justify-between items-center"}>
                            <div className={"w-59px h-24px bg-#ebebeb rounded-full flex items-center justify-center"}>简历{index+1}</div>
                            <span className={"w-4px h-16px i-my-icons-more"}></span>
                        </div>
                        <div className={"w-full truncate"}>{content}</div>
                    </div>
                ))}
                {
                    resumeCard!.length == 1 &&
                    <div className={"text-16px fw-500 ml-30px"}>
                        <button onClick={() => continueToAdd()} className={"text-primary"}>继续添加</button>
                        <span>简历，最多可支持2份简历</span>
                    </div>
                }
            </div>
        )
    }
    const AddResume = () => {
        const FinishFill = () => {
            useEffect(() => {
                const timer = setTimeout(() => {
                    if (countdown > 0) {
                        setCountdown(countdown - 1);
                    }
                    if(countdown === 0){
                        setShowResumeList(true);
                        setBaseInfos([baseInfoFormData])
                        setCountdown(3)
                        setProfessionalInfos([professionalInfoFormData])
                        setBaseInfoFormData({
                            name: '',
                            location: '',
                            language: ''
                        })
                        setProfessionalInfoFormData({
                            skill: '',
                            profession: '',
                            startTime: undefined,
                            endTime: undefined,
                            proficiency: "",
                            technology_stack: [],
                            caseCovers: [],
                            introduce: ""
                        })
                    }
                }, 1000);

                return () => clearTimeout(timer);
            }, [countdown]);
            return(
                <div className={"mr-70px mt-75px flex flex-col items-center"}>
                    <div>
                        <span className={"font-not-italic fw-600 lh-6.5"}>简历填写完成</span>
                        <span className={"w-20px h-20px i-my-icons-green_draw ml-10px"}></span>
                    </div>
                    <div className={"text-14px fw-500 mt-10px"}>
                        <span className={"text-#00ce78"}>{countdown}s</span>
                        <span className={"text-#666666"}>后自动返回</span>
                    </div>
                    <button className={"w-120px h-40px btn btn-xs text-16px fw-500 text-#666666 rounded-3px bg-transparent border border-#dbdbdb mt-52px"}
                        onClick={() => setCountdown(0)}
                    >返回</button>
                </div>
            )
        }
        return(
            <div>
                { isFinishFillingIn
                    ?
                    <FinishFill/>
                    :
                    <div className={"mt-36px"}>
                        {/*进程*/}
                        <div className={" text-14px"}>
                            <div className={"flex items-center space-x-7px"}>
                                <div className={"w-29px h-29px rounded-full bg-primary flex items-center justify-center text-#fff fw-600"}>1</div>
                                <div className={`w-65.5px border-t border-dashed ${step > 1 ? "border-primary" : "border-#D7D7D7"}`}></div>
                                <div className={`w-29px h-29px rounded-full flex items-center justify-center text-#fff text-14px fw-600 ${step > 1 ? " bg-primary" : "bg-#999"}`}>2</div>
                                <div className={`w-65.5px border-t border-dashed ${step > 2 ? "border-primary" : "border-#D7D7D7"}`}></div>
                                <div className={`w-29px h-29px rounded-full flex items-center justify-center text-#fff text-14px fw-600 ${step > 2 ? " bg-primary" : "bg-#999"}`}>3</div>
                            </div>
                            <div className={"flex items-center space-x-52px text-#999 mt-17px"}>
                                <div className={"text-primary"}>注意事项</div>
                                <div className={`${step > 1 ? "text-primary" : ""}`}>个人信息</div>
                                <div className={`${step > 2 ? "text-primary" : ""}`}>专业信息</div>
                            </div>
                        </div>
                        <div className={"mt-31px flex items-start text-14px text-#666666"}>
                            <Image src={"/images/community/personal-homepage/ResumeLeft.png"} alt={"pic"} width={295} height={435} />
                            <div>
                                {
                                    step === 1 &&
                                    <div className={"ml-56px"}>
                                        <div className={"text-#212121 text-4.5 font-not-italic fw-600 lh-6.5"}>只需要几步，就可完成简历的填写，方便你得到更多合作机会</div>
                                        <div className={"text-[#666] text-3.5 font-not-italic font-200 lh-normal mt-10px"}>认证并阅读以下条款，详细的简历很重要，以便于顾客更快速的了解你，与你达成合作</div>
                                        <div className={"flex space-x-79px mt-47px"}>
                                            {IconText("i-my-icons-professional_skill w-41px h-41px","详细描述您的专业技能，更快获得客户青睐")}
                                            {IconText("i-my-icons-degree_of_familiarity w-39px h-38px","你的技能熟练程度，也是我们关注点之一，我们希望真实填写")}
                                            {IconText("i-my-icons-personal_info_resume w-45.13px h-35px","创建你的个人资料时，确保无一的真实性，给客户带来信任感")}
                                        </div>
                                        <div className={"flex space-x-79px mt-32px"}>
                                            {IconText("i-my-icons-link_resume w-35px h-35px","与客户沟通中，支持你的案例链接发送，但杜绝与技能无关的链接信息")}
                                            {IconText("i-my-icons-confirm_info w-41px h-41px","在交易结算中，确保对方客户真实信息，再进行交易")}
                                            {IconText("i-my-icons-no_bad_information w-48px h-48px","平台禁止发布一切危害社会影响社会不良信息")}
                                        </div>
                                        <div className={"btn btn-primary btn-xs w-120px h-40px text-#fff text-16px fw-600 rounded-3px mt-30px"}
                                             onClick={() => setStep(2)}>继续</div>
                                    </div>
                                }
                                {
                                    step === 2 &&
                                    <div className={"ml-55px"}>
                                        <div className={"text-4.5 font-not-italic font-600 lh-6.5"}>个人信息填写</div>
                                        <div className={"text-[#666] font-Inter text-3.5 font-not-italic font-200 lh-normal mt-10px"}>将自己的才能发挥出来，并持续输出价值，真实的个人信息，增加彼此间的信任</div>
                                        <form onSubmit={handleBaseInfoSubmit} className={" mt-27px"}>
                                            <div className={"flex justify-end items-center"}>
                                                <label htmlFor="name"><span className={"text-primary"}>*</span>姓名</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    value={baseInfoFormData.name}
                                                    onChange={handleBaseInfoChange}
                                                    className={"w-509px h-40px bg-transparent border border-#D0D0D0 ml-15px rounded-3px pl-15px"}
                                                    placeholder={"输入自己的姓名/昵称"}
                                                    required
                                                />
                                            </div>
                                            <div className={"flex justify-end items-center mt-19px"}>
                                                <label htmlFor="location"><span className={"text-primary"}>*</span>所在地区/国家</label>
                                                <input
                                                    type="text"
                                                    id="location"
                                                    name="location"
                                                    value={baseInfoFormData.location}
                                                    onChange={handleBaseInfoChange}
                                                    className={"w-509px h-40px bg-transparent border border-#D0D0D0 ml-15px rounded-3px pl-15px"}
                                                    placeholder={"输入所在的城市"}
                                                    required
                                                />
                                            </div>
                                            <div className={"flex justify-end items-center mt-19px"}>
                                                <label htmlFor="language"><span className={"text-primary"}>*</span>我的语言</label>
                                                <input
                                                    type="text"
                                                    id="language"
                                                    name="language"
                                                    value={baseInfoFormData.language}
                                                    onChange={handleBaseInfoChange}
                                                    className={"w-509px h-40px bg-transparent border border-#D0D0D0 ml-15px rounded-3px pl-15px"}
                                                    placeholder={"选择自己的语言"}
                                                    required
                                                />
                                            </div>
                                            <div className={"mt-52px"}>
                                                <button type="button" onClick={handleBack} className={"btn btn-xs bg-transparent w-120px h-40px text-16px rounded-3px border-#DBDBDB fw-500 text-#66666"}>后退</button>
                                                <button type="submit" className={"btn btn-primary btn-xs w-120px h-40px text-16px rounded-3px text-#fff fw-600 ml-11px"}>继续</button>
                                            </div>
                                        </form>
                                    </div>
                                }
                                {
                                    step === 3 &&
                                    <div className={"ml-56px"}>
                                        <div className={"text-[#212121] font-Inter text-4.5 font-not-italic font-600 lh-6.5"}>专业信息填写</div>
                                        <div className={"w-546px text-[#666] font-Inter text-3.5 font-not-italic font-200 lh-normal"}>展示你的强项的时候到了，个人专业优势的具体表达，让他人知道你目前的获得的技能， 熟练程度，以及从事这个行业经验如何</div>
                                        <form className={"w-455px mt-27px"} onSubmit={handleProfessionalInfoSubmit}>
                                            <div className={"flex justify-end items-center"}>
                                                <label htmlFor="skill"><span className={"text-primary"}>*</span>技能名称</label>
                                                <textarea
                                                    id="skill"
                                                    name="skill"
                                                    value={professionalInfoFormData.skill}
                                                    onChange={handleProfessionalInfoChange}

                                                    className={"w-310px h-78px bg-transparent border border-#D0D0D0 ml-15px rounded-3px pl-15px pt-10px pr-14px pb-24px"}
                                                    placeholder={"我会什么，例如我会UI、UX设计等越详细越好"}
                                                    required
                                                />
                                            </div>
                                            <div className={"flex justify-end items-center mt-19px"}>
                                                <label htmlFor="profession"><span className={"text-primary"}>*</span>专业选择</label>
                                                <select
                                                    id="profession"
                                                    name="profession"
                                                    value={professionalInfoFormData.profession}
                                                    onChange={handleProfessionalInfoChange}
                                                    className={"w-310px h-40px bg-transparent border border-#D0D0D0 ml-15px rounded-3px pl-15px"}
                                                    required
                                                >
                                                    <option value="" disabled hidden>请选择专业</option>
                                                    <option value="编程">编程</option>
                                                    <option value="建模">建模</option>
                                                </select>
                                            </div>
                                            <div className={"flex justify-end items-center bg-#f9f9f9 mt-19px"}>
                                                <label htmlFor="startTime" className={"mr-15px"}><span className={"text-primary"}>*</span>我的语言</label>
                                                <InputGroup style={{ width: 310, height: 42, backgroundColor:"#F9F9F9" }}>
                                                    <DatePicker
                                                        format="yyyy-MM"
                                                        placeholder={"选择年月"}
                                                        size={"lg"}
                                                        value={professionalInfoFormData.startTime}
                                                        style={{ width: 136, height: 40, backgroundColor:"#F9F9F9"}}
                                                    />
                                                    <InputGroup.Addon>至</InputGroup.Addon>
                                                    <DatePicker
                                                        format="yyyy-MM"
                                                        placeholder={"选择年月"}
                                                        size={"lg"}
                                                        value={professionalInfoFormData.endTime}
                                                        style={{ width: 136,height: 40, backgroundColor:"#F9F9F9"}}
                                                    />
                                                </InputGroup>
                                            </div>
                                            <div className={"flex justify-end items-center mt-19px"}>
                                                <label htmlFor="proficiency"><span className={"text-primary"}>*</span>熟练程度</label>
                                                <select
                                                    id="proficiency"
                                                    name="proficiency"
                                                    value={professionalInfoFormData.proficiency}
                                                    onChange={handleProfessionalInfoChange}
                                                    className={"w-310px h-40px bg-transparent border border-#D0D0D0 ml-15px rounded-3px pl-15px"}
                                                    required
                                                >
                                                    <option value="" disabled hidden>请选择熟练程度</option>
                                                    <option value="初级">初级</option>
                                                    <option value="中级">中级</option>
                                                </select>
                                            </div>
                                            <div className={"flex justify-end items-center mt-19px"}>
                                                <label htmlFor="technology_stack"><span className={"text-primary"}>*</span>所会技能/技术栈</label>
                                                <input
                                                    type="text"
                                                    id="technology_stack"
                                                    name="technology_stack"
                                                    value={professionalInfoFormData.technology_stack}
                                                    onChange={handleProfessionalInfoChange}
                                                    className={"w-310px h-40px bg-transparent border border-#D0D0D0 ml-15px rounded-3px pl-15px"}
                                                    placeholder={"添加技能/技术栈"}
                                                    required
                                                />
                                            </div>
                                            <div className={"flex items-center mt-19px ml-43px"}>
                                                <label htmlFor="technology_stack">
                                                    <div className={"text-right"}>
                                                        <span className={"text-primary"}>*</span>
                                                        <span>案例封面</span>
                                                    </div>
                                                    <div className={"text-12px text-#999999 text-right"}>
                                                        <div>可放案例截图等</div>
                                                        <div>最低6张</div>
                                                    </div>
                                                </label>
                                                <div className="ml-19px flex">
                                                    <div className={"flex"}>
                                                        {images.map((image, index) => (
                                                            <Image key={index} src={image} alt={`Preview ${index}`} width={75} height={75} object-fit="contain" />
                                                        ))}
                                                    </div>
                                                    {images.length < 5 && (
                                                        <label htmlFor="upload-input" className={"border border-dashed border-#d0d0d0 w-75px h-75px flex items-center justify-center"}>
                                                            <span className={"i-my-icons-plus w-18px h-18px "}></span>
                                                        </label>
                                                    )}
                                                    <input
                                                        id="upload-input"
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageChange}
                                                        style={{ display: 'none' }}
                                                        multiple
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className={"flex justify-end items-center mt-19px"}>
                                                <label htmlFor="introduce"><span className={"text-primary"}>*</span>自我介绍</label>
                                                <textarea
                                                    id="introduce"
                                                    name="introduce"
                                                    value={professionalInfoFormData.introduce}
                                                    onChange={handleProfessionalInfoChange}
                                                    className={"w-310px h-78px bg-transparent border border-#D0D0D0 ml-15px rounded-3px pl-15px pt-10px pr-14px pb-24px"}
                                                    placeholder={"添加自我介绍"}
                                                    required
                                                />
                                            </div>
                                            <div className={"mt-52px"}>
                                                <button type="button" onClick={handleBack} className={"btn btn-xs bg-transparent w-120px h-40px text-16px rounded-3px border-#DBDBDB fw-500 text-#66666"}>后退</button>
                                                <button type="submit" className={"btn btn-primary btn-xs w-120px h-40px text-16px rounded-3px text-#fff fw-600 ml-11px"}>确认</button>
                                            </div>
                                        </form>
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                }
            </div>
        )
    }
    return(
        <div className={"pb-70px"}>
            {showResumeList ? NoResume() : AddResume()}
        </div>
    )
    
    
}

export default Page