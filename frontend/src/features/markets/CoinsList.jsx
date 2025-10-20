import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import { PAGE_SIZES } from "../../../../shared/constants";
import { formatPercentage, formatPrice } from "../../../../shared/utils";
import { Pagination } from "../../components/Pagination";
import { Table } from "../../components/Table";
import { usePagination } from "../../hooks/usePagination";
import { useUserSettings } from "../../hooks/useUserSettings";
import { useCoins } from "./hooks/useCoins";

export function CoinsList() {
  const { page, pageSize, goToNextPage, goToPreviousPage, setPageSize } =
    usePagination();

  const { currency } = useUserSettings();

  const {
    data: coins = [],
    isLoading,
    isError,
    error,
  } = useCoins({
    currency,
    page,
    pageSize,
  });

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [page]);

  const columns = [
    {
      header: "",
      accessor: (coin) => <CoinImage src={coin.image} alt={coin.name} />,
      width: "60px",
    },
    {
      header: "Coin",
      accessor: (coin) => (
        <CoinName>
          <Name>{coin.name}</Name>
          <Symbol>{coin.symbol}</Symbol>
        </CoinName>
      ),
      width: "2fr",
    },
    {
      header: "Price",
      accessor: (coin) => (
        <Price>{formatPrice(coin.current_price, currency)}</Price>
      ),
      align: "right",
    },
    {
      header: "24h %",
      accessor: (coin) => (
        <Change $positive={coin.price_change_percentage_24h >= 0}>
          {formatPercentage(coin.price_change_percentage_24h)}
        </Change>
      ),
      align: "right",
    },
    {
      header: "Highest Price 24h",
      accessor: (coin) => formatPrice(coin.high_24h, currency),
      align: "right",
    },
    {
      header: "Lowest Price 24h",
      accessor: (coin) => formatPrice(coin.low_24h, currency),
      align: "right",
    },
  ];

  return (
    <Container>
      <Title>Cryptocurrency Prices by Market Cap</Title>

      <Controls>
        <Select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
          }}
        >
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>
              {size} per page
            </option>
          ))}
        </Select>
      </Controls>

      <Table
        data={coins.data}
        columns={columns}
        keyExtractor={(coin) => coin.id}
        onRowClick={(coin) => navigate(`/coin/${coin.id}`)}
        loading={isLoading}
        error={isError ? error : undefined}
        emptyMessage="No coins available"
      />

      {coins.data?.length > 0 && (
        <Pagination
          page={page}
          goToNextPage={goToNextPage}
          goToPreviousPage={goToPreviousPage}
        />
      )}
    </Container>
  );
}

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #e7e9ea;
`;

const Controls = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const Select = styled.select`
  padding: 0.75rem 0;
  background: #16181c;
  border: 1px solid #2f3336;
  border-radius: 8px;
  color: #e7e9ea;
  font-size: 0.95rem;
  cursor: pointer;

  &:hover {
    border-color: #3e4144;
  }
`;

const Cell = styled.div`
  display: flex;
  align-items: center;
`;

const CoinImage = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
`;

const CoinName = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const Name = styled.span`
  font-weight: 600;
  color: #e7e9ea;
`;

const Symbol = styled.span`
  font-size: 0.85rem;
  color: #8b98a5;
  text-transform: uppercase;
`;

const Price = styled(Cell)`
  font-weight: 600;
  justify-content: flex-end;
`;

const Change = styled(Cell)`
  font-weight: 600;
  justify-content: flex-end;
  color: ${(props) => (props.$positive ? "#00d084" : "#f6465d")};
`;
