import { useDispatch } from "react-redux";
import { increment } from "../reduix/reduce/cont";

function RoomProduct({ room }) {
  const dis = useDispatch();
  const HandalCli = () => {
    dis(increment(room)); // gudbi room data
  };

  return (
    <div
      key={room.id}
      className="max-w-80 max-h-96 border border-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200"
    >
      <img
        src={room.Image}
        alt={room.name}
        className="h-32 w-full object-cover"
      />
      <div className="flex justify-between mt-7 text-lg">
        <h2 className="font-bold text-base">{room.name}</h2>
        <p className="text-gray-800">{room.price}</p>
      </div>

      <button onClick={HandalCli} className="w-full bg-yellow-400 h-12 mt-4">
        Book
      </button>
    </div>
  );
}
export default RoomProduct;
