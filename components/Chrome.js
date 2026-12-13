"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styled, { createGlobalStyle } from "styled-components";
import BlockMembers from "./BlockMembers";
import { site } from "../lib/content";

const Global = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #070707; color: #f7f7f5; }
  body {
    font-family: var(--font-body), Helvetica, Arial, sans-serif;
    font-size: 17px;
    line-height: 1.55;
  }
  a { color: inherit; }
  img { max-width: 100%; }
`;

const Frame = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 14px 22px;
  background: rgba(7, 7, 7, 0.92);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  flex: 0 0 auto;

  img {
    display: block;
    height: 58px;
    width: auto;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px 18px;
`;

const NavLink = styled(Link)`
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.74rem;
  font-weight: 700;
  color: ${(p) => (p.$active ? "#ffffff" : "rgba(247,247,245,0.72)")};
  border-bottom: 1px solid ${(p) => (p.$active ? "#ffffff" : "transparent")};
  padding-bottom: 2px;

  &:hover {
    color: #ffffff;
  }
`;

const Main = styled.main`
  flex: 1;
`;

const Footer = styled.footer`
  margin-top: 64px;
  padding: 28px 0 36px;
`;

const Fine = styled.div`
  width: min(1120px, calc(100% - 40px));
  margin: 22px auto 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 24px;
  color: rgba(247, 247, 245, 0.62);
  font-size: 0.86rem;

  a {
    color: #f7f7f5;
  }
`;

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/work", "Work"],
  ["/studio", "Studio"],
  ["/contact", "Contact"],
];

export default function Chrome({ members, children }) {
  const pathname = usePathname();

  return (
    <Frame>
      <Global />
      <Header>
        <Brand href="/" aria-label="Go Take Media">
          <img src="/images/logo.webp" alt="Go Take Media" />
        </Brand>
        <Nav aria-label="Primary">
          {links.map(([href, label]) => (
            <NavLink key={href} href={href} $active={pathname === href}>
              {label}
            </NavLink>
          ))}
        </Nav>
      </Header>
      <Main>{children}</Main>
      <Footer>
        <BlockMembers members={members} />
        <Fine>
          <span>
            {site.name} · {site.city}
          </span>
          <span>
            <a href={site.phoneHref}>{site.phone}</a>
            {" · "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
        </Fine>
      </Footer>
    </Frame>
  );
}
