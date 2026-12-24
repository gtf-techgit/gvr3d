"use client";
import Image from "next/image";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { prefix } from "../../config";
import { useRouter } from "next/navigation";

const inputClasses =
  "mt-1 block w-full text-[14px] uppercase p-[10px] py-2 text-gray-400 placeholder-gray-400 focus:outline-none ";

const formFields = [
  { placeholder: "Name", type: "text", name: "name" },
  { placeholder: "Email", type: "email", name: "email" },
  { placeholder: "Phone Number", type: "tel", name: "phone" },
  { placeholder: "Message", type: "textarea", name: "message" },
];


const QueryForm = ({ projectName = "Great Value Realty Code 107" }) => {
  // console.log(projectName ,"projectName" )
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      qualification: "Select Qualification",
    },
  });

  const onSubmit = async (formDetails) => {
    setLoading(true);
    setResponse(null);
    setError(null);

    const apiUrl = `https://api2.gtftech.com/AjaxHelper/AgentInstantQuerySetter.aspx?qAgentID=4891&qSenderName=${encodeURIComponent(
      formDetails.name
    )}&qMobileNo=${encodeURIComponent(
      formDetails.phone
    )}&qEmailID=${encodeURIComponent(
      formDetails.email
    )}&qQueryMessage=${encodeURIComponent(
      formDetails.message
    )}&qProjectName=${encodeURIComponent(projectName)}`;

    try {
      const res = await fetch(apiUrl, { method: "GET" });
      if (!res.ok) throw new Error("Failed to submit form");
      setResponse({ success: true, message: "Form submitted successfully!" });
     router.push("/thankyou/");
    } catch (err) {
      const message = err.message || "Something went wrong";
      setError(message);
      setResponse({ success: false, message });
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="w-full bg-[#EBEAE6] py-[40px] lg:py-[80px] flex flex-col mx-auto relative">

        {/* Form section */}
        <div className="relative lg:w-[85%] m-auto h-auto px-5 sm:px-10 sm:p-0">
          <h2 className="text-lg w-full m-auto lg:w-[80%] sm:text-xl lg:text-[30px] lg:text-center  mb-3 md:mb-[50px] text-[#1a3827] uppercase tracking-wide">
          Join us on this journey to redefine luxury living - contact us to learn more.
          </h2>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-3 tracking-wider roboto_font"
          >
            <div className="grid grid-cols-12 gap-3 md:gap-[50px] ">
              {/* Name, Email, Phone fields */}
              {formFields
                .filter((field) => field.name !== "message")
                .map((field) => (
                  <div key={field.name} className="col-span-12 md:col-span-4 rounded-[5px] uppercase bg-white">
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className={`${inputClasses} ${
                        errors[field.name] ? "" : ""
                      }`}
                      {...register(field.name, {
                        required: `${field.placeholder} is required`,
                        ...(field.name === "email" && {
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email address",
                          },
                        }),
                        ...(field.name === "phone" && {
                          pattern: {
                            value: /^[0-9]{10}$/,
                            message: "Phone number must be 10 digits",
                          },
                        }),
                      })}
                    />
                    {errors[field.name] && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors[field.name].message}
                      </p>
                    )}
                  </div>
                ))}


              <div className="col-span-12 rounded-[5px] uppercase bg-white">
                <textarea
                  rows={4}
                  placeholder="Message"
                  className={`${inputClasses} ${
                    errors.message ? " " : ""
                  }`}
                  {...register("message", { required: "Message is required" })}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-center mt-4">{error}</p>
            )}
            {response && response.success && (
              <p className="text-green-500 text-center mt-4">
                {response.message}
              </p>
            )}

            <div className="w-full flex lg:justify-center items-center">
              <button
                type="submit"
                disabled={loading}
                className={`bg-[#23372c] rounded-[5px] border border-black hover:bg-[#303d36] text-[#fff] cursor-pointer uppercase tracking-[2px] py-[10px] px-12 mt-5 sm:mt-6 transition duration-300 ease-in-out transform hover:scale-105 ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
  );
};

export default QueryForm;