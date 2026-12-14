import styled, { keyframes } from 'styled-components'

import { device } from '../../styles/breakpoints'

const scale = keyframes`
  from {
    transform: scale(0);
  }
  to {
    transform: scale(1);
  }
`

export const Background = styled.div`
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 999;
  background-color: rgba(0, 0, 0, 0.75);
  position: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`

export const Container = styled.div`
  background: #000;
  width: 70%;
  max-width: 960px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  border-radius: 16px;
  animation: ${scale} 0.2s linear;

  iframe {
    width: 100%;
    aspect-ratio: 16 / 9;
    border: none;
    border-radius: 8px;
  }

  p {
    padding-top: 15px;
    color: #a9a9a9;
    font-size: 13px;
    opacity: 0.75;
  }

  @media ${device.laptop} {
    width: 85%;
    padding: 24px;
  }

  @media ${device.tablet} {
    width: 96%;
    padding: 16px;
  }
`
