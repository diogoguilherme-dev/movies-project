import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import Credits from '../../components/Credits'
import Slider from '../../components/Slider'
import SpanGenres from '../../components/SpanGenres'
import {
  getMovieById,
  getMovieCredits,
  getMovieSimilar,
  getMovieVideos,
  getSerieById,
  getSerieCredits,
  getSerieSimilar,
  getSerieVideos
} from '../../services/getData'
import { getImages } from '../../utils/getImages'
import {
  Background,
  Container,
  ContainerData,
  Cover,
  Info,
  InvalidInfo
} from './styles'

function Detail() {
  const navigate = useNavigate()
  const { type, id } = useParams()
  const [data, setData] = useState(null)
  const [dataVideos, setDataVideos] = useState([])
  const [dataCredits, setDataCredits] = useState([])
  const [dataSimilar, setDataSimilar] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id || !type) return

    async function getAllData() {
      setLoading(true)
      try {
        const isMovie = type === 'movie'

        const [media, videos, credits, similar] = await Promise.all([
          isMovie ? getMovieById(id) : getSerieById(id),
          isMovie ? getMovieVideos(id) : getSerieVideos(id),
          isMovie ? getMovieCredits(id) : getSerieCredits(id),
          isMovie ? getMovieSimilar(id) : getSerieSimilar(id)
        ])

        setData(media)
        setDataVideos(videos || [])
        setDataCredits(credits || [])
        setDataSimilar(similar || [])
      } catch (error) {
        console.error(error)
        setData(null)
      } finally {
        setLoading(false)
      }
    }

    getAllData()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [type, id])

  if (loading) return null

  const title = data?.title || data?.name

  return (
    <>
      {data && data?.backdrop_path && data?.poster_path && (
        <>
          <Background
            $image={getImages(data.backdrop_path)}
            aria-hidden="true"
          />
          <Container>
            <Cover>
              <img
                src={getImages(data.poster_path)}
                alt={title ? `Pôster de ${title}` : 'Pôster'}
              />
            </Cover>
            <Info>
              <h1>{title}</h1>
              <SpanGenres genres={data.genres} />
              <p>{data.overview}</p>
              <Credits credits={dataCredits} />
            </Info>
          </Container>

          <ContainerData>
            {dataVideos.length > 0 ? (
              dataVideos.map((video) => (
                <article key={video.id}>
                  <h3>{video.name}</h3>
                  <iframe
                    src={`https://www.youtube.com/embed/${video.key}`}
                    title={video.name || 'Youtube Video Player'}
                    allowFullScreen
                  />
                </article>
              ))
            ) : (
              <h3>Vídeos indisponíveis</h3>
            )}
          </ContainerData>

          {dataSimilar.length > 0 && (
            <Slider
              info={dataSimilar}
              title={type === 'movie' ? 'Filmes Similares' : 'Séries Similares'}
              type={type}
            />
          )}
        </>
      )}

      {data && (!data?.backdrop_path || !data?.poster_path) && (
        <InvalidInfo>
          <h2>
            Conteúdo sem informações suficientes. <span>(API ERROR)</span>
          </h2>
          <button type="button" onClick={() => navigate('/')}>
            Retornar para HOME
          </button>
        </InvalidInfo>
      )}

      {!data && (
        <InvalidInfo>
          <h2>Título inválido.</h2>
          <button type="button" onClick={() => navigate('/')}>
            Retornar para HOME
          </button>
        </InvalidInfo>
      )}
    </>
  )
}

export default Detail
