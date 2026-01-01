import React from "react";
import Imgcard from "./imgcard";

const Usercard = ({
  preview,
  firstname,
  lastname,
  email,
  phonenumber,
  address,
  city,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-red-600 via-gray-900 to-black flex justify-center items-center">
      <form className="border-4 border-gray-600 w-[60%] justify-evenly flex items-center gap-8 px-4 py-8">
        <div className="flex items-center justify-center relative cursor-pointer overflow-hidden w-full lg:w-[30%] h-[300px] rounded-lg bg-white w-full">
          <Imgcard
            preview={preview}
            className="absolute top-0 right-0 bottom-0 left-0 w-full h-[300px]"
          />
        </div>
        <div className="w-full lg:w-[70%] grid grid-cols-2 lg:grid-cols-2 gap-8">
          <div className="flex flex-col ">
            <label className="text-white font-bold">
              FirstName: {firstname}
            </label>
          </div>

          <div className="flex flex-col">
            <label className="text-white font-bold">LastName: {lastname}</label>
          </div>

          <div className="flex flex-col">
            <label className="text-white font-bold">Email:{email}</label>
          </div>

          <div className="flex flex-col">
            <label className="text-white font-bold">
              Phone number: {phonenumber}
            </label>
          </div>

          <div className="flex flex-col">
            <label className="text-white font-bold">Address:{address}</label>
          </div>

          <div className="flex flex-col">
            <label className="text-white font-bold">City:{city}</label>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Usercard;
