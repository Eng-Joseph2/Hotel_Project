import Header from "../components/Header";
import Data from "../constants/Data";
import Footer from "../components/footer";
import RoomProduct from "../components/RoomProduct";

function Room() {
  return (
    <>
      <div className="sm:grid sm:grid-cols-3  sm:gap-6 sm:ml-32 mt-16 mb-8 sm:space-y-0 space-y-20 ml-10">
        {Data.map((room) => (
          <RoomProduct room={room} />
        ))}
      </div>

      <Footer />
    </>
  );
}

export default Room;
