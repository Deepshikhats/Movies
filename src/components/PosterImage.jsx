import { useState } from "react";

export default function PosterImage({
    src,
    alt,
    className = "",
}) {
    const [hasError, setHasError] = useState(false);

    if (hasError || !src) {
        return (
            <div
                className={`flex items-center justify-center bg-gray-800 text-gray-400 ${className}`}
            >
                <span className="text-xs text-center px-2">
                    No Image
                </span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={() => setHasError(true)}
        />
    );
}