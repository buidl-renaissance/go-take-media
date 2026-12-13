"use client";

import Link from "next/link";
import styled from "styled-components";
import { aboutParagraphs, featuredWork, principles, services, site } from "../lib/content";

const Wrap = styled.div`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
`;

const Hero = styled.section`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 36px;
  align-items: end;
  padding: 54px 0 28px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    padding-top: 32px;
  }
`;

const Kicker = styled.p`
  margin: 0 0 14px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-size: 0.72rem;
  font-weight: 700;
`;

const Display = styled.h1`
  margin: 0;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-weight: 700;
  font-size: clamp(3.1rem, 7vw, 6.4rem);
  line-height: 0.86;
  letter-spacing: -0.03em;
  text-transform: uppercase;
`;

const Take = styled.span`
  display: block;
  margin-top: 8px;
`;

const Lede = styled.p`
  max-width: 38rem;
  margin: 22px 0 0;
  font-size: 1.12rem;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
`;

const Button = styled(Link)`
  display: inline-block;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 12px 16px;
  border: 1px solid #f7f7f5;
  background: ${(p) => (p.$solid ? "#f7f7f5" : "transparent")};
  color: ${(p) => (p.$solid ? "#070707" : "#f7f7f5")};
`;

const LogoPanel = styled.div`
  background: #070707;
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 18px;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const Still = styled.figure`
  margin: 10px 0 0;

  img {
    display: block;
    width: 100%;
    height: min(68vh, 640px);
    object-fit: cover;
  }

  figcaption {
    width: min(1120px, calc(100% - 40px));
    margin: 10px auto 0;
    color: rgba(247, 247, 245, 0.7);
    font-size: 0.86rem;
    letter-spacing: 0.04em;
  }
`;

const Band = styled.section`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  border-bottom: 1px solid rgba(255, 255, 255, 0.16);
  margin-top: 28px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Principle = styled.p`
  margin: 0;
  padding: 22px 8px;
  text-align: center;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-right: 1px solid rgba(255, 255, 255, 0.16);

  &:last-child {
    border-right: 0;
  }

  @media (max-width: 700px) {
    border-right: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.16);
  }
`;

const SectionHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin: 54px 0 16px;

  h2 {
    margin: 0;
    font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
    font-size: clamp(2rem, 4vw, 3rem);
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  a {
    text-transform: uppercase;
    letter-spacing: 0.12em;
    font-size: 0.74rem;
    font-weight: 700;
  }
`;

const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Service = styled.article`
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.16);

  h3 {
    margin: 0 0 8px;
    font-size: 1.05rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  p {
    margin: 0;
    color: rgba(247, 247, 245, 0.78);
  }
`;

const WorkGrid = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 12px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  position: relative;

  img {
    display: block;
    width: 100%;
    height: ${(p) => (p.$tall ? "460px" : "224px")};
    object-fit: cover;
    background: #111;
  }

  @media (max-width: 800px) {
    img {
      height: 240px;
    }
  }
`;

const Caption = styled.div`
  padding: 10px 2px 4px;

  strong {
    display: block;
    font-size: 1rem;
  }

  span {
    color: rgba(247, 247, 245, 0.68);
    font-size: 0.86rem;
  }
`;

const Split = styled.section`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 22px;
  align-items: center;
  margin-top: 18px;

  img {
    display: block;
    width: 100%;
    height: 420px;
    object-fit: cover;
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    img {
      height: 260px;
    }
  }
`;

const Stack = styled.div`
  p {
    color: rgba(247, 247, 245, 0.84);
  }
`;

export default function HomePage() {
  const lead = featuredWork[0];
  const next = featuredWork.slice(1, 3);

  return (
    <>
      <Wrap>
        <Hero>
          <div>
            <Kicker>Full service creative production · {site.city}</Kicker>
            <Display>
              We don’t wait for opportunity.
              <Take>We take it.</Take>
            </Display>
            <Lede>{aboutParagraphs[0]}</Lede>
            <Actions>
              <Button href="/work" $solid>
                See the work
              </Button>
              <Button href="/studio">The studio</Button>
            </Actions>
          </div>
          <LogoPanel>
            <img src="/images/logo.webp" alt="" />
          </LogoPanel>
        </Hero>
      </Wrap>
      <Still>
        <img src={lead.image} alt={lead.alt} />
        <figcaption>
          {lead.title} · {lead.credit}
          {lead.detail ? ` · ${lead.detail}` : ""}
        </figcaption>
      </Still>
      <Wrap>
        <Band>
          {principles.map((line) => (
            <Principle key={line}>{line}</Principle>
          ))}
        </Band>
        <SectionHead>
          <h2>What we make</h2>
          <Link href="/about">About</Link>
        </SectionHead>
        <ServiceGrid>
          {services.map((service) => (
            <Service key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.detail}</p>
            </Service>
          ))}
        </ServiceGrid>
        <SectionHead>
          <h2>Work</h2>
          <Link href="/work">All credits</Link>
        </SectionHead>
        <WorkGrid>
          {next.map((piece, index) => (
            <Card key={piece.title} $tall={index === 0}>
              <img src={piece.image} alt={piece.alt} />
              <Caption>
                <strong>{piece.title}</strong>
                <span>{piece.credit}</span>
              </Caption>
            </Card>
          ))}
        </WorkGrid>
        <SectionHead>
          <h2>Studio</h2>
          <Link href="/studio">Russell, 1-404</Link>
        </SectionHead>
        <Split>
          <img
            src="/images/studio.jpg"
            alt="Go Take Media natural-light studio at the Russell Industrial Center, with a green wall, black curtain, and softboxes"
          />
          <Stack>
            <p>
              The Russell Industrial Center directory lists Go Take Media / Video Production in
              Building 1, unit 1-404, at 1600 Clay Street.
            </p>
            <p>
              Their Peerspace listing describes a 700-square-foot natural-light loft near downtown
              Detroit, with black curtains, a black wall, a white wall, a green limewash wall, a
              wood corner, and a paper backdrop roll.
            </p>
            <Actions>
              <Button href="/studio" $solid>
                Studio details
              </Button>
              <Button href="/contact">Contact</Button>
            </Actions>
          </Stack>
        </Split>
      </Wrap>
    </>
  );
}
