"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
);

const verticalColumnPlugin = {
  id: "verticalColumn",
  afterDraw(chart) {
    const { ctx, chartArea, scales } = chart;

    const xScale = scales.x;

    ctx.save();
    ctx.strokeStyle = "#CCCCCC";
    ctx.lineWidth = 1;

    xScale.ticks.forEach((tick, index) => {
      const x = xScale.getPixelForValue(index);
      ctx.beginPath();
      ctx.moveTo(x, chartArea.top);
      ctx.lineTo(x, chartArea.bottom);
      ctx.stroke();
    });

    ctx.restore();
  },
};

/* Custom tooltip */
const externalTooltipHandler = ({ chart, tooltip }) => {
  let el = chart.canvas.parentNode.querySelector(".custom-tooltip");

  if (!el) {
    el = document.createElement("div");
    el.className =
      "custom-tooltip absolute bg-black text-white text-xs px-3 py-2 rounded-md pointer-events-none";
    chart.canvas.parentNode.appendChild(el);
  }

  if (tooltip.opacity === 0) {
    el.style.opacity = 0;
    return;
  }

  const month = tooltip.title[0];
  const value = tooltip.dataPoints[0].formattedValue;

  el.innerHTML = `
    <div class="font-semibold">${month}</div>
    <div class="flex items-center gap-2 mt-1">
      <span class="inline-block w-2 h-2 bg-[#D4D7FB]"></span>
      <span class="opacity-80">This year: ${value}</span>
    </div>
  `;

  const { offsetLeft, offsetTop } = chart.canvas;

  el.style.opacity = 1;
  el.style.left = offsetLeft + tooltip.caretX + "px";
  el.style.top = offsetTop + tooltip.caretY - 60 + "px";
};

const RevenueChart = () => {
  const data = {
    labels: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    datasets: [
      {
        data: [0, 25, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        borderColor: "#6D7CFF",
        backgroundColor: "rgba(109,124,255,0.25)",
        fill: true,
        tension: 0.45,

        pointRadius: 3,
        pointHoverRadius: 4,
        hitRadius: 40,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
      mode: "index",
      intersect: false,
      axis: "x",
    },

    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: false,
        external: externalTooltipHandler,
      },
    },

    scales: {
      y: { display: false },
      x: {
        grid: { display: false },
        ticks: { padding: 10 },
      },
    },
  };

  return (
    <div className="p-6 shadow-xs rounded-sm bg-[#FFFFFF]">
      <p className="text-sm font-bold text-[#212529] mb-10">
        ADMIN REVENUE THIS YEAR
      </p>
      <div className="relative w-full h-[300px]  ">
        <Line data={data} options={options} plugins={[verticalColumnPlugin]} />
      </div>
    </div>
  );
};

export default RevenueChart;
