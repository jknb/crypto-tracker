import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #0f1419;
    color: #e7e9ea;
    line-height: 1.6;
  }

  #root {
    min-height: 100vh;
  }

  a {
    color: #1d9bf0;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: #1a8cd8;
    }
  }

  button {
    cursor: pointer;
    border: none;
    outline: none;
    font-family: inherit;
  }

  input {
    font-family: inherit;
    outline: none;
  }

  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #16181c;
  }

  ::-webkit-scrollbar-thumb {
    background: #2f3336;
    border-radius: 4px;

    &:hover {
      background: #3e4144;
    }
  }
`;

export default GlobalStyles;
