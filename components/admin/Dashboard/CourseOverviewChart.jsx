"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CourseOverviewChart() {
  const activeCourse = 16;
  const pendingCourse = 0;

  const total = activeCourse + pendingCourse;

  const pendingPercent =
    pendingCourse > 0 ? Math.round((pendingCourse / total) * 100) : 0;

  const data = {
    datasets: [
      {
        data:
          pendingCourse > 0 ? [activeCourse, pendingCourse] : [activeCourse],
        backgroundColor:
          pendingCourse > 0 ? ["#2AC891", "#FCBB32"] : ["#2AC891"],
        borderWidth: 0,
        cutout: "82%",
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: pendingCourse > 0,
        callbacks: {
          label: function (context) {
            if (context.dataIndex === 1) {
              return `Pending: ${pendingPercent}%`;
            }
            return `Active Course: ${activeCourse}`;
          },
        },
      },
    },
  };

  // Center text plugin
  const centerTextPlugin = {
    id: "centerText",
    beforeDraw(chart) {
      const { ctx, width, height } = chart;
      ctx.save();

      ctx.font = "14px sans-serif";
      ctx.fillStyle = "#111827";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillText(`Active course: ${activeCourse}`, width / 2, height / 2);

      ctx.restore();
    },
  };

  return (
    <div className="p-6 shadow-xs rounded-sm bg-[#FFFFFF] ">
      <p className="text-sm font-bold text-[#212529] mb-10">COURSE OVERVIEW</p>
      <div className="mx-auto" style={{ width: 200, height: 200 }}>
        <Doughnut data={data} options={options} />
      </div>
      <div className="w-[330px] mt-10 mx-auto flex justify-between">
        <div className="flex flex-col gap-y-3 items-center">
          <TrendingUp className="text-[#2AC891]" />
          <p className="text-2xl">{activeCourse}</p>
          <p className="text-sm text-gray-500">Active courses</p>
        </div>
        <div className="flex flex-col gap-y-3 items-center">
          <TrendingDown className="text-[#FCBB32]"/>
          <p className="text-2xl">{pendingCourse}</p>
          <p className="text-sm text-gray-500">Pending courses</p>
        </div>
      </div>
    </div>
  );
}
import React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
