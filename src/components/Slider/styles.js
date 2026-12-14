import styled from 'styled-components'

import { device } from '../../styles/breakpoints'

export const Container = styled.section`
  background: #000;
  padding: 0 20px;

  h2 {
    color: #fff;
    font-size: clamp(1.25rem, 2.5vw, 1.75rem);
    margin: 40px 0 20px 10px;
  }

  .swiper-wrapper {
    display: flex;
  }

  @media ${device.tablet} {
    padding: 0 12px;

    h2 {
      margin: 28px 0 16px 6px;
    }
  }
`
