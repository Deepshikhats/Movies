import { useEffect, useRef } from "react";

export default function InfiniteScroll({ loadMore }) {
    const ref = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    loadMore();
                }
            },
            {
                rootMargin: "300px 0px", // 👈 key fix
                threshold: 0,
            }
        );

        const el = ref.current;
        if (el) observer.observe(el);

        return () => {
            if (el) observer.unobserve(el);
        };
    }, [loadMore]);

    return <div ref={ref} className="h-80" />;
}