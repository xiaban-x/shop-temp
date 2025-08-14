"use client";

import { SettingCard } from "@/components/dashboard/price/card/SettingCard";
import { StandardCard } from "@/components/dashboard/price/card/StandardCard";
import {
  StandardInput,
  StandardProps,
} from "@/components/dashboard/price/card/StandardInput";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export default function DashboardPrice() {
  const standard = useRef(null);

  const showDialog = () => {
    const moadl: any = standard.current;
    moadl.showModal();
  };

  const closeDialog = () => {
    const moadl: any = standard.current;
    moadl.close();
  };

  // 是否显示输入卡片，默认显示 既true
  const [showInputCard, setShowInputCard] = useState(true);

  const [status, setStatus] = useState(false);

  const [standardPropsList, setStandardPropsList] = useState<StandardProps[]>(
    []
  );

  // 是否展示内容，默认不显示
  const [dataStatus, setDataStatus] = useState(false);

  // 存储数据到localStorage
  const saveDataToLocalStorage = useCallback(() => {
    localStorage.setItem("showInputCard", JSON.stringify(showInputCard));
    localStorage.setItem("status", JSON.stringify(status));
    localStorage.setItem(
      "standardPropsList",
      JSON.stringify(standardPropsList)
    );
    localStorage.setItem("dataStatus", JSON.stringify(dataStatus));
  }, [showInputCard, status, standardPropsList, dataStatus]);

  // 从localStorage加载数据
  const loadDataFromLocalStorage = () => {
    const storedCardCount = localStorage.getItem("showInputCard");
    const storedStatus = localStorage.getItem("status");
    const storedStandardPropsList = localStorage.getItem("standardPropsList");
    const storedDataStatus = localStorage.getItem("dataStatus");

    if (storedCardCount) {
      setShowInputCard(JSON.parse(storedCardCount));
    }

    if (storedStatus) {
      setStatus(JSON.parse(storedStatus));
    }

    if (storedStandardPropsList) {
      setStandardPropsList(JSON.parse(storedStandardPropsList));
    }

    if (storedDataStatus) {
      setDataStatus(JSON.parse(storedDataStatus));
    }
  };

  // 在组件挂载时加载数据
  useEffect(() => {
    loadDataFromLocalStorage();
  }, []);

  // 在数据发生改变时保存数据到localStorage
  useEffect(() => {
    saveDataToLocalStorage();
  }, [saveDataToLocalStorage]);

  const addStandardPropsList = (props: StandardProps) => {
    if (
      props.name === "" ||
      props.price === "" ||
      props.time === "" ||
      props.services.length === 0
    ) {
      return;
    }
    setStandardPropsList([...standardPropsList, props]);
    setShowInputCard(false);
    setStatus(false);
  };

  const removeInputCard = () => {
    setShowInputCard(false);
  };

  const handleChange = (
    status: boolean,
    props: StandardProps,
    indexNumber: number
  ) => {
    setStatus(status);
    const updatedLabelList = standardPropsList;
    updatedLabelList[indexNumber] = props;
    setStandardPropsList(updatedLabelList);
  };

  const handleRemove = (indexNumber: number) => {
    const updatedLabelList = standardPropsList.filter(
      (_, index) => index !== indexNumber
    );

    if (updatedLabelList.length === 0) setShowInputCard(true);

    // 在这里可能需要更新状态，以便组件重新渲染
    setStandardPropsList(updatedLabelList);
  };
  const submitHandle = () => {
    setDataStatus(true);
    closeDialog();
  };

  const cancelHandle = () => {
    if (standardPropsList.length > 0) {
      setDataStatus(true);
    }
    closeDialog();
  };

  const editHandle = () => {
    setDataStatus(false);
    showDialog();
  };

  return (
    <>
      <div className="flex flex-col">
        <div className="flex flex-col">
          {/* 文字 */}
          <div className="flex flex-row">
            <div className="text-[#292929] text-xl font-600">
              会员定价（用于数字商品的购买）
            </div>
            <div className="ml-57px text-[#666]  text-xl font-400">
              赞助定价（不同权益赞助费用不同）
            </div>
          </div>
          <div className="w-70px bg-[#FF5C38] h-5px ml-4.5px" />
        </div>

        {!dataStatus && (
          <>
            {/* 图片 */}
            <div className="flex flex-row mt-87px ml-22 items-center">
              <Image
                src="/images/dashboard/price/man and woman working at table with laptop.png"
                alt="Search"
                width={222} // 图片宽度
                height={270} // 图片高度
                className="w-222px h-270px"
              />
              <div className="w-758px h-80px bg-[#FFEEEA] rounded-62px flex justify-center items-center ml-40px mb-30px">
                <div className="#FF5C38 text-2xl text-primary">
                  合理化的定价，以便于更快获得服务人员，相信你，做的更好！
                </div>
              </div>
            </div>

            <div className="mt-51px w-full">
              <SettingCard showDialog={showDialog} />
            </div>
          </>
        )}
      </div>

      {dataStatus && (
        <div className="flex flex-row w-1162px h-717px bg-[#F8F8F8] border-[#999] border-0.5px rounded-10px items-center mt-31px">
          {standardPropsList.map((item, index) => (
            <div key={index} className="ml-22px relative">
              <div
                onClick={editHandle}
                className="absolute z-999 w-38px h-38px bg-[#F1F1F1] flex items-center justify-center rounded-full top-15px right-18px cursor-pointer"
              >
                <div className="i-my-icons-moreblack" />
              </div>
              <StandardCard
                props={item}
                changeStatus={(
                  status: boolean,
                  newStandardProps: StandardProps
                ) => handleChange(status, newStandardProps, index)}
                removeCurrent={() => handleRemove(index)}
                dataStatus={dataStatus}
              />
            </div>
          ))}
        </div>
      )}

      <dialog ref={standard} className="modal">
        <div className="modal-box min-w-1556px min-h-807px flex flex-col">
          <div className="flex flex-row px-50px">
            <div className="text-[#292929] text-lg font-normal flex items-end">
              添加会员标准
            </div>
            <div className="text-primary text-sm font-normal ml-11px flex items-end">
              最多可设置三种会员标准
            </div>
            <div
              className="flex flex-1 justify-end w-32px w-32px cursor-pointer"
              onClick={cancelHandle}
            >
              <div className="i-my-icons-cicleerror w-32px w-32px"></div>
            </div>
          </div>
          <div className={`w-full h-1px bg-[#AEAEAE] mt-27px flex flex-row `} />
          <div
            className={`w-full flex flex-row ${
              standardPropsList.length === 0
                ? "justify-center items-center"
                : ""
            }`}
          >
            <div className="mt-25px flex flex-row">
              {standardPropsList.map((item, index) => (
                <div
                  key={index}
                  className="ml-54px flex flex-col items-center justify-center relative"
                >
                  {!status && (
                    <div
                      onClick={() => handleRemove(index)}
                      className="w-38px h-38px bg-[#F1F1F1] flex justify-center items-center rounded-full cursor-pointer absolute top-15px right-18px"
                    >
                      <div className="i-my-icons-garbagecan w-20px h-20px" />
                    </div>
                  )}

                  <StandardCard
                    props={item}
                    changeStatus={(
                      status: boolean,
                      newStandardProps: StandardProps
                    ) => handleChange(status, newStandardProps, index)}
                    removeCurrent={() => handleRemove(index)}
                    dataStatus={dataStatus}
                  />
                  {!status &&
                    standardPropsList.length === index + 1 &&
                    standardPropsList.length < 3 && (
                      <div
                        onClick={() => setShowInputCard(true)}
                        className="text-primary text-base font-normal mt-20px cursor-pointer absolute bottom--40px"
                      >
                        继续添加方案
                      </div>
                    )}
                </div>
              ))}
              {showInputCard && (
                <div className="ml-80px">
                  <StandardInput
                    addStandardPropsList={(props) =>
                      addStandardPropsList(props)
                    }
                    removeInputCard={() => removeInputCard()}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="w-full flex flex-row justify-end items-end">
            <div
              onClick={cancelHandle}
              className="w-86px h-34px text-[#666] border-[#DFDFDF] border-1px rounded-3px flex items-center justify-center cursor-pointer"
            >
              取消
            </div>
            <div
              onClick={submitHandle}
              className="w-86px h-34px text-white bg-primary rounded-3px ml-14px flex items-center justify-center cursor-pointer"
            >
              确定
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
