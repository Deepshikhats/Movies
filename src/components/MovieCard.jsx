import React from "react";
import PosterImage from "./PosterImage";
import { BASE_URL } from "../services";

export default function MovieCard({ movie }) {
    const PATH = movie["poster-image"];
    console.log(`${BASE_URL}/images/${PATH}`);
    return (
        <div className="flex flex-col gap-2">

            <div className="w-full aspect-2/3 overflow-hidden rounded-md">
                <PosterImage src={`${BASE_URL}images/${PATH}`}
                    alt={movie.title}
                    className="w-full h-full object-cover" />

            </div>

            <h5 className="text-sm line-clamp-2">{movie.name}</h5>
        </div>
    );
}