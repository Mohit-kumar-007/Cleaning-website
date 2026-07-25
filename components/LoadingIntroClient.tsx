"use client";

import dynamic from "next/dynamic";

const LoadingIntro = dynamic(() => import("./LoadingIntro"), { ssr: false });

export default function LoadingIntroClient() {
  return <LoadingIntro />;
}
