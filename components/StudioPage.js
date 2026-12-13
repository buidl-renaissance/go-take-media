"use client";

import styled from "styled-components";
import { site, studio } from "../lib/content";

const Wrap = styled.article`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
  padding-top: 36px;
`;

const Title = styled.h1`
  margin: 0;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-size: clamp(3rem, 7vw, 5.4rem);
  line-height: 0.88;
  letter-spacing: -0.03em;
  text-transform: uppercase;
`;

const Lede = styled.p`
  max-width: 42rem;
  color: rgba(247, 247, 245, 0.82);
`;

const Hero = styled.img`
  display: block;
  width: 100%;
  height: min(62vh, 560px);
  object-fit: cover;
  margin: 8px 0 22px;
`;

const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  margin: 0 0 22px;
  list-style: none;

  li {
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 8px 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: 0.75rem;
    font-weight: 700;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }

  h2 {
    margin: 0 0 10px;
    font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    font-size: 1.6rem;
  }

  p,
  li {
    color: rgba(247, 247, 245, 0.84);
  }
`;

const Address = styled.p`
  font-size: 1.15rem;
  color: #f7f7f5 !important;
`;

const LinkOut = styled.a`
  display: inline-block;
  margin-top: 8px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.75rem;
  font-weight: 700;
`;

export default function StudioPage() {
  return (
    <Wrap>
      <Title>Studio</Title>
      <Lede>
        {studio.title}. {studio.place}. The notes below are from the public Peerspace listing and
        the Russell Industrial Center directory.
      </Lede>
      <Hero
        src="/images/studio.jpg"
        alt="Natural-light loft studio with a green limewash wall, black curtain, factory windows, and softboxes"
      />
      <Facts>
        {studio.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </Facts>
      <Grid>
        <div>
          <h2>Directory</h2>
          <Address>
            {site.studioDirectory.listing}
            <br />
            {site.studioDirectory.place}
            <br />
            {site.studioDirectory.unit}
            <br />
            {site.studioDirectory.address}
          </Address>
          <h2>The room</h2>
          <p>{studio.about}</p>
          <h2>In the rental</h2>
          <ul>
            {studio.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {studio.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Add-ons on Peerspace</h2>
          <ul>
            {studio.addons.map(([name, price]) => (
              <li key={name}>
                {name} — {price}
              </li>
            ))}
          </ul>
          <p>Add-on prices are per rental session, in studio, as listed by the host.</p>
          <LinkOut href={site.peerspace}>Book on Peerspace</LinkOut>
        </div>
      </Grid>
    </Wrap>
  );
}
