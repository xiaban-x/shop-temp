"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function DashboardResume() {
  const [step, setStep] = useState(1);

  // 定义地址下拉框选中的值的状态
  const [selectedAddr, setSelectedAddr] = useState("");

  const SkillLabel = useRef(null);

  const [labelInput, setLabelInput] = useState("");
  const [labelList, setLabelList] = useState<string[]>([]);

  const addLabel = () => {
    if (labelInput === "") return;
    setLabelList([...labelList, labelInput]);
    setLabelInput("")
    closeDialog();
  };
  
  const cancelhandle = () => {
    setLabelInput("")
    closeDialog();
  };

  const removeLabel = (indexToRemove: number) => {
    // 使用filter创建一个新的标签列表，排除指定索引的元素
    const updatedLabelList = labelList.filter(
      (_, index) => index !== indexToRemove
    );

    // 在这里可能需要更新状态，以便组件重新渲染
    setLabelList(updatedLabelList);
  };

  const openDialog = () => {
    const modal: any = SkillLabel.current;
    modal.showModal();
  };

  const closeDialog = () => {
    const modal: any = SkillLabel.current;
    modal.close();
  };

  // 定义下拉框选项的列表
  const addrOptions = [
    { value: "广州", label: "广州" },
    { value: "深圳", label: "深圳" },
    { value: "东莞", label: "东莞" },
  ];

  // 处理地址下拉框值变化事件
  const handleAddrSelectChange = (e: any) => {
    setSelectedAddr(e.target.value);
  };

  // 定义语言下拉框选中的值的状态
  const [selectedLanguage, setSelectedLanguage] = useState("");

  // 定义下拉框选项的列表
  const languages = [
    { value: "英语", label: "英语" },
    { value: "中文", label: "中文" },
  ];

  // 处理地址下拉框值变化事件
  const handleLanguageSelectChange = (e: any) => {
    setSelectedLanguage(e.target.value);
  };

  const skills = [
    { value: "互联网", label: "互联网" },
    { value: "金融", label: "金融" },
  ];

  const majors = [
    { value: "计算机", label: "计算机" },
    { value: "自动化", label: "自动化" },
  ];

  return (
    <>
      <div className="flex flex-col w-1042px h-827px">
        {/* 头部标语 */}
        <div className="w-1042px h-200px rounded-10px relative">
          <div className="absolute flex justify-center items-center h-full w-full text-white text-2xl">
            {step === 1
              ? "将自己的才能发挥出来，并持续输出价值"
              : "简历的填写以便于我们更快找到你"}
          </div>
          <Image
            src={
              step === 1
                ? "/images/dashboard/resume/Rectangle 279.png"
                : "/images/dashboard/resume/Rectangle 279 2.png"
            }
            alt="#"
            width={1042} // 图片宽度
            height={200} // 图片高度
          />
        </div>
        {/* 流程展示 */}
        <div className="flex flex-row items-center justify-center my-50px">
          <div className="flex flex-col items-center">
            <div
              className={`w-34px h-34px rounded-full bg-primary flex items-center justify-center text-white text-20px font-500 relative`}
            >
              1
            </div>
            <p className="mt-2 text-sm text-center text-[#292929] text-base font-500">
              基本信息
            </p>
          </div>

          <div className="i-my-icons-shortline h-3px w-129px mx-7.5px mb-25px" />

          <div className="flex flex-col items-center">
            <div
              className={`w-34px h-34px rounded-full ${
                step >= 2 ? "bg-primary" : "bg-[#292929]"
              } flex items-center justify-center text-white text-20px font-500`}
            >
              2
            </div>
            <p className="mt-2 text-sm text-center text-[#292929] text-base font-500">
              个人技能
            </p>
          </div>

          <div className="i-my-icons-shortline h-3px w-129px mx-7.5px mb-25px" />

          <div className="flex flex-col items-center">
            <div
              className={`w-34px h-34px rounded-full ${
                step >= 3 ? "bg-primary" : "bg-[#292929]"
              } flex items-center justify-center text-white text-20px font-500`}
            >
              3
            </div>
            <p className="mt-2 text-sm text-center text-[#292929] text-base font-500">
              填写成功
            </p>
            {step === 3 && (
              <button
                onClick={() => setStep(1)}
                className="text-xs text-center text-primary text-sm font-normal"
              >
                再次编辑
              </button>
            )}
          </div>
        </div>
        {/* 基本信息表单填写 */}
        <form className="flex flex-col items-start ml-45px">
          {step === 1 && (
            <>
              <div className="flex flex-row">
                <div className="text-[#292929] text-base font-400 flex items-center">
                  姓名
                </div>
                <div className="w-283px h-40px border-[#D0D0D0] border-0.5 rounded-5px overflow-hidden ml-17px">
                  <input
                    type="text"
                    className={"w-full ml-2 h-full outline-0"}
                    placeholder="输入ID或商品名称"
                  />
                </div>

                <div className="text-[#292929] text-base font-400 flex items-center ml-54px">
                  所在位置
                </div>

                <div className="w-283px h-40px ml-17px border-[#D0D0D0] rounded-5px overflow-hidden">
                  <select
                    id="dropdown"
                    name="dropdown"
                    value={selectedAddr}
                    onChange={handleAddrSelectChange}
                    className={`w-full border  border-gray-300 p-2 rounded outline-0 ${
                      selectedAddr === "" ? "text-[#999]" : ""
                    }`}
                  >
                    <option
                      value=""
                      disabled
                      className=" text-base font-400 text-[#999]"
                    >
                      请选择
                    </option>
                    {addrOptions.map((option) => (
                      <option
                        className=" text-[#292929]"
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-row mt-19px">
                <div className="text-[#292929] text-base font-400 flex items-center">
                  语言
                </div>
                <div className="w-283px h-40px ml-17px border-[#D0D0D0] rounded-5px overflow-hidden">
                  <select
                    id="dropdown"
                    name="dropdown"
                    value={selectedLanguage}
                    onChange={handleLanguageSelectChange}
                    className={`w-full border border-gray-300 p-2 rounded  outline-0 ${
                      selectedLanguage === "" ? "text-[#999]" : ""
                    }`}
                  >
                    <option
                      value=""
                      disabled
                      className={`text-base font-400 text-[#999]`}
                    >
                      选择我会的语言
                    </option>
                    {languages.map((option) => (
                      <option
                        className=" text-[#292929]"
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-row mt-19px">
                <div className="text-[#292929] text-base font-400 flex pt-12px">
                  简介
                </div>
                <div className="w-701px h-123px border-[#D0D0D0] rounded-5px overflow-hidden ml-17px">
                  <textarea
                    className="w-full h-full outline-none border border-gray-300 p-2 rounded box-border"
                    placeholder="个人简介"
                  />
                </div>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <div className="flex flex-row">
                <div className="text-[#292929] text-base font-400 flex items-center">
                  我的技能
                </div>
                <select
                  id="dropdown"
                  name="dropdown"
                  value={selectedLanguage}
                  onChange={handleLanguageSelectChange}
                  className={`w-283px h-40px border border-gray-300 p-2 rounded  outline-0 ml-15px ${
                    selectedLanguage === "" ? "text-[#999]" : ""
                  }`}
                >
                  <option
                    value=""
                    disabled
                    className="text-[#999] text-base font-400"
                  >
                    选择自己求职的领域
                  </option>
                  {skills.map((option) => (
                    <option
                      className=" text-[#292929]"
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>

                <div className="text-[#292929] text-base font-400 flex items-center ml-54px">
                  专业名称
                </div>

                <div className="w-283px h-40px ml-17px border-[#D0D0D0] rounded-5px overflow-hidden">
                  <select
                    id="dropdown"
                    name="dropdown"
                    value={selectedAddr}
                    onChange={handleAddrSelectChange}
                    className={`w-full border border-gray-300 p-2 rounded  outline-0 ${
                      selectedAddr === "" ? "text-[#999]" : ""
                    }`}
                  >
                    <option
                      value=""
                      disabled
                      className="text-[#999] text-base font-400"
                    >
                      请选择所在专业
                    </option>
                    {majors.map((option) => (
                      <option
                        className=" text-[#292929]"
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-row mt-19px relative mr-72px">
                <div className="text-[#292929] text-base font-400 flex items-center">
                  技能标签
                </div>
                <div
                  className={`min-w-283px max-w-700px min-h-40px ml-17px flex border-[#D0D0D0] border-0.5 rounded-5px overflow-hidden`}
                >
                  {/* 内容部分 */}
                  <div
                    className={
                      "w-full h-full ml-2 outline-0 flex flex-wrap items-center mr-72px"
                    }
                    onClick={() => labelList.length === 0 && openDialog()}
                  >
                    {labelList.length === 0 ? (
                      <div className="text-[#999] text-base font-normal">
                        填写技能标签，不超过10个
                      </div>
                    ) : (
                      labelList.map((label, index) => (
                        <div key={index} className="indicator m-5px">
                          <div
                            onClick={() => removeLabel(index)}
                            className="indicator-item w-6px h-6px i-my-icons-errortopright cursor-pointer"
                          />
                          <div className="text-base font-normal text-[#292929] pr-6px">
                            {label}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {labelList.length !== 0 && (
                  <div
                    onClick={openDialog}
                    className="h-full flex items-center absolute right-8px text-primary text-base font-normal cursor-pointer"
                  >
                    继续添加
                  </div>
                )}
              </div>
              <div className="flex flex-row mt-19px">
                <div className="text-[#292929] text-base font-400 flex pt-12px">
                  简短描述
                </div>
                <div className="w-701px h-73px border-[#D0D0D0] rounded-5px overflow-hidden ml-17px">
                  <textarea
                    className="w-full h-full outline-none border border-gray-300 p-2 rounded box-border"
                    placeholder="我会做什么？详细介绍"
                  />
                </div>
              </div>

              <div className="flex flex-row mt-19px">
                <div className="text-[#292929] text-base font-400 flex pt-12px">
                  简历封面
                </div>
                <label className="w-73px h-73px border-[#D0D0D0] border-0.5 rounded-5px overflow-hidden ml-17px flex justify-center items-center cursor-pointer">
                  <div className="i-my-icons-add"></div>
                  <input type="file" className="hidden" multiple />
                </label>
                <div className="text-[#999] text-xs font-normal flex justify-center items-center ml-13px">
                  最多不超过6张
                </div>
              </div>
            </>
          )}
          {step === 3 && (
            <div className="w-full h-full flex flex-col justify-center items-center">
              <Image
                src="/images/dashboard/resume/close up of businessman in dark blue suit giving thumbs up.png"
                alt="#"
                width={195} // 图片宽度
                height={182} // 图片高度
              />
              <div className="flex flex-row mt-53px">
                <div className="w-33px h-33px flex justify-center items-center">
                  <div className="w-33px h-33px i-my-icons-successgreen mt-5px"></div>
                </div>
                <div className="text-[#292929] text-3xl font-bold pl-6px">
                  祝贺你，成功填写简历信息
                </div>
              </div>
            </div>
          )}
        </form>

        <div className="w-full flex flex-row">
          <div className="w-825px flex justify-end items-end">
            {step === 2 && (
              <button
                onClick={() => {
                  setStep(step - 1);
                }}
                className="w-169px h-40px bg-white border-[#999] border-0.5 rounded-3px mt-61px"
              >
                <span className="text-[#666666] text-sm font-extralight leading-18px">
                  上一步
                </span>
              </button>
            )}
            {step < 3 && (
              <button
                onClick={() => {
                  setStep(step + 1);
                }}
                className="w-169px h-40px bg-[#292929] border-[#666] border-0.5 rounded-3px mt-61px ml-12px"
              >
                <span className="text-[#FFF] text-sm font-extralight leading-18px">
                  继续
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
      <dialog ref={SkillLabel} className="modal">
        <div className="modal-box py-36px px-89px w-508px">
          <div className="w-full flex justify-end">
            <button
              onClick={closeDialog}
              className="i-my-icons-cicleerror w-26px h-26px"
            />
          </div>
          <div className="font-normal text-black text-base">自定义技能标签</div>
          <div className=" mt-23px border-[#D0D0D0] border-0.5 rounded-5px w-325px h-40px overflow-hidden">
            <input
              value={labelInput}
              onChange={(e) => setLabelInput(e.target.value)}
              type="text"
              className={"w-full pl-5px h-full outline-0"}
              placeholder="输入标签"
            />
          </div>
          <div className="flex flex-1 justify-end mt-22px">
            <button
              onClick={cancelhandle}
              className="bg-white text-[#666666] text-base font-normal w-86px h-34px border-[#DFDFDF] border-1 rounded-3px"
            >
              取消
            </button>
            <button
              onClick={addLabel}
              className="bg-primary text-white text-base font-normal w-86px h-34px ml-14px rounded-3px"
            >
              确定
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
