/* eslint-disable jsx-a11y/alt-text */
import React, { useState, useEffect } from "react";
import Clock from "react-clock";
import "react-clock/dist/Clock.css";
// import { WiRainMix } from "react-icons/wi";

const Cart = ({ data }) => {
  const [value, setValue] = useState("");
  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);
  if (JSON.stringify(data) !== "{}") {
    return (
      <div className="d-flex flex-column align-items-center gap-2 mt-3">
        <p>
          <Clock value={value} />
        </p>
        <h2>
          {data.name}, {data.sys.country}
        </h2>
        <h1>
          {/* <WiDayCloudy /> */}
          <img
            src={`https://openweathermap.org//img/w/${data.weather[0].icon}.png`}
          />
          {data.main.temp}˚C
        </h1>
        <p>
          {/* <WiRainMix /> */}
          {data.weather[0].main}
        </p>
        <p>Humidity : {data.main.humidity}</p>
        <p>Visibility : {data.visibility / 1000}km</p>
      </div>
    );
  } else {
    return <h1 className="text-center">Loading...</h1>;
  }
};

export default Cart;
