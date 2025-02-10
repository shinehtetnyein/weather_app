import React, { useRef } from "react";

const Form = ({ fetchWeather }) => {
  const searchKey = useRef("");

  // const [key, setKey] = useState("");
  // const showSearchKey = () => {
  //   console.log(key);
  // };
  return (
    <div className="w-100 px-5 py-2 gap-2 d-flex justify-content-center mt-3">
      <input
        type="text"
        className="form-control"
        ref={searchKey}
        // onChange={(e) => setKey(e.target.value)}
        placeholder="Enter country..."
      />
      <input
        type="button"
        onClick={() => fetchWeather(searchKey.current.value)}
        value="Search"
        className="btn bg-dark text-white"
      />
    </div>
  );
};

export default Form;
