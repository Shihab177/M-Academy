import React from "react";
import { Sidebar } from "../../../../components/admin/Sidebar";

const layout = ({ children }) => {
  return (
    <div className="flex gap-8 pt-8 px-16 bg-[#F4F5F8] min-h-screen">
      <aside className=" w-[250px] bg-[#FFFFFF]  shadow-xs rounded-sm ">
        <Sidebar />
      </aside>
      <main className="w-[calc(100%-250px)]">{children}</main>
    </div>
  );
};

export default layout;
