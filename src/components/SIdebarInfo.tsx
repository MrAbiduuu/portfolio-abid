import { contacts } from "@/links/ContactLinks";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SidebarInfo = () => {
  return (
    <div className="flex min-h-full flex-col">
      <div className="flex flex-col items-center gap-5 px-4 py-8 text-center">
        <Image
          src="/profile.jpeg"
          alt="Dewan Abid Hasan"
          width={200}
          height={200}
          priority
          className="h-36 w-36 rounded-full border-4 border-primary object-cover shadow-lg"
        />

        <div className="space-y-2">
          <p className="text-4xl font-bold text-base-content">Hi,</p>

          <h2 className="text-2xl font-bold text-base-content sm:text-3xl">
            I am{" "}
            <span className="bg-linear-to-r from-primary via-lime-400 to-emerald-500 bg-clip-text font-extrabold text-transparent">
              Dewan Abid Hasan
            </span>
          </h2>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-base-content/80">
            <span className="text-primary">CSE Student</span> at IUS · CSE-19
          </p>

          <p className="rounded-full border border-base-300 bg-base-100 px-4 py-2 text-sm text-base-content/80">
            Junior Frontend Developer
          </p>

          <p className="max-w-xs text-sm leading-6 text-base-content/60">
            Welcome to my first portfolio website — a place to share my journey,
            skills, and projects.
          </p>
        </div>
      </div>
      <div className="mt-auto flex justify-center gap-4 px-4 py-6">
        <div className="fab fab-flower">
          <div
            tabIndex={0}
            role="button"
            aria-label="Open social links"
            className="btn btn-circle btn-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="size-6"
              aria-hidden="true"
            >
              <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
            </svg>
          </div>

          {/* Main action */}
          <Link
            href="/contact"
            aria-label="Contact me"
            title="Contact Me"
            className="fab-main-action btn btn-circle btn-lg btn-primary"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="size-6"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M11.013 2.513a1.75 1.75 0 0 1 2.475 2.474L6.226 12.25a2.751 2.751 0 0 1-.892.596l-2.047.848a.75.75 0 0 1-.98-.98l.848-2.047a2.75 2.75 0 0 1 .596-.892l7.262-7.261Z"
                clipRule="evenodd"
              />
            </svg>
          </Link>

          {/* Social contact links */}
          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <Link
                key={contact.name}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.name}
                title={contact.name}
                className="btn btn-circle btn-lg text-2xl text-base-content/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
              >
                <Icon />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SidebarInfo;
