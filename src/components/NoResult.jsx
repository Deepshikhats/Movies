export default function NoResults() {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <p className="text-sm">No results found</p>
            <p className="text-xs text-gray-500 mt-1">
                Try a different search keyword
            </p>
        </div>
    );
}