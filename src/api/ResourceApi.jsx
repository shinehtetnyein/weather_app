import axios from "axios";
export const api = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});
export const api_key = "f4b9311f1ab0ce09d3e7884e7835ea82";
