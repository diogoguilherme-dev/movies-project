// src/components/Card/index.jsx
import { useNavigate } from 'react-router-dom'

import { getImages } from '../../utils/getImages'
import { Container } from './styles'

function Card({ type, item }) {
  const navigate = useNavigate()
  const mediaType = type || item?.media_type
  const imagePath = item?.poster_path || item?.profile_path
  const title = item?.title || item?.name || ''

  function handleNavigate() {
    if (!mediaType) return
    navigate(`/detalhes/${mediaType}/${item.id}`)
  }

  function handleKeyDown(event) {
    if (mediaType && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      handleNavigate()
    }
  }

  return (
    <>
      {item && imagePath && (
        <Container
          $clickable={Boolean(mediaType)}
          onClick={handleNavigate}
          onKeyDown={handleKeyDown}
          role={mediaType ? 'button' : undefined}
          tabIndex={mediaType ? 0 : undefined}
        >
          <img
            src={getImages(imagePath)}
            alt={title ? `Pôster de ${title}` : 'Pôster'}
            loading="lazy"
          />
          <h3>{title}</h3>
        </Container>
      )}
    </>
  )
}

export default Card
