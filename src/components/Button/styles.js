import styled, { css } from 'styled-components'

import { device } from '../../styles/breakpoints'

const buttonStyles = css`
  border: 3px solid #ffffff;
  background: transparent;
  color: #ffffff;
  border-radius: 30px;
  padding: 10px 24px;
  cursor: pointer;
  font-weight: 500;
  font-size: 18px;
  transition: all 0.25s ease-in-out;

  &:hover {
    color: #ff0000;
    background: #ffffff;
  }

  @media ${device.mobile} {
    font-size: 15px;
    padding: 10px 18px;
  }
`

export const ButtonWhite = styled.button`
  ${buttonStyles}
`

export const ButtonRed = styled.button`
  ${buttonStyles}

  background: #ff0000;
  border: 3px solid transparent;
  box-shadow: 0px 0px 7px 8px rgb(255 0 0 / 30%);

  &:hover {
    box-shadow: 0px 0px 7px 15px rgb(255 0 0 / 30%);
    background: #ff0000;
    color: #ffffff;
  }
`
