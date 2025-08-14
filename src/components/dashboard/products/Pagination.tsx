import React, { useState } from "react";

export interface PaginationProps {
  currentPage: number;
  total: number;
  onPageChange: (pageNumber: number, itemsCountPerPage: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  total,
  onPageChange,
}) => {
  const [itemsPerPage, setItemsPerPage] = useState(8); // 默认每页显示10条，你可以根据需求修改初始值

  const [totalPages, setTotalPages] = useState(total / itemsPerPage + 1);

  const handleItemsPerPageChange = (e: any) => {
    const selectedValue = parseInt(e.target.value, 10);
    setItemsPerPage(selectedValue);
    setTotalPages(total / selectedValue + 1);
    onPageChange(1, selectedValue);
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const totalPagesToShow = 5;

    if (totalPages <= totalPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      const startPage = Math.max(
        1,
        currentPage - Math.floor(totalPagesToShow / 2)
      );
      const endPage = Math.min(totalPages, startPage + totalPagesToShow - 1);

      if (startPage > 1) {
        pageNumbers.push(1, "...");
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }

      if (endPage < totalPages) {
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      }
    }

    return pageNumbers;
  };

  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e: any) => {
    // 判断是否按下的是回车键
    if (e.key === "Enter") {
      onPageChange(parseInt(inputValue), itemsPerPage)
    }
  };


  return (
    <div className="w-full flex flex-row justify-center mt-4">
      {/* 下拉框显示 */}
      <div className="border-1 border-[#D3DAE3] w-80px h-30px flex justify-center items-center">
        <select
          className="w-full h-full outline-0 flex justify-center items-center text-center text-[#333] text-sm font-400"
          onChange={handleItemsPerPageChange}
          value={itemsPerPage}
        >
          <option value={8}>8/页</option>
          <option value={16}>16/页</option>
          <option value={32}>32/页</option>
        </select>
      </div>
      {/* 页数 */}
      <nav className="ml-16px">
        <ul className="pagination flex">
          {getPageNumbers().map((number, index) => (
            <li
              key={index}
              className={`w-30px h-30px ${
                typeof number === "number" ? "bg-[#F5F6F7]" : ""
              } ${
                number === currentPage ? "bg-[#FF5C38] text-[#fff]" : ""
              } flex justify-center items-center ml-8px`}
            >
              <button
                onClick={() =>
                  typeof number === "number" &&
                  onPageChange(number, itemsPerPage)
                }
              >
                {number}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="w-30px h-30px ml-8px bg-[#F5F6F7] flex flex-col justify-center items-center cursor-pointer">
        <div className="i-my-icons-model_right_arrow w-1/3 h-1/3"></div>
      </div>
      {/* 跳转 */}
      <div className="ml-8.56 flex justify-center items-center">
        <div className="i-my-icons-jump w-41.7px h-12.93px"></div>
        <div className="w-60px h-30px ml-7.7px border-1 border-[#D3DAE3]">
          <input
            className="w-50px h-25px outline-0 text-center"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
      </div>
    </div>
  );
};

export default Pagination;
