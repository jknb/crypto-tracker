import { useSearchParams } from "react-router-dom";

import { DEFAULT_PAGE_SIZE } from "../../../shared/constants";

export const usePagination = (
  initialPage = 1,
  initialPageSize = DEFAULT_PAGE_SIZE
) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parseInt(searchParams.get("page")) || initialPage;
  const pageSize = parseInt(searchParams.get("pageSize")) || initialPageSize;

  const setPage = (newPage) => {
    setSearchParams(
      { page: newPage.toString(), pageSize: pageSize.toString() },
      { replace: true }
    );
  };

  const handlePageSizeChange = (newSize) => {
    setSearchParams(
      { page: "1", pageSize: newSize.toString() },
      { replace: true }
    );
  };

  const goToNextPage = () => setPage(page + 1);
  const goToPreviousPage = () => setPage(Math.max(page - 1, 1));

  return {
    page,
    setPage,
    pageSize,
    setPageSize: handlePageSizeChange,
    goToNextPage,
    goToPreviousPage,
  };
};
