"use client";
import React from "react";
import { BookOpen, GraduationCap, FileText,Grip ,UsersRound,Network,Shredder,MessageSquareMore  } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
        <h2 className="text-[14px] mt-2 font-bold text-[#313A46]">John Doe</h2>
      </div>
      <p className="mt-12 mb-9 text-xs font-semibold ml-6">NAVIGATION</p>
      <div className="px-7">
        <Accordion type="single" collapsible className="max-w-lg">
          <AccordionItem value="Dashboard">
            <AccordionTrigger
              icon={Grip }
              showChevron={false}
              className={`text-md text-[#6C757D]`}
            >
              Dashboard
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
             
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Courses">
            <AccordionTrigger
              icon={BookOpen}
              className={`text-md text-[#6C757D]`}
            >
              Courses
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="Bootcamp">
            <AccordionTrigger
              icon={UsersRound}
              className={`text-md text-[#6C757D]`}
            >
              Bootcamp
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="  Tim training">
            <AccordionTrigger
              icon={FileText}
              className={`text-md text-[#6C757D]`}
            >
              Tim training
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Tutor booking">
            <AccordionTrigger
              icon={FileText}
              className={`text-md text-[#6C757D]`}
            >
             Tutor booking
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Ebook">
            <AccordionTrigger
              icon={FileText}
              className={`text-md text-[#6C757D]`}
            >
              Courses
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Enrollment">
            <AccordionTrigger
              icon={Network}
              className={`text-md text-[#6C757D]`}
            >
              Enrollment
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Report">
            <AccordionTrigger
              icon={Shredder}
              className={`text-md text-[#6C757D]`}
            >
              Report
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Affiliate">
            <AccordionTrigger
              icon={Shredder}
              className={`text-md text-[#6C757D]`}
            >
              Affiliate
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="users">
            <AccordionTrigger
              icon={UsersRound}
              className={`text-md text-[#6C757D]`}
            >
              Users
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Offline payment">
            <AccordionTrigger
              icon={Shredder}
              className={`text-md text-[#6C757D]`}
            >
             Offline payment
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Message">
            <AccordionTrigger
              icon={MessageSquareMore}
              className={`text-md text-[#6C757D]`}
            >
           Message
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Newsletter">
            <AccordionTrigger
              icon={FileText}
              className={`text-md text-[#6C757D]`}
            >
              Newsletter
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="gCourses">
            <AccordionTrigger
              icon={BookOpen}
              className={`text-md text-[#6C757D]`}
            >
              Courses
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Coursesg">
            <AccordionTrigger
              icon={BookOpen}
              className={`text-md text-[#6C757D]`}
            >
              Courses
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Coursfes">
            <AccordionTrigger
              icon={BookOpen}
              className={`text-md text-[#6C757D]`}
            >
              Courses
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="fCourses">
            <AccordionTrigger
              icon={BookOpen}
              className={`text-md text-[#6C757D]`}
            >
              Courses
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Coursesf">
            <AccordionTrigger
              icon={BookOpen}
              className={`text-md text-[#6C757D]`}
            >
              Courses
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="Courdses">
            <AccordionTrigger
              icon={BookOpen}
              className={`text-md text-[#6C757D]`}
            >
              Courses
            </AccordionTrigger>
            <AccordionContent className={`text-sm ml-7`}>
              <ul className="space-y-4 -mb-3 my-1">
                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Manage Courses
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Add New Course
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Course Category
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Coupons
                  </button>
                </li>

                <li>
                  <button className="text-sm text-[#6C757D] transition-colors hover:text-[#857DF3] cursor-pointer">
                    Courses Bundle
                  </button>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          
        </Accordion>
      </div>
    </>
  );
};

export default Sidebar;
