"use client";
import Countdown, { CountdownRenderProps } from "react-countdown";
import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

type Variant = "inline" | "card" | "bay";

const Segments = ({
  days,
  hours,
  minutes,
  seconds,
  big,
}: {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  big?: boolean;
}) => (
  <div className={big ? "bigclock" : "clock"}>
    <div className="seg">
      <div className="num">{pad(days)}</div>
      <div className="unit">Days</div>
    </div>
    <div className="seg">
      <div className="num">{pad(hours)}</div>
      <div className="unit">Hrs</div>
    </div>
    <div className="seg">
      <div className="num">{pad(minutes)}</div>
      <div className="unit">Min</div>
    </div>
    <div className="seg">
      <div className="num">{pad(seconds)}</div>
      <div className="unit">Sec</div>
    </div>
  </div>
);

const CountdownTimer = ({
  date,
  variant = "inline",
  className,
}: {
  date: Date;
  variant?: Variant;
  className?: string;
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderer = ({
    days,
    hours,
    minutes,
    seconds,
    completed,
  }: CountdownRenderProps) => {
    if (completed) {
      return (
        <span
          className={`countdown-expired${className ? ` ${className}` : ""}`}
        >
          Window elapsed
        </span>
      );
    }
    if (variant === "card" || variant === "bay") {
      return (
        <Segments
          days={days}
          hours={hours}
          minutes={minutes}
          seconds={seconds}
          big={variant === "bay"}
        />
      );
    }
    // inline
    const text =
      days > 0
        ? `${days}d ${pad(hours)}h`
        : hours > 0
          ? `${pad(hours)}h ${pad(minutes)}m`
          : `${pad(minutes)}m ${pad(seconds)}s`;
    return <span className={className}>{text}</span>;
  };

  // The countdown is time-dependent. Rendering it only after hydration keeps
  // the server and browser HTML identical while preserving the live timer.
  if (!mounted) {
    if (variant === "card" || variant === "bay") {
      return (
        <div aria-hidden="true" className="countdown-placeholder">
          <Segments
            days={0}
            hours={0}
            minutes={0}
            seconds={0}
            big={variant === "bay"}
          />
        </div>
      );
    }
    return (
      <span
        aria-hidden="true"
        className={`countdown-placeholder${className ? ` ${className}` : ""}`}
      >
        --m --s
      </span>
    );
  }

  return <Countdown date={date} renderer={renderer} />;
};

export default CountdownTimer;
