import React from "react";

const Sidebar = () => {
  return (
    <>
      <div className="w-full flex flex-col items-center mt-8">
        <div>
          <img
            className="h-[36px] w-[36px] rounded-full"
            src="https://demo.creativeitem.com/academy/uploads/user_image/optimized/8909eeea03ebf8188af7df4b99639ba3.jpg"
            alt=""
          />
        </div>
        <h2 className="text-[14px] mt-2 font-semibold text-[#313A46]">
          John Doe
        </h2>
      </div>
    </>
  );
};

export default Sidebar;
