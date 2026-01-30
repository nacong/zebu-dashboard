'use client';

import { MANUAL_URL } from "@/app/lib/constants";
import { Button } from "@/app/ui/button";

export default function Page() {
  
  return (
    <main>
      <h1 className={`mb-4 text-xl md:text-2xl`}>
        제비 대시보드
      </h1>
      <Button onClick={() => window.open(MANUAL_URL, "_blank")}>메뉴얼 보기 (필독)</Button>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      </div>
    </main>
  );
}