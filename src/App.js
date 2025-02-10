import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Form from "./components/Form.jsx";
import Cart from "./components/Cart.jsx";
import React, { useEffect, useState } from "react";
import { api } from "./api/ResourceApi.jsx";
import { api_key } from "./api/ResourceApi.jsx";
const App = () => {
  const [country, setCountry] = useState("Yangon");
  const [data, setData] = useState({});

  const fetchWeather = async (country_name) => {
    if (country_name !== undefined) {
      setCountry(country_name);
    }
    try {
      const res = await api.get(`/weather?q=${country}&appid=${api_key}`);
      setData(res.data);
    } catch {
      console.log("Error occurs....");
    }
    // console.log(country);
  };
  useEffect(() => {
    fetchWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country]);
  return (
    <div className="bg-light min-vh-100 d-flex justify-content-center align-items-center">
      <div className="shadow-lg">
        <Form fetchWeather={fetchWeather} />
        <Cart data={data} />
      </div>
    </div>
  );
};

export default App;
