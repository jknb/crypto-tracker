import { Link } from "react-router-dom";
import styled from "styled-components";

export function Header({ homeTitle, navLinks }) {
  return (
    <HeaderContainer>
      <HeaderContent>
        <HomeLink to="/">{homeTitle}</HomeLink>
        <Nav>
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </Nav>
      </HeaderContent>
    </HeaderContainer>
  );
}

const HeaderContainer = styled.header`
  background: #16181c;
  border-bottom: 1px solid #2f3336;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
`;

const HeaderContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const HomeLink = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1d9bf0;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    color: #1a8cd8;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
`;

const NavLink = styled(Link)`
  color: #e7e9ea;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  transition: all 0.2s ease;

  &:hover {
    background: #2f3336;
    color: #1d9bf0;
  }
`;
