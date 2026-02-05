import { BookOpen, Video, Network, Users } from "lucide-react";

const stats = [
  {
    id: 1,
    title: "Number courses",
    value: 16,
    icon: BookOpen,
  },
  {
    id: 2,
    title: "Number of lessons",
    value: 144,
    icon: Video,
  },
  {
    id: 3,
    title: "Number of enrolment",
    value: 24,
    icon: Network,
  },
  {
    id: 4,
    title: "Number of student",
    value: 8,
    icon: Users,
  },
];

export default function  Summary() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 shadow-xs rounded-sm bg-[#FFFFFF]">
      {stats.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            className={`flex flex-col items-center justify-center gap-2 p-6 text-center
              ${index !== stats.length - 1 ? "md:border-r border-gray-200" : ""}`}
          >
            <Icon className="w-6 h-8 text-gray-500" />
            <h2 className="text-3xl font-bold text-gray-900">
              {item.value}
            </h2>
            <p className="text-md text-gray-500">
              {item.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}


