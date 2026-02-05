"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Accordion({
  ...props
}) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({
  className,
  ...props
}) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(" last:border-b-0", className)}
      {...props} />
  );
}

function AccordionTrigger({
  className,
  children,
   showChevron = true,
  icon: Icon,
  ...props
}) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "focus-visible:border-ring group focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none  focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-0",
          className
        )}
        {...props}>
       <div className="flex items-center gap-3 ">
          {Icon && (
            <Icon className="h-4 w-4 text-[#6C757D] transition-colors group-hover:text-[#857DF3]" />
          )}
          <span className="transition-colors group-hover:text-[#857DF3]">{children}</span>
        </div>
        {showChevron && (
          <ChevronDownIcon
            className="text-muted-foreground group-hover:text-[#857DF3] pointer-events-none size-4 shrink-0 transition-transform duration-200 -rotate-90"
          />)}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
      {...props}>
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
