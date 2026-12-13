import styled from 'styled-components'

export const InvalidInfo = styled.div`
  width: 100vw;
  height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 30px;

  h2 {
    color: #fff;

    span {
      color: red;
    }
  }

  button {
    height: 40px;
    border-radius: 10px;
    font-weight: 700;

    &:hover {
      background-color: #696969;
      border: 2px solid #4d4d4d;
    }

    &:active {
      background-color: #222222;
      border: 2px solid #363636;
    }
  }
`
