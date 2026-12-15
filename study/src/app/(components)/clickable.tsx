

"use client";

import { useRouter } from "next/navigation";


export function Clickable({ children,href }: { children: React.ReactNode; href: string }) {

    const router = useRouter();

    function click() {
        router.push(href);
    }


    return (
        <div
            onClick={click}
            onMouseEnter={() => router.prefetch(href)}
            className="cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors rounded-sm p-2 w-[100%]">
            {children}
        </div>
    );
}   