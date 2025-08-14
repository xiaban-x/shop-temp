import { useState } from "react";

export interface StandardProps {
  name: string;
  price: string;
  time: string;
  services: string[];
}

interface StandardInputProps {
  addStandardPropsList: (functions: StandardProps) => void;
  removeInputCard: () => void;
}

export const StandardInput = (functions: StandardInputProps) => {
  const [serviceCount, setServiceCount] = useState(1);

  const handleServiceChange = (index: number, value: string) => {
    const updatedServiceList = [...serviceList];
    updatedServiceList[index] = value;
    setServiceList(updatedServiceList);
  };

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [time, setTime] = useState("");
  const [serviceList, setServiceList] = useState<string[]>([]);

  const props: StandardProps = {
    name: name,
    price: price,
    time: time,
    services: serviceList,
  };

  return (
    <div className="w-359px h-619px p-10px">
      <form
        action=""
        className="flex flex-col w-323px h-550px mt-38px relative"
      >
        <label htmlFor="" className="">
          <input
            type="text"
            onChange={(e) => setName(e.target.value)}
            value={name}
            placeholder="设置会员名称，如专业版"
            className="w-full h-30px outline-none text-2xl font-normal pl-2px"
          />
        </label>
        <div className="bg-[#999] w-full h-1px mt-7px" />
        <label htmlFor="" className="mt-18px">
          <input
            type="text"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            placeholder="输入价格，如0.00默认为免费"
            className="w-full h-30px outline-none text-2xl font-medium pl-2px"
          />
        </label>
        <div className="bg-[#999] w-full h-1px mt-10px" />
        <label htmlFor="" className="mt-28px">
          <select
            id="dropdown"
            name="dropdown"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={`w-full outline-0 text-sm ${
              time === "" ? "text-[#999]" : ""
            } font-400`}
          >
            <option value="" disabled className="">
              选择会员时长，日，月，年
            </option>
            <option value="每日" className="font-bold text-[#292929] text-sm">
              每日
            </option>
            <option value="每月" className="font-bold text-[#292929] text-sm">
              每月
            </option>
            <option value="每年" className="font-bold text-[#292929] text-sm">
              每年
            </option>
          </select>
        </label>
        <div className="bg-[#999] w-full h-1px mt-15px" />
        {Array.from({ length: serviceCount }).map((_, index) => (
          <div key={index}>
            <label htmlFor="" className="mt-28px">
              <input
                type="text"
                onChange={(e) => handleServiceChange(index, e.target.value)}
                value={serviceList[index]}
                placeholder="自定义服务项目或条款"
                className="w-full h-30px outline-none text-sm font-normal pl-1px"
              />
            </label>
            <div className="bg-[#999] w-full h-1px mt-15px" />
          </div>
        ))}
        <label htmlFor="">
          <div
            onClick={() => setServiceCount(serviceCount + 1)}
            className="text-primary mt-7px text-sm font-normal cursor-pointer"
          >
            添加
          </div>
        </label>
        <label htmlFor="">
          <div className="flex flex-col items-center justify-end w-323px absolute bottom-32px">
            <div className="w-full">
              <div
                onClick={() => {
                  functions.addStandardPropsList(props);
                }}
                className="w-full h-54px bg-[#E6E6E6] rounded-10px flex justify-center items-center text-[#292929] text-lg font-normal cursor-pointer"
              >
                确认该方案
              </div>
              <div
                onClick={() => {
                  functions.removeInputCard();
                }}
                className="w-full flex justify-start text-[#666] text-base font-normal mt-20px cursor-pointer absolute bottom--30px"
              >
                取消该方案
              </div>
            </div>
          </div>
        </label>
      </form>
    </div>
  );
};
