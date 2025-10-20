import styled from "styled-components";

export function LoadingMessage({ message = "Loading..." }) {
  return <Loading>{message}</Loading>;
}

const Loading = styled.div`
  text-align: center;
  padding: 3rem;
  color: #8b98a5;
  font-size: 1.1rem;
`;
