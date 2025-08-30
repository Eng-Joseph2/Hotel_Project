import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <>
      <div className="bg-[#14274A] sm:flex justify-between sm:px-32 sm:space-y-0 space-y-10 text-white pt-8 mt-6 ">
        <div className="sm:space-y-2 space-y-6 sm:ml-0 ml-4">
          <h1 className="text-3xl font-bold ">Royal Visit Hotel</h1>
          <h5>Road Km4 </h5>
          <h2>+252615561168</h2>
          <h3>RoyalVisit8@gmail.com</h3>
        </div>

        <div className="sm:space-y-2 space-y-6 sm:ml-0 ml-4">
          <h1 className="text-3xl font-bold">Rooms</h1>
          <NavLink to="/">
            {" "}
            <h1>Home </h1>
          </NavLink>
          <NavLink to="/Facilities">
            {" "}
            <h1>Facilities</h1>
          </NavLink>
          <NavLink to="/Room">
            {" "}
            <h1>Rooms</h1>
          </NavLink>
          <NavLink to="/contact">
            {" "}
            <h1> contac us</h1>
          </NavLink>
        </div>

        <div className="space-y-2">
          <h1>facbook</h1>
          <h1>Twiter</h1>
          <h1>Instagram</h1>
        </div>

        <div className=" space-y-3 ">
          <h6>subscribe to our Newsletter</h6>
          <div>
            <input
              className="px-5  sm:w-80 w-60 sm:ml-0  h-10 border-2 border-yellow-500"
              type="Email"
              placeholder="Email Address"
            />
            <button className="px-5 py-2 bg-yellow-500 ">Ok</button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Footer;
