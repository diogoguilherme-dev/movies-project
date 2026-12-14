// src/components/Footer/styles.js
import styled from 'styled-components'

import { device } from '../../styles/breakpoints'

export const Container = styled.footer`
  width: 100%;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-top: 80px;
  padding: 30px;

  address {
    font-style: normal;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  p {
    color: #fff;
    font-size: 13px;
    font-weight: 300;
  }

  span {
    font-weight: 700;
  }

  @media ${device.tablet} {
    align-items: center;
    text-align: center;
    margin-top: 50px;
    padding: 24px 16px;
  }
`
