import { useNavigate } from 'react-router-dom'

import { InvalidInfo } from './styles'

export function NotFound() {
  const navigate = useNavigate()
  return (
    <>
      <InvalidInfo>
        <h2>
          Erro 404 <span>(Rota não encontrada).</span>
        </h2>
        <button onClick={() => navigate('/')}>Retornar para HOME</button>
      </InvalidInfo>
    </>
  )
}
