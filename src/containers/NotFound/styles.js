import styled from 'styled-components'

export const InvalidInfo = styled.div`
  width: 100%;
  min-height: 80vh;
  padding: 0 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;

  h2 {
    color: #fff;
    font-size: clamp(1.25rem, 3vw, 2rem);

    span {
      color: #ff0000;
    }
  }

  button {
    height: 44px;
    padding: 0 24px;
    border-radius: 10px;
    border: 2px solid transparent;
    background-color: #fff;
    color: #000;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background-color: #696969;
      color: #fff;
      border-color: #4d4d4d;
    }

    &:active {
      background-color: #222222;
      border-color: #363636;
    }
  }
`
