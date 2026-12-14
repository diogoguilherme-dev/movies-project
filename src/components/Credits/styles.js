// src/components/Credits/styles.js
import styled from 'styled-components'

import { device } from '../../styles/breakpoints'

export const Title = styled.h2`
  color: #fff;
  font-size: clamp(1.35rem, 2.5vw, 1.75rem);
  font-weight: 700;
`

export const Container = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  margin-top: 24px;
  gap: 14px;

  li {
    width: 130px;
  }

  figure {
    display: flex;
    flex-direction: column;
  }

  figcaption {
    color: #fff;
    font-size: 14px;
    margin-top: 8px;
  }

  img {
    width: 100%;
    height: 185px;
    object-fit: cover;
    border-radius: 8px;
  }

  @media ${device.laptop} {
    justify-content: center;
  }

  @media ${device.mobile} {
    gap: 10px;

    li {
      width: 96px;
    }

    img {
      height: 140px;
    }

    figcaption {
      font-size: 12px;
    }
  }
`
