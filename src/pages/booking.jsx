import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem } from "../reduix/reduce/cont";

function Booking() {
  const cart = useSelector((state) => state.Count.cartItems);
  const dis = useDispatch();

  return (
    <div>
      {/* Header */}

      {/* Booking content */}
      <div className="p-10 min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Your Booking Cart</h1>

        {cart.length === 0 ? (
          <p className="text-gray-600">No rooms booked yet.</p>
        ) : (
          <div className="space-y-4">
            {cart.map((room, index) => (
              <div
                key={index}
                className="border bg-white p-4 rounded shadow flex justify-between items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={room.Image}
                    alt={room.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <h2 className="font-bold text-lg">{room.name}</h2>
                    <p className="text-gray-700">{room.price}</p>
                  </div>
                </div>
                <button
                  onClick={() => dis(removeItem(index))}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Booking;
