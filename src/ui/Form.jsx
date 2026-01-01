import React, { useRef, useState } from "react";
import Imgcard from "./imgcard";
import Usercard from "./Usercard";

const Form = () => {
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phonenumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [showUser, setShowUser] = useState(false);

  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const handleClick = () => {
    fileInputRef.current.click(); // simulate click on hidden input
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleForm = () => {
    if (
      !preview ||
      !firstname ||
      !lastname ||
      !email ||
      !phonenumber ||
      !address ||
      !city
    ) {
      alert("No Field Should be Empty!!!");
      return;
    }
    setShowUser(true);
  };
  return (
    <>
      {!showUser ? (
        <div className="min-h-screen bg-gradient-to-r from-red-600 via-gray-900 to-black flex justify-center items-center">
          <form className="border-4 border-gray-600 w-[60%] justify-evenly flex items-center gap-8 px-4 py-8">
            <div
              onClick={handleClick}
              className="flex items-center justify-center relative cursor-pointer overflow-hidden w-full lg:w-[30%] h-[300px] rounded-lg bg-white w-full"
            >
              {preview && (
                <Imgcard
                  preview={preview}
                  className="absolute top-0 right-0 bottom-0 left-0 w-full h-[300px]"
                />
              )}
              <p>Upload Image</p>
              <input
                type="file"
                name=""
                accept="image/*"
                ref={fileInputRef}
                onChange={handleChange}
                className="absolute top-0 right-0 bottom-0 left-0 z-30 hidden"
              />
            </div>
            <div className="w-full lg:w-[70%] grid grid-cols-2 lg:grid-cols-2 gap-8">
              <div className="flex flex-col ">
                <label className="text-white font-bold">Firstname:</label>
                <input
                  value={firstname}
                  type="text"
                  className="w-full py-1 px-4 outline-none rounded-none mt-1"
                  placeholder="Enter your name"
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-white font-bold">Lastname:</label>
                <input
                  // value={lastname}
                  value={lastname}
                  type="text"
                  placeholder="Enter your lastname"
                  className="w-full py-1 px-4 outline-none rounded-none mt-1"
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-white font-bold">Email:</label>
                <input
                  value={email}
                  type="email"
                  placeholder="Enter your email"
                  className="w-full py-1 px-4 outline-none rounded-none mt-1"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-white font-bold">Phone number:</label>
                <input
                  value={phonenumber}
                  type="text"
                  placeholder="Enter your number"
                  className="w-full py-1 px-4 outline-none rounded-none mt-1"
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-white font-bold">Address:</label>
                <input
                  value={address}
                  type="text"
                  placeholder="Enter your address"
                  className="w-full py-1 px-4 outline-none rounded-none mt-1"
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-white font-bold">City:</label>
                <input
                  value={city}
                  type="text"
                  placeholder="Enter your city"
                  className="w-full py-1 px-4 outline-none rounded-none mt-1"
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div className="flex justify-center">
                <span
                  onClick={handleForm}
                  className="flex items-center justify-center cursor-pointer text-white bg-red-600 p-2 rounded-full w-40 hover:bg-red-800"
                >
                  Submit file
                </span>
              </div>
            </div>
          </form>
        </div>
      ) : (
        <Usercard
          preview={preview}
          firstname={firstname}
          lastname={lastname}
          email={email}
          phonenumber={phonenumber}
          address={address}
          city={city}
        />
      )}
    </>
  );
};

export default Form;
