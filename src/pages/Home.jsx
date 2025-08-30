import img4 from "../assets/img4.png";
import img23 from "../assets/img23.jpg";
import img25 from "../assets/img25.jpg";
import img3 from "../assets/img3.png";
import Footer from "../components/footer";

function Home() {
  return (
    <>
      <h1 className="mt-6 text-center font-bold">
        All our room types are including complementary breakfast
      </h1>
      ;
      <div className="sm:flex justify-between sm:px-32 mt-10 ">
        <div>
          <h1 className="sm:text-5xl text-4xl sm:ml-0 ml-3 font-bold">
            Luxury redefined
          </h1>
          <p className="sm:w-[500px] w-[300px] leading-normal mt-6 sm:ml-0 ml-3">
            Our rooms are designed to transport you into an environment made for
            leisure. Take your mind off the day-to-day of home life and find a
            private paradise for yourself.
          </p>
          <button className="mt-10 bg-yellow-300 px-12 py-3 rounded-lg sm:ml-0 ml-3">
            expolore{" "}
          </button>
        </div>
        <img
          className="sm:w-[500px] w-[360px] rounded-2xl sm:h-[300px] h-[200px] sm:mt-0 mt-3 sm:ml-0 ml-3 mb-10"
          src={img4}
          alt=""
        />
      </div>
      <div
        className=" sm:flex justify-between sm:px-32 mt-4
       "
      >
        <div>
          <h1 className="sm:text-4xl text-2xl sm:ml-0 ml-3 font-bold">
            {" "}
            Leave Your Worries in The Sand
          </h1>
          <p className="sm:w-[500px] w-[300px] sm:ml-0 ml-3  leading-normal mt-4">
            We love life at the beach. Being close to the ocean with access to
            endless sandy beach ensures a relaxed state of mind. It seems like
            time stands still watching the ocean.
          </p>
          <button className="mt-10 bg-yellow-300 px-12 py-3 rounded-lg">
            expolore{" "}
          </button>
        </div>
        <img
          className="sm:w-[500px] w-[370px]  rounded-2xl sm:h-[300px] h-[200px] sm:mt-0 mt-3 mb-10"
          src={img3}
          alt=""
        />
      </div>
      <div className="text-center mt-3">
        <h1 className="text-3xl font-bold">
          Come and enjoy one of a <br></br> Kind Experince{" "}
        </h1>
        <p className="sm:w-[560px] w-[340px] sm:ml-[500px] mt-2 ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta maxime
          esse totam ducimus laudantium tempora eveniet, optio alias nesciunt?
          Vero.
        </p>
      </div>
      <div className="sm:grid sm:grid-cols-3 grid grid-cols-1   sm:px-32 sm:gap-28 gap-12 sm:ml-0 ml-5 mt-10  ">
        <div className="flex gap-5 ">
          <img className="w-20 h-20 rounded-full" src={img23} alt="" />
          <div>
            <h1 className="font-bold text-xl">Wood Fire</h1>
            <p>
              Saggist, facilies marrius sed <br></br> vitea habbinet dolor sit
            </p>
          </div>
        </div>

        <div className="flex gap-5">
          <img className="w-20 h-20 rounded-full" src={img23} alt="" />
          <div>
            <h1 className="font-bold text-xl">Wood Fire</h1>
            <p>
              Saggist, facilies marrius sed <br></br> vitea habbinet dolor sit
            </p>
          </div>
        </div>

        <div className="flex gap-5">
          <img className="w-20 h-20 rounded-full" src={img23} alt="" />
          <div>
            <h1 className="font-bold text-xl">Wood Fire</h1>
            <p>
              Saggist, facilies marrius sed <br></br> vitea habbinet dolor sit
            </p>
          </div>
        </div>

        <div className="flex gap-5">
          <img className="w-20 h-20 rounded-full" src={img23} alt="" />
          <div>
            <h1 className="font-bold text-xl">Wood Fire</h1>
            <p>
              Saggist, facilies marrius sed <br></br> vitea habbinet dolor sit
            </p>
          </div>
        </div>

        <div className="flex gap-5">
          <img className="w-20 h-20 rounded-full" src={img23} alt="" />
          <div>
            <h1 className="font-bold text-xl">Wood Fire</h1>
            <p>
              Saggist, facilies marrius sed <br></br> vitea habbinet dolor sit
            </p>
          </div>
        </div>

        <div className="flex gap-5">
          <img className="w-20 h-20 rounded-full" src={img23} alt="" />
          <div>
            <h1 className="font-bold text-xl">Wood Fire</h1>
            <p>
              Saggist, facilies marrius sed <br></br> vitea habbinet dolor sit
            </p>
          </div>
        </div>
      </div>
      {/* testomonia */}
      <h1 className="text-center mt-32 font-bold text-4xl text-gray-700 ">
        what Our cilent said
      </h1>
      <div className="sm:flex sm:space-y-0 space-y-8 justify-center gap-20 mt-20">
        <div className="border-2 border-gray-400 sm:w-[590px] sm:h-[240px] flex gap-6 rounded-xl  ">
          <img
            className="sm:w-40 sm:h-40 w-24 h-24 object-cover border-2 border-gray-400 rounded-full mt-5"
            src={img25}
            alt=""
          />
          <div>
            <h1 className="font-bold sm:text-xl mt-5">
              "The best expreience we Ever had"
            </h1>
            <p className="mt-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
              adipisci et voluptatum ab quod eveniet quia perspiciatis ad
              excepturi sunt?
            </p>

            <div className=" space-y-5 text-gray-600 mt-5">
              <h1>joseph yakub</h1>
              <p>Mogsidho Somalia</p>
            </div>
          </div>
        </div>
        {/* 2 */}

        <div className="border-2 border-gray-400 sm:w-[590px] sm:h-[240px] flex gap-6 rounded-xl  ">
          <img
            className="sm:w-40 sm:h-40 w-24 h-24 object-cover border-2 border-gray-400 rounded-full mt-5"
            src={img25}
            alt=""
          />
          <div>
            <h1 className="font-bold sm:text-xl mt-5">
              "The best expreience we Ever had"
            </h1>
            <p className="mt-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
              adipisci et voluptatum ab quod eveniet quia perspiciatis ad
              excepturi sunt?
            </p>

            <div className="space-y-5 text-gray-600 mt-5">
              <h1>joseph yakub</h1>
              <p>Mogsidho Somalia</p>
            </div>
          </div>
        </div>
      </div>
      {/* section 2 */}
      <div className="sm:flex sm:space-y-0 space-y-7  justify-center gap-20 mt-20">
        <div className="border-2 border-gray-400 sm:w-[590px] sm:h-[240px] flex gap-6 rounded-xl  ">
          <img
            className="sm:w-40 sm:h-40 w-24 h-24 object-cover border-2 border-gray-400 rounded-full mt-5"
            src={img25}
            alt=""
          />
          <div>
            <h1 className="font-bold sm:text-xl mt-5">
              "The best expreience we Ever had"
            </h1>
            <p className="mt-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
              adipisci et voluptatum ab quod eveniet quia perspiciatis ad
              excepturi sunt?
            </p>

            <div className=" space-y-5 text-gray-600 mt-5">
              <h1>joseph yakub</h1>
              <p>Mogsidho Somalia</p>
            </div>
          </div>
        </div>
        {/* 2 */}

        <div className="border-2 border-gray-400 sm:w-[590px] sm:h-[240px] flex gap-6 rounded-xl  ">
          <img
            className="sm:w-40 sm:h-40 w-24 h-24 object-cover border-2 border-gray-400 rounded-full mt-5"
            src={img25}
            alt=""
          />
          <div>
            <h1 className="font-bold sm:text-xl mt-5">
              "The best expreience we Ever had"
            </h1>
            <p className="mt-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
              adipisci et voluptatum ab quod eveniet quia perspiciatis ad
              excepturi sunt?
            </p>

            <div className="space-y-5 text-gray-600 mt-5">
              <h1>joseph yakub</h1>
              <p>Mogsidho Somalia</p>
            </div>
          </div>
        </div>
      </div>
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

export default Home;
