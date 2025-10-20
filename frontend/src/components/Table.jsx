import styled from "styled-components";

import { ErrorMessage } from "./ErrorMessage";
import { LoadingMessage } from "./LoadingMessage";

export function Table({
  data = [],
  columns,
  keyExtractor,
  onRowClick,
  loading,
  error,
  emptyMessage = "No data available",
}) {
  if (loading) {
    return (
      <Container>
        <LoadingMessage message="Loading..." />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <ErrorMessage message={`Error: ${error.message}`} />
      </Container>
    );
  }

  if (data.length === 0) {
    return (
      <Container>
        <ErrorMessage message={emptyMessage} />
      </Container>
    );
  }

  const gridColumns = columns.map((col) => col.width || "1fr").join(" ");

  return (
    <Container>
      <TableHeader $gridColumns={gridColumns}>
        {columns.map((col, idx) => (
          <HeaderCell key={idx} $align={col.align}>
            {col.header}
          </HeaderCell>
        ))}
      </TableHeader>

      {data.map((row) => (
        <TableRow
          key={keyExtractor(row)}
          $gridColumns={gridColumns}
          $clickable={!!onRowClick}
          onClick={() => onRowClick?.(row)}
        >
          {columns.map((col, idx) => {
            const value =
              typeof col.accessor === "function"
                ? col.accessor(row)
                : row[col.accessor];

            return (
              <Cell key={idx} $align={col.align}>
                {value}
              </Cell>
            );
          })}
        </TableRow>
      ))}
    </Container>
  );
}

const Container = styled.div`
  background: #16181c;
  border-radius: 12px;
  border: 1px solid #2f3336;
  overflow: hidden;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.$gridColumns};
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: #1a1d23;
  border-bottom: 1px solid #2f3336;
  font-weight: 600;
  font-size: 0.9rem;
  color: #8b98a5;
`;

const HeaderCell = styled.div`
  text-align: ${(props) => props.$align || "left"};
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.$gridColumns};
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #2f3336;
  transition: background 0.2s ease;
  cursor: ${(props) => (props.$clickable ? "pointer" : "default")};

  &:hover {
    background: ${(props) => (props.$clickable ? "#1a1d23" : "transparent")};
  }

  &:last-child {
    border-bottom: none;
  }
`;

const Cell = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${(props) => {
    switch (props.$align) {
      case "right":
        return "flex-end";
      case "center":
        return "center";
      default:
        return "flex-start";
    }
  }};
`;
