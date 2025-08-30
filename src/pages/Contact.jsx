import { NavLink } from "react-router-dom";
import Footer from "../components/footer";
import { useState } from "react";

function Contact() {
  const [click, setClick] = useState(false);
  const HandalClick = () => {
    setClick(true);
  };
  const HandalCancel = () => {
    setClick(false);
  };
  return (
    <>
      <div className="bg-[#14274A] text-white">
        <div className="sm:flex justify-between sm:px-32 py-3 items-center">
          <div className="flex space-x-32 px-3">
            <h1 className="sm:text-3xl text-2xl font-bold mb-4 md:mb-0">
              Royal Vista Hotel
            </h1>
            <i
              onClick={HandalClick}
              className={`fa-solid fa-bars sm:hidden mt-2 text-2xl ${
                click ? "hidden" : "block"
              }`}
            ></i>

            <i
              onClick={HandalCancel}
              className={`fa-solid fa-x sm:hidden mt-2 text-2xl ${
                click ? "block" : "hidden"
              }`}
            ></i>
          </div>
          <ul
            style={{ display: click === true ? "block" : "" }}
            className="sm:flex sm:gap-20  text-2xl hidden"
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-red-500" : "text-white hover:text-red-400"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/facilities">Facilities</NavLink>
            </li>
            <NavLink to="/Room">
              {" "}
              <li>Rooms</li>
            </NavLink>
            <li>
              <NavLink to="/contact">Contact Us</NavLink>
            </li>
          </ul>
        </div>

        <h1 className="text-center text-5xl font-bold  py-12">Contact Us</h1>
      </div>

      <h1 className="sm:px-32 text-3xl font-bold mt-16 sm:ml-0 ml-5">
        WE ARE HERE FOR YOU
      </h1>
      <p className=" sm:px-32 sm:w-[900px] w-[370px] sm:ml-0 ml-5 leading-9 mt-4">
        At Luxury Hotels, we take our customers seriously. Do you have any
        enquiries, compaints or requests, please forward it to our support desk
        and we will get back to you as soon as possible.
      </p>
      <div className="sm:flex justify-between sm:px-32 mt-10 mb-80">
        <div className="px-7 space-y-10 py-6">
          <h1 className="sm:text-xl text-2xl ">
            516 Xaafada Hodan, <br /> Gobolka Banaadir ,MG SO.
          </h1>
          <a href="https://maps.app.goo.gl/5BbiQkSfLUaM3xs96">
            View map{" "}
            <i className="fa-solid fa-arrow-right-long text-xl pl-2 pt-2"></i>
          </a>
          <p>Phone : +252b611472506</p>
          <p>
            Email : <a href="mailto:royalvisa_hotel@gmal.com"></a>{" "}
            royalvisa_hotel@gmail.com
          </p>
        </div>
        <div>
          <div className="space-y-2">
            <h1 className="sm:ml-3 ml-4">name</h1>
            <input
              className="border-2 sm:border-gray-200 border-gray-500 sm:w-96 w-80 sm:ml-0 ml-5 h-10 outline-none"
              type="text"
              placeholder=""
            />
          </div>
          <div>
            <h1 className="sm:mt-0 mt-4 sm:ml-0 ml-4">Email Address</h1>
            <input
              className="border-2 sm:border-gray-200 sm:w-96 w-80 border-gray-500 sm:ml-0 ml-5 h-10 outline-none"
              type="text"
              placeholder=""
            />
          </div>
          <div>
            <h1 className="sm:mt-0 mt-5 sm:ml-0 ml-4">Massage</h1>
            <input
              className="border-2 sm:border-gray-200 border-gray-500 sm:w-96 w-80 sm:ml-0 ml-4 h-[300px] outline-none px-2 py-0"
              type="text"
              placeholder=""
            />
          </div>
          <button className="px-5 py-2 bg-yellow-300  sm:ml-72 ml-60">
            Summit
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;
