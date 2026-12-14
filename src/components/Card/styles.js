import styled from 'styled-components'

import { device } from '../../styles/breakpoints'

export const Container = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-right: 10px;
  cursor: ${(props) => (props.$clickable ? 'pointer' : 'default')};

  img {
    border-radius: 24px;
    width: 260px;
    height: auto;
    object-fit: cover;
    transition: transform 0.25s ease;

    &:hover {
      transform: ${(props) => (props.$clickable ? 'scale(1.03)' : 'none')};
    }
  }

  h3 {
    color: #ffffff;
    margin-top: 12px;
    font-size: 16px;
    text-align: center;
    max-width: 260px;
  }

  @media ${device.laptop} {
    img {
      width: 210px;
    }

    h3 {
      max-width: 210px;
      font-size: 15px;
    }
  }

  @media ${device.tablet} {
    img {
      width: 175px;
      border-radius: 18px;
    }

    h3 {
      max-width: 175px;
      font-size: 14px;
    }
  }

  @media ${device.mobile} {
    img {
      width: 145px;
      border-radius: 14px;
    }

    h3 {
      max-width: 145px;
      font-size: 13px;
    }
  }
`
