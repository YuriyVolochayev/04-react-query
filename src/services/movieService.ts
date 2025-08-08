import axios from "axios";
import type {  Movie } from "../types/movie"; 

const BASE_URL = 'https://api.themoviedb.org/3/search/movie';
const myKey = import.meta.env.VITE_TMDB_TOKEN;

interface FetchMovies {
  results: Movie[];
  total_pages: number;
}

export const fetchMovies = async (query: string, page: number): Promise<{ results: Movie[]; total_pages: number }> => {
  const configObj = {
    params: { query, page },
    headers: {
      Authorization: `Bearer ${myKey}`
    }
  }
  const response = await axios.get<FetchMovies>(BASE_URL, configObj);
  return response.data;
}