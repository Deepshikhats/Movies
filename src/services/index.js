import axios from "axios";

export const BASE_URL = import.meta.env.VITE_API_BASE_URL;

axios.defaults.baseURL = BASE_URL;

export const getMovies = async (page) => {
  try {
    const response = await axios.get(`/data/page${page}.json`);
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error;
  }
};
