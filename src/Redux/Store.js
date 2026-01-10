import { combineReducers, createStore } from "redux";
import { cakeReducer, iceCreamReducer } from "./Reducers/Reducers";

const rootReducer = combineReducers({
  cake: cakeReducer,
  iceCream: iceCreamReducer,
});
export const store = createStore(rootReducer);
// console.log("cake shop state", store.getState());
// const unsubscribe = store.subscribe(() =>
//   console.log("updated state", store.getState())
// );

// unsubscribe();
