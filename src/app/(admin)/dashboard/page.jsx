import React from "react";
import {
  CourseOverviewChart,
  Header,
  RequestedWithdrawal,
  RevenueChart,
  Summary,
} from "../../../../components/admin/Dashboard";

const DashboardPage = () => {
  return (
    <div className=" flex flex-col gap-y-8">
      <Header />
      <RevenueChart />
      <Summary />

      <div className="grid grid-cols-3 gap-x-8">
        <div>
          {" "}
          <CourseOverviewChart />
        </div>
        <div className="col-span-2">
          <RequestedWithdrawal/>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
