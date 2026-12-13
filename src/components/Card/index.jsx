import { useNavigate } from 'react-router-dom'

import { getImages } from '../../utils/getImages'
import { Container } from './styles'

function Card({ type, item }) {
  const navigate = useNavigate()
  return (
    <>
      {item && item.poster_path && (
        <Container onClick={() => navigate(`/detalhes/${type}/${item.id}`)}>
          <img src={getImages(item.poster_path || item.profile_path || '')} />
          <h3>{item.title || item.name || ''}</h3>
        </Container>
      )}
    </>
  )
}

export default Card
