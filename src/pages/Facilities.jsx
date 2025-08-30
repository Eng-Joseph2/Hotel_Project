import Header from "../components/Header";
import img6 from "../assets/img6.png";
import img7 from "../assets/img7.png";
import img8 from "../assets/img8.png";
import img9 from "../assets/img9.png";
import img10 from "../assets/img10.png";
import img11 from "../assets/img_last.png";
import Footer from "../components/footer";
function Facilities() {
  return (
    <>
      <h1 className="text-center text-6xl mt-6 font-bold">Facilities</h1>
      <p className=" sm:w-[900px] w-[370px] ml-4 sm:ml-80 mt-5 leading-10">
        We want your stay at our lush hotel to be truly unforgettable. That is
        why we give special attention to all of your needs so that we can ensure
        an experience quite uniquw. Luxury hotels offers the perfect setting
        with stunning views for leisure and our modern luxury resort facilities
        will help you enjoy the best of all.{" "}
      </p>

      <img
        className=" sm:w-[1200px] sm:h-[800px] w-[360px] h-[340px] mt-10 sm:ml-40 ml-4 rounded-lg"
        src={img6}
        alt=""
      />
      <img
        className=" sm:w-[1200px] sm:h-[800px] mt-16 sm:ml-40 w-[360px] h-[340px] ml-4 rounded-lg"
        src={img7}
        alt=""
      />
      <img
        className=" sm:w-[1200px] sm:h-[800px] mt-16 sm:ml-40 w-[360px] h-[340px] ml-4 rounded-lg"
        src={img8}
        alt=""
      />
      <img
        className=" sm:w-[1200px] sm:h-[800px] mt-16 sm:ml-40 w-[360px] h-[340px] ml-4 rounded-lg"
        src={img9}
        alt=""
      />
      <img
        className=" sm:w-[1200px] sm:h-[800px] mt-16 sm:ml-40 mb-11 ml-4 w-[360px] h-[340px]"
        src={img10}
        alt=""
      />
      <img
        className=" sm:w-[1200px] sm:h-[800px] mt-16 sm:ml-40 ml-4 w-[360px] h-[340px] mb-20"
        src={img11}
        alt=""
      />

      <div className="text-center mt-7">
        <h1 className="text-3xl font-bold leading-snug">Testiminilois</h1>
        <h3 className="mt-3">
          "Calm, Serene, Retro - What a way to relax and enjoy"
        </h3>
        <h6 className="mt-3"> Mr. and Mrs. Baxter, UK</h6>
        <i className="fa-solid fa-chevron-left border-2 border-yellow-300 bg-yellow-300 rounded-full  "></i>
        <i className="fa-solid fa-chevron-right  border-2 border-yellow-300 bg-yellow-300 rounded-full ml-5  "></i>
      </div>

      <Footer />
    </>
  );
}
export default Facilities;
