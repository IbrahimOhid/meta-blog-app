import React from "react";

const NewsLetter = () => {
  return (
    <div className="container-section">
      <div className="relative isolate overflow-hidden bg-[#020D23] px-6 py-16 shadow-2xl rounded-2xl sm:rounded-3xl  ">
        <h2 className="mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Sign Up for Your Newsletter
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-lg leading-8 text-gray-300">
          Get the latest news, updates, and offers straight to your inbox
        </p>
        <div className="mx-auto text-center pt-5">
          <button
            type="submit"
            className="flex-none rounded-md bg-white cursor-pointer px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
