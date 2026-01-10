import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { buyIcecream } from "../Redux/ActionCreators/BuyIcecream";

const CakeShop2 = () => {
  const Icecreams = useSelector((state) => state.iceCream.numOfIcecreams);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Icecreams:{Icecreams}</h1>
      <button onClick={() => dispatch(buyIcecream())}>Buy Icecreams</button>
    </div>
  );
};

export default React.memo(CakeShop2);
