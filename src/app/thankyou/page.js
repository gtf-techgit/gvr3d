"use client"; // ✅ required for using hooks

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { prefix } from "../../../config";

export default function Thankyou() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push(`/`); // redirect to home
    }, 45000); // 2 seconds

    return () => clearTimeout(timer); // cleanup on unmount
  }, [router]);

  return (
    <section className="pt-[200px]  py-[100px]">
      <div className="container">
        <div className="text-center">
          <h1 className="text-[32px] mt-[4px]">
            Thank you for submitting your details.
          </h1>
          <p className="mt-[15px]">
            Our professional shall get in touch with you within two working
            hours. Stay with us.
          </p>
          <Link
            href="/"
            className="inline-block lg:text-[14px] text-[14px] book_btn cursor-pointer !text-[#23372c] bg-[#fff] tracking-[2px] uppercase mx-[20px] my-[30px] m-[auto] lg:px-8 lg:py-3 px-[30px] py-[10px]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
