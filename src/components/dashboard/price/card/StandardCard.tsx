import { ChangeEvent, useEffect, useState } from "react";
import { StandardProps } from "./StandardInput";

interface StandardCardProps {
  props: StandardProps;
  changeStatus: (status: boolean, newStandardProps: StandardProps) => void;
  removeCurrent: () => void;
  dataStatus: boolean;
}

export const StandardCard = (props: StandardCardProps) => {
  // 默认显示确认方案，既可编辑状态
  const [status, setStatus] = useState(true);
  // 从localStorage加载数据
  const loadDataFromLocalStorage = () => {
    const storedStatus = localStorage.getItem("status");
    if (storedStatus) {
      setStatus(JSON.parse(storedStatus));
    }
  };

  // 在组件挂载时加载数据
  useEffect(() => {
    loadDataFromLocalStorage();
  }, []);

  const changeStatusNow = (status: boolean) => {
    setStatus(status);
    props.changeStatus(status, newStandardProps);
  };

  const [newName, setNewName] = useState(props.props.name);
  const [newPrice, setNewPrice] = useState(props.props.price);
  const [newTime, setNewTime] = useState(props.props.time);
  const [newServices, setNewServices] = useState(props.props.services);
  const [newServiceCount, setNewServiceCount] = useState(
    props.props.services.length
  );

  const newStandardProps: StandardProps = {
    name: newName,
    price: newPrice,
    time: newTime,
    services: newServices,
  };

  const nameChangeHandle = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === "" || !status) {
      return;
    }
    setNewName(e.target.value);
  };
  const priceChangeHandle = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === "" || !status) {
      return;
    }
    setNewPrice(e.target.value);
  };
  const timeChangeHandle = (e: ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "" || !status) {
      return;
    }
    setNewTime(e.target.value);
  };
  const serviceChangleHandle = (
    e: ChangeEvent<HTMLInputElement>,
    indexNumber: number
  ) => {
    if (e.target.value === "" || !status) {
      return;
    }
    const updatedServices = [...newServices];
    updatedServices[indexNumber] = e.target.value;
    setNewServices(updatedServices);
  };

  const addNewService = () => {
    setNewServiceCount(newServiceCount + 1);
    setNewServices([...newServices, ""]);
  };

  return (
    <div
      className={`w-359px h-619px bg-white ${
        !status || props.dataStatus
          ? "border-[#ABABAB] border-0.5 rounded-10px"
          : ""
      } p-10px`}
    >
      <form
        action=""
        className="flex flex-col w-323px h-550px  mt-38px relative"
      >
        <label htmlFor="" className="">
          <input
            type="text"
            value={newName}
            onChange={(e) => nameChangeHandle(e)}
            placeholder="设置会员名称，如专业版"
            className="w-full h-30px outline-none text-2xl font-normal pl-2px"
          />
        </label>
        <div className="bg-[#999] w-full h-1px mt-7px" />
        <label htmlFor="" className="mt-18px">
          <input
            type="text"
            value={newPrice === "0.00" ? "免费" : newPrice}
            onChange={(e) => priceChangeHandle(e)}
            placeholder="输入价格，如0.00默认为免费"
            className="w-full h-30px outline-none text-2xl font-medium pl-2px"
          />
        </label>
        <div className="bg-[#999] w-full h-1px mt-10px" />
        <label htmlFor="" className="mt-28px">
          {/* <input
            type="text"
            value={newTime}
            onChange={(e) => timeChangeHandle(e)}
            placeholder="选择会员时长，日，月，年"
            className="w-full h-30px outline-none text-sm font-normal pl-2px"
          /> */}
          <select
            id="dropdown"
            name="dropdown"
            value={newTime}
            onChange={(e) => timeChangeHandle(e)}
            className={`w-full outline-0 text-sm ${
              newTime === "" ? "text-[#999]" : ""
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
        {Array.from({ length: newServiceCount }).map((_, index) => (
          <div key={index}>
            <label htmlFor="" className="mt-28px">
              <input
                type="text"
                value={newServices[index]}
                onChange={(e) => serviceChangleHandle(e, index)}
                placeholder="自定义服务项目或条款"
                className="w-full h-30px outline-none text-sm font-normal pl-1px"
              />
            </label>
            <div className="bg-[#999] w-full h-1px mt-15px" />
          </div>
        ))}
        {!status ||
          (!props.dataStatus && (
            <label htmlFor="">
              <div
                onClick={addNewService}
                className="text-primary mt-7px text-sm font-normal cursor-pointer"
              >
                添加
              </div>
            </label>
          ))}
        {!props.dataStatus && (
          <label htmlFor="">
            <div className="flex flex-col items-center justify-end w-323px absolute bottom-32px">
              <div className="w-full relative">
                <div
                  onClick={() => changeStatusNow(!status)}
                  className="w-full h-54px bg-[#292929] rounded-10px flex justify-center items-center text-white text-lg font-normal cursor-pointer"
                >
                  {status ? "确认该方案" : "编辑该方案"}
                </div>
                {status && (
                  <div
                    onClick={props.removeCurrent}
                    className="w-full flex justify-start text-[#666] text-base font-normal cursor-pointer absolute bottom--30px"
                  >
                    取消该方案
                  </div>
                )}
              </div>
            </div>
          </label>
        )}
      </form>
    </div>
  );
};
