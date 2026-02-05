import React from "react";

const RequestedWithdrawal = () => {
  return (
    <div className="p-6 shadow-xs rounded-sm bg-[#FFFFFF] text-[#212529]">
      <p className="text-sm font-bold text-[#212529]">REQUESTED WITHDRAWAL</p>
      <div className="py-6 px-4 mt-7 border-y border-gray-200 grid grid-cols-2 grid-rows hover:bg-[#ECECEC]">
        <div>
          <p className="text-md font-semibold text-gray-600">Mathew Anderson</p>
          <p className="text-xs">
            Email:{" "}
            <span className="text-gray-400 text-sm">
              instructor@example.com
            </span>
          </p>
        </div>
        <div>
          <p className="text-md font-semibold text-gray-600">$255</p>
          <p className="text-gray-400 text-sm">Requested withdrawal amount</p>
        </div>
      </div>
    </div>
  );
};

export default RequestedWithdrawal;
