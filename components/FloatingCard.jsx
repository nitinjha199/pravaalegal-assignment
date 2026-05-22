"use client";

import { motion } from "framer-motion";
import { Bot } from "lucide-react";

const CARD_STYLES = {
  blue: {
    card: "bg-[#2f46ff]",
    iconWrap: "bg-white/15",
    icon: "text-white",
    label: "text-white",
    shadow: "shadow-[0_14px_32px_rgba(47,70,255,0.28)]",
  },
  orange: {
    card: "bg-[#e67e2b]",
    iconWrap: "bg-white/15",
    icon: "text-white",
    label: "text-white",
    shadow: "shadow-[0_14px_32px_rgba(230,126,43,0.28)]",
  },
  dark: {
    card: "bg-[#2f254d]",
    iconWrap: "bg-[#f08c2b]/15",
    icon: "text-[#f08c2b]",
    label: "text-[#f08c2b]",
    shadow: "shadow-[0_14px_32px_rgba(47,37,77,0.35)]",
  },
  lavender: {
    card: "bg-[#9ea6ef]",
    iconWrap: "bg-white/45",
    icon: "text-[#25357d]",
    label: "text-[#25357d]",
    shadow: "shadow-[0_14px_32px_rgba(106,123,214,0.30)]",
  },
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function FloatingCard(props) {
  const {
    color,
    className,
    rotation = 0,
    delay = 0,
  } = props;

  const tone = CARD_STYLES[color];

  const hoverRotate =
    rotation === 0 ? 0 : rotation > 0 ? rotation + 2 : rotation - 2;

  const motionProps = {
    initial: {
      opacity: 0,
      y: 18,
      scale: 0.97,
      rotate: rotation === 0 ? 0 : rotation * 0.85,
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: rotation,
    },
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      delay,
    },
    whileHover: {
      scale: 1.05,
      rotate: hoverRotate,
      y: -5,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  if (props.variant === "portal") {
    return (
      <motion.div
        {...motionProps}
        className={cn(
          "card-base",
          tone.card,
          tone.shadow,
          className
        )}
      >
        <div className="h-11 w-1 rounded-full bg-[#eb7a24]" />

        <div className="grid h-11 w-11 place-items-center rounded-full bg-[#f4c8ab]">
          {props.avatarSrc ? (
            <img
              src={props.avatarSrc}
              alt="Avatar"
              className="h-7 w-7 object-contain"
            />
          ) : (
            <Bot
              className="h-5 w-5 text-[#3a2d1c]"
              strokeWidth={2.3}
            />
          )}
        </div>

        <div className="min-w-0">
          <p className="truncate text-[16px] font-semibold leading-none text-[#273774]">
            {props.name}
          </p>

          <p
            className="mt-1 max-w-[180px] text-[11px] leading-tight text-[#5c6ab0]"
            style={{
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
              overflow: "hidden",
            }}
          >
            {props.message}
          </p>

          <p className="mt-1 truncate text-[11px] leading-none text-[#6a77bc]">
            {props.meta}
          </p>
        </div>
      </motion.div>
    );
  }

  const Icon = props.icon;

  return (
    <motion.div
      {...motionProps}
      className={cn(
        "card-base",
        tone.card,
        tone.shadow,
        className
      )}
    >
      <span
        className={cn(
          "grid h-10 w-10 place-items-center rounded-xl",
          tone.iconWrap
        )}
      >
        <Icon
          className={cn("h-6 w-6", tone.icon)}
          strokeWidth={2.2}
        />
      </span>

      <span
        className={cn(
          "text-[40px] font-semibold tracking-tight",
          tone.label
        )}
      >
        {props.label}
      </span>
    </motion.div>
  );
}