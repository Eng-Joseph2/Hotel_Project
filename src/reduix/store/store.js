import { combineReducers, configureStore } from "@reduxjs/toolkit";
import count1 from "../reduce/cont";
import storage from "redux-persist/lib/Storage";
import persistReducer from "redux-persist/es/persistReducer";
const confi = {
  key: "root",
  storage,
};
const AllReduce = combineReducers({
  Count: count1,
});

const reducers = persistReducer(confi, AllReduce);
const store = configureStore({
  reducer: reducers,
});

export default store;
