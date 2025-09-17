import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    const handlePrevious = () => {
        if (currentPage > 1) onPageChange(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) onPageChange(currentPage + 1);
    };

    return (
        <nav className="flex items-center justify-center gap-x-2 mt-6" aria-label="Pagination">

            <button
                type="button"
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className="cursor-pointer flex items-center gap-x-1 rounded-lg px-3 py-2 text-xs text-gray-800 
                hover:bg-gray-100 focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none">
                <ChevronLeftIcon className="h-4 w-4" />
                <span>Previous</span>
            </button>

            <div className="flex items-center gap-x-1">
                {Array.from({ length: totalPages }).map((_, index) => {
                    const page = index + 1;
                    return (
                        <button
                            key={page}
                            type="button"
                            onClick={() => onPageChange(page)}
                            className={`cursor-pointer rounded-lg px-3 py-2 text-xs 
                                ${page === currentPage
                                    ? "bg-gray-200 text-gray-800"
                                    : "text-gray-800 hover:bg-gray-100 focus:bg-gray-100"
                                }`}>
                            {page}
                        </button>
                    );
                })}
            </div>

            <button
                type="button"
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="cursor-pointer flex items-center gap-x-1 rounded-lg px-3 py-2 text-xs text-gray-800 
                    hover:bg-gray-100 focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none">
                <span>Next</span>
                <ChevronRightIcon className="h-4 w-4" />
            </button>

        </nav>
    );
};

export default Pagination;
