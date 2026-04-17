import React, { useEffect, useMemo, useState } from "react";
import { getMovies } from "@/services";
import { setMovies } from "@/redux/slices/movieSlice";
import { useDispatch, useSelector } from "react-redux";
import MovieCard from "./MovieCard";
import InfiniteScroll from "./InfiniteScroll";
import NoResult from "./NoResult";
export default function MovieList() {
    const dispatch = useDispatch();
    const [page, setPage] = useState(1);
    const [isFetching, setIsFetching] = useState(false);
    const { moviesList, movieData, searchkeyword } = useSelector(
        (state) => state.movies,
    );
    const GetMovies = () => {
        setIsFetching(true);
        return getMovies(page).then((data) => {
            dispatch(setMovies(data));
            setIsFetching(false);
        });
    };
    useEffect(() => {
        GetMovies();
    }, [page]);

    const hasMore = useMemo(() => {
        const totalListItem = movieData?.page?.["total-content-items"] || 0;
        if (Math.ceil(totalListItem / 20) > page) {
            return true;
        }
        return false;
    }, [movieData, page]);

    const fetchMore = React.useCallback(() => {
        if (isFetching) return;
        hasMore && setPage((prev) => prev + 1);
    }, [isFetching, hasMore, page]);

    const filteredList = useMemo(() => {
        const keyword = searchkeyword?.trim().toLowerCase();

        if (!keyword) return moviesList;

        return moviesList.filter((movie) =>
            movie?.name?.toLowerCase().includes(keyword),
        );
    }, [searchkeyword, moviesList]);

    return (
        <div>
            {filteredList?.length > 0 ? (
                <div className="grid grid-cols-3 gap-7.5 pt-8">
                    {filteredList?.map((movie, index) => (
                        <div
                            key={`${movie.name}-${index}`}
                            className="animate-card-enter"
                            style={{
                                animationDelay: `${(index % 20) * 60}ms`, // 👈 important for infinite scroll
                            }}
                        >
                            <MovieCard movie={movie} />
                        </div>
                    ))}
                </div>
            ) : (
                <NoResult />
            )}
            {hasMore && <InfiniteScroll loadMore={fetchMore} />}
        </div>
    );
}
