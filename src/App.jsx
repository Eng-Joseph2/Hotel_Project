import { Route, Routes, useLocation } from "react-router-dom";

import Facilities from "./pages/Facilities";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Room from "./pages/Rooms";
import { Provider } from "react-redux";
import store from "./reduix/store/store";
import Header from "./components/Header";
import { useEffect } from "react";
import Booking from "./pages/booking";
import { persistStore } from "redux-persist";

function App() {
  const location = useLocation();

  const isContactPage = location.pathname === "/contact";

  const persior = persistStore(store);

  return (
    <>
      <Provider store={store}>
        {!isContactPage && <Header />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Facilities" element={<Facilities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Room" element={<Room />} />
          <Route path="/Booking" element={<Booking />} />
        </Routes>
      </Provider>
    </>
  );
}
export default App;
