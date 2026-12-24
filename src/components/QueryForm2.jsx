"use client";
import Image from "next/image";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { prefix } from "../../config";
import { useRouter } from "next/navigation";

const inputClasses =
  "mt-1 block w-full border-b border-gray-300 py-2 text-gray-400 placeholder-gray-400 focus:outline-none focus:border-gray-500";

const formFields = [
  { placeholder: "Name", type: "text", name: "name" },
  { placeholder: "Email", type: "email", name: "email" },
  { placeholder: "Phone Number", type: "tel", name: "phone" },
  { placeholder: "Message", type: "textarea", name: "message" },
];

const selectOptions = ["Select Qualification", "Channel Partner", "Buyer"];

const QueryForm = ({ onClose, projectName = "Great Value Realty Code 107" }) => {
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
    )}&qProjectName=${encodeURIComponent(projectName)}&qQualification=${encodeURIComponent(
      formDetails.qualification
    )}`;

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
    <div
      className="fixed top-0 left-0 w-full h-screen inset-0 z-[99999] bg-black/40 flex justify-center items-center"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-[90%] md:max-w-[40%] flex flex-col mx-auto relative bg-white">
        {/* Top image */}
        <div className="top relative">
          <button
            onClick={onClose}
            aria-label="Close form"
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full border border-white text-white text-xl cursor-pointer"
          >
            ✕
          </button>

          <div className="block h-[100px] md:h-[20vh] relative">
            <img
              src={`${prefix}images/forming.webp`}
              alt="Contact form illustration"
              fill
              className="object-cover border-t-2 border-[#26382b] absolute w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Form section */}
        <div className="relative bg-white h-auto p-5 sm:p-10">
          <h2 className="text-lg sm:text-xl text-center font-semibold mb-3 md:mb-6 text-gray-700 uppercase tracking-wide">
            Reserve the last luxury land parcel of Sector 107
          </h2>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-3 tracking-wider roboto_font"
          >
            <div className="grid grid-cols-12 gap-2 md:gap-5">
              {/* Name, Email, Phone fields */}
              {formFields
                .filter((field) => field.name !== "message")
                .map((field) => (
                  <div key={field.name} className="col-span-12 md:col-span-6">
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className={`${inputClasses} ${
                        errors[field.name] ? "border-red-500" : ""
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

              <div className="col-span-12 md:col-span-6">
                <select
                  className={`${inputClasses} ${
                    errors.qualification ? "border-red-500" : ""
                  } text-gray-400`}
                  {...register("qualification", {
                    required: "Qualification is required",
                    validate: (value) =>
                      value !== "Select Qualification" ||
                      "Please select a qualification",
                  })}
                >
                  {selectOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.qualification && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.qualification.message}
                  </p>
                )}
              </div>

              <div className="col-span-12 md:col-span-6">
                <textarea
                  rows={1}
                  placeholder="Message"
                  className={`${inputClasses} ${
                    errors.message ? "border-red-500" : ""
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

            <div className="w-full flex justify-center items-center">
              <button
                type="submit"
                disabled={loading}
                className={`bg-transparent border border-black hover:bg-[#23372c] hover:text-[#fff] cursor-pointer uppercase text-black tracking-[2px] py-1 px-12 mt-5 sm:mt-6 transition duration-300 ease-in-out transform hover:scale-105 ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QueryForm;