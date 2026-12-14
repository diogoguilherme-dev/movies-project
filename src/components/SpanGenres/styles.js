// src/components/SpanGenres/styles.js
import styled from 'styled-components'

import { device } from '../../styles/breakpoints'

export const Container = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  margin-top: 20px;
  gap: 10px;

  li {
    padding: 8px 18px;
    border: 2px solid #fff;
    border-radius: 23px;
    font-size: 12px;
    font-weight: 600;
    background-color: #0f0f0f;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  @media ${device.laptop} {
    justify-content: center;
  }

  @media ${device.mobile} {
    li {
      padding: 6px 14px;
      font-size: 11px;
    }
  }
`
