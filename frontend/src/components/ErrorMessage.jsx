import styled from "styled-components";

export function ErrorMessage({ message = "An error occurred" }) {
  return <Error>{message}</Error>;
}

const Error = styled.div`
  text-align: center;
  padding: 3rem;
  color: #f6465d;
  background: #16181c;
  border-radius: 12px;
  border: 1px solid #2f3336;
`;
