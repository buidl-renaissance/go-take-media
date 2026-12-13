"use client";

import styled from "styled-components";
import { site } from "../lib/content";

const Wrap = styled.article`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
  padding-top: 36px;
`;

const Title = styled.h1`
  margin: 0 0 8px;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-size: clamp(3rem, 7vw, 5.6rem);
  line-height: 0.88;
  letter-spacing: -0.03em;
  text-transform: uppercase;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin-top: 22px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.section`
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 20px;

  h2 {
    margin: 0 0 10px;
    font-size: 0.78rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  p,
  a {
    font-size: 1.15rem;
  }

  a {
    color: #f7f7f5;
  }
`;

const Inquiries = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
`;

const Inquiry = styled.a`
  display: inline-block;
  text-decoration: none;
  border: 1px solid #f7f7f5;
  padding: 10px 12px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.72rem !important;
  font-weight: 700;
`;

export default function ContactPage() {
  return (
    <Wrap>
      <Title>Contact</Title>
      <p>For general inquiries, call or email the office.</p>
      <Grid>
        <Card>
          <h2>Office</h2>
          <p>
            {site.office[0]}
            <br />
            {site.office[1]}
          </p>
          <p>
            <a href={site.phoneHref}>{site.phone}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <Inquiries>
            <Inquiry href={`mailto:${site.email}?subject=Music%20Video%20Inquiry`}>
              Music Video Inquiry
            </Inquiry>
            <Inquiry href={`mailto:${site.email}?subject=Creative%20Visual%20Inquiry`}>
              Creative Visual Inquiry
            </Inquiry>
          </Inquiries>
        </Card>
        <Card>
          <h2>Studio</h2>
          <p>
            {site.studioDirectory.listing}
            <br />
            {site.studioDirectory.place}, {site.studioDirectory.unit}
            <br />
            {site.studioDirectory.address}
          </p>
          <p>
            <a href={site.instagram}>Instagram</a>
            <br />
            <a href={site.vimeo}>Vimeo</a>
            <br />
            <a href={site.peerspace}>Peerspace studio</a>
          </p>
        </Card>
      </Grid>
    </Wrap>
  );
}
