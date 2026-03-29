"use client";
import {NAV_ITEMS} from "@/lib/constants";
import { usePathname } from "next/navigation";
import Link from "next/link";

// Note: Ensure NAV_ITEMS is imported or defined here
// const NAV_ITEMS = [{ href: "/", label: "Home" }, ...]

const NavItems = () => {
    const pathname = usePathname();

    const isActive = (path: string): boolean => pathname === path;

    return (
        <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium">
            {NAV_ITEMS.map(({ href, label }) => (
                <li key={href}>
                    <Link
                        href={href}
                        className={`hover:text-yellow-500 transition-colors ${
                            isActive(href) ? 'text-gray-100' : ''
                        }`}
                    >
                        {label}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

export default NavItems;