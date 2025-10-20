import styled from "styled-components";

export function Pagination({ page, goToNextPage, goToPreviousPage }) {
  return (
    <Container>
      <PageButton onClick={() => goToPreviousPage()} disabled={page === 1}>
        Previous
      </PageButton>
      <PageInfo>Page {page}</PageInfo>
      <PageButton onClick={() => goToNextPage()}>Next</PageButton>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const PageButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #16181c;
  border: 1px solid #2f3336;
  border-radius: 8px;
  color: #e7e9ea;
  font-weight: 600;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #1a1d23;
    border-color: #1d9bf0;
    color: #1d9bf0;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PageInfo = styled.span`
  color: #8b98a5;
`;
