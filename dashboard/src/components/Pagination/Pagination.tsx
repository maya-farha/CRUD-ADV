import { Button, Image } from "react-bootstrap";
import type { PaginationProps } from "../../interfaces/interfaces";
import "./Pagination.css";
function Pagination({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="text-center">
      <Button
        className="btnPagination rounded-circle bg-transparent "
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <Image src="/assets/icons/Prev.png" alt="Prev.png"></Image>
      </Button>

      {pageNumbers.map((number) => (
        <Button
          key={number}
          onClick={() => onPageChange(number)}
          className={` btnPagination rounded-circle ${
            currentPage === number
              ? "btn-warning text-white"
              : "bg-transparent text-black"
          }`}
        >
          {number}
        </Button>
      ))}

      <button
        className="btnPagination rounded-circle bg-transparent "
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <Image src="/assets/icons/Next.png" alt="Next.png"></Image>
      </button>
    </div>
  );
}

export default Pagination;
