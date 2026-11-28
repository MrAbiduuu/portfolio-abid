import Image from "next/image";
import Navbar from "./Navbar";
import ThemeController from "./ThemeController";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-base-300/60 bg-base-100/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-19 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand */}
        <Link
          href="/"
          aria-label="Abiduuu home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-primary/30 bg-neutral shadow-md shadow-primary/10 transition duration-300 group-hover:border-primary group-hover:shadow-primary/25">
            <Image
              src="/MrAbiduuu.png"
              alt="Abiduuu logo"
              width={44}
              height={44}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tight sm:text-2xl">
              <span className="text-base-content">abid</span>
              <span className="text-primary">uuu</span>
              <span className="ml-0.5 text-primary">.</span>
            </span>

            <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.22em] text-base-content/50 sm:text-[10px]">
              Developer Portfolio
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex md:items-center">
          <Navbar />
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden h-7 w-px bg-base-300 sm:block" />

          <ThemeController />
        </div>
      </div>
    </header>
  );
}
