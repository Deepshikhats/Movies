import React, { useState, useRef, useEffect } from "react";
import BackArrow from "@/assets/Back.png";
import Search from "@/assets/search.png";
import { useDispatch, useSelector } from "react-redux";
import { setSearchkeyword } from "@/redux/slices/movieSlice";

export default function Header() {
    const dispatch = useDispatch();
    const { movieData, searchkeyword } = useSelector((state) => state.movies);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const inputRef = useRef(null);



    return (
        <header className="fixed top-0 left-0 right-0 z-10">
            <div className="relative pt-9 flex justify-between items-center px-9 h-17.5 bg-[#171717]">

                {/* LEFT */}
                <div className="flex gap-3 items-center">
                    <img src={BackArrow} alt="Back" className="w-4 h-4" />
                    <h3 className="text-white">{movieData?.page?.title}</h3>
                </div>



                {isSearchOpen ? (
                    <div className="flex items-center gap-3 w-1/2 min-w-40 bg-[#2a2a2a] px-3 py-1 rounded-md
                                       outline-none border border-gray-600
                                       transition-all duration-200">
                        <input
                            ref={inputRef}
                            type="text"
                            value={searchkeyword}
                            onChange={(e) => dispatch(setSearchkeyword(e.target.value))}
                            placeholder="Search..."
                            className="w-full text-white text-sm outline-none"
                        />
                        <span
                            className="cursor-pointer text-red-600"
                            onClick={() => {
                                dispatch(setSearchkeyword(""));
                                setIsSearchOpen(false);
                            }}
                        >
                            x
                        </span>
                    </div>
                ) : <img
                    src={Search}
                    alt="Search"
                    className="w-4 h-4 cursor-pointer"
                    onClick={() => setIsSearchOpen(true)}
                />}
            </div>

            {/* Gradient */}
            <div
                className="pointer-events-none absolute -bottom-10 left-0 right-0 h-10
                bg-linear-to-b from-[#171717] via-[#171717]/80 to-transparent
                backdrop-blur-md"
            />
        </header>
    );
}