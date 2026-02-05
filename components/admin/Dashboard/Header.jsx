
import React from 'react';
import {Command} from "@/assets/icons"
const Header = () => {
    return (
        <div className='px-6 py-9 shadow-xs rounded-sm bg-[#FFFFFF] text-[#212529] text-lg font-bold flex gap-2'>
           <Command/>
            <p>Dashboard</p>
        </div>
    );
};

export default Header;