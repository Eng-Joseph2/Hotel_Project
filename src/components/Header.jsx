import { Link, NavLink } from "react-router-dom";
import img2 from "../assets/img2.jpg";
import { useSelector } from "react-redux";
import { useState } from "react";

function Header() {
  const cli = useSelector((e) => e.Count.item);

  const [click, setClick] = useState(false);
  const Handalclick = () => {
    setClick(true);
  };

  const HandalNotCLick = () => {
    setClick(false);
  };

  return (
    <header>
      <div
        style={{
          backgroundImage: `url(${img2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="relative w-full h-[600px] "
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/80"></div>

        {/* Content */}
        <div className="relative sm:flex justify-between sm:px-32 py-3 items-center text-white overflow-x-hidden ">
          <div className="flex ">
            <h1 className="sm:text-3xl sm:mt-5 font-bold sm:ml-0 ml-3 text-2xl mt-3">
              Royal Vista Hotel
            </h1>
            <i
              onClick={Handalclick}
              className={`fa-solid fa-bars sm:hidden ml-32 mt-2 text-2xl ${
                click ? "hidden" : "block"
              }`}
            ></i>

            <i
              onClick={HandalNotCLick}
              className={`fa-solid fa-x sm:hidden ml-32 mt-2 text-2xl ${
                click ? "block" : "hidden"
              }`}
            ></i>
          </div>
          <div
            style={{ display: click === true ? "block" : "" }}
            className=" sm:flex mt-4 sm:space-x-6 sm:space-y-0 space-y-9 hidden"
          >
            <ul className="sm:flex sm:gap-20 text-2xl sm:space-y-0 space-y-16">
              <NavLink to="/">
                {" "}
                <li className=" hover:text-pink-600 ">Home</li>
              </NavLink>
              <NavLink to="/Facilities">
                {" "}
                <li className=" hover:text-pink-600 ">Facilities</li>
              </NavLink>
              <NavLink to="/Room">
                {" "}
                <li className=" hover:text-pink-600 ">Rooms</li>
              </NavLink>
              <NavLink to="/contact">
                {" "}
                <li className=" hover:text-pink-600 ">Contact Us</li>
              </NavLink>
            </ul>
            <div className=" relative">
              <NavLink to="/Booking">
                <i className="fa-solid fa-home mt-1 font-bold text-2xl absolute">
                  <span className=" relative -left-5 -top-6 ">{cli}</span>
                </i>
              </NavLink>
            </div>
          </div>
        </div>

        <div className="relative sm:ml-24 mt-32 text-white">
          <h1 className="sm:text-6xl text-4xl ml-3 font-bold leading-tight  ">
            WELCOME TO <br></br> ROYAL VISIT Hotels
          </h1>
          <p className="w-[300px] mt-6 ml-4  ">
            Book your stay and enjoy Luxury redefined at the most affordable
            rates.
          </p>
          <button className="px-6 py-2 bg-yellow-400 sm:ml-[670px] sm:mt-0 mt-10 ml-32 rounded-2xl">
            BOOK NOW
          </button>
          <h6 className=" text-center mt-8">scroll</h6>
          <i className="fa-solid fa-chevron-down w-[1390px]  rounded-full "></i>
        </div>
      </div>
    </header>
  );
}

export default Header;
