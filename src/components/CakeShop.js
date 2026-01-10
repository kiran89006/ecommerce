import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { buyCake } from "../Redux/ActionCreators/BuyCake";

const CakeShop = () => {
  const cakes = useSelector((state) => state.cake.numOfCakes);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Cakes: {cakes}</h1>
      <button onClick={() => dispatch(buyCake())}>Buy Cake</button>
    </div>
  );
};

export default React.memo(CakeShop);
