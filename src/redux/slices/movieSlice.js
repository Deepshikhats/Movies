import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  moviesList: [],
  movieData: {},
  searchkeyword: "",
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setMovies: (state, action) => {
      state.movieData = action.payload;
      state.moviesList =
        Number(action.payload?.page?.["page-num-requested"]) === 1
          ? action.payload.page["content-items"].content
          : [
              ...state.moviesList,
              ...action.payload.page["content-items"].content,
            ];
    },
    setSearchkeyword: (state, action) => {
      state.searchkeyword = action.payload;
    },
  },
});

export const { setMovies, setSearchkeyword } = moviesSlice.actions;

export default moviesSlice.reducer;
