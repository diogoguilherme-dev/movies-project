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
  Container,
  Background,
  Cover,
  Info,
  ContainerData,
  InvalidInfo
} from './styles'

function Detail() {
  const navigate = useNavigate()
  const { type, id } = useParams()
  const [data, setData] = useState({})
  const [dataVideos, setMovieVideos] = useState([])
  const [dataCredits, setMovieCredits] = useState([])
  const [dataSimilar, setMovieSimilar] = useState([])

  useEffect(() => {
    if (!id || !type) return

    async function getAllData() {
      try {
        const isMovie = type === 'movie'

        const [data, videos, credits, similar] = await Promise.all([
          isMovie ? getMovieById(id) : getSerieById(id),
          isMovie ? getMovieVideos(id) : getSerieVideos(id),
          isMovie ? getMovieCredits(id) : getSerieCredits(id),
          isMovie ? getMovieSimilar(id) : getSerieSimilar(id)
        ])

        setData(data)
        setMovieVideos(videos)
        setMovieCredits(credits)
        setMovieSimilar(similar)
      } catch (error) {
        console.error(error)
      }
    }

    getAllData()

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [type, id])

  return (
    <>
      {data && data?.backdrop_path && data?.poster_path && (
        <>
          <Background $image={getImages(data.backdrop_path)} />
          <Container>
            <Cover>
              <img src={getImages(data.poster_path)} />
            </Cover>
            <Info>
              <h2>{data.title || data.name}</h2>
              <SpanGenres genres={data.genres} />
              <p>{data.overview}</p>
              <div>{data && <Credits credits={dataCredits} />}</div>
            </Info>
          </Container>
          {data && dataVideos && (
            <>
              <ContainerData>
                {dataVideos.length > 0 ? (
                  dataVideos.map((video) => (
                    <div key={video.id}>
                      <h4>{video.name}</h4>
                      <iframe
                        src={`https://www.youtube.com/embed/${video.key}`}
                        title={'Youtube Video Player'}
                        height="500px"
                        width="100%"
                      ></iframe>
                    </div>
                  ))
                ) : (
                  <h4>Videos indisponíveis</h4>
                )}
              </ContainerData>

              {dataSimilar && (
                <Slider
                  info={dataSimilar}
                  title={'Filmes Similares'}
                  type={type}
                />
              )}
            </>
          )}
        </>
      )}

      <>
        {data && (!data?.backdrop_path || !data?.poster_path) && (
          <InvalidInfo>
            <h2>
              Filmes sem informações suficientes. (<span>API ERROR</span>)
            </h2>
            <button onClick={() => navigate('/')}>Retornar para HOME</button>
          </InvalidInfo>
        )}
      </>
      <>
        {!data && (
          <InvalidInfo>
            <h2>Filme inválido.</h2>
            <button onClick={() => navigate('/')}>Retornar para HOME</button>
          </InvalidInfo>
        )}
      </>
    </>
  )
}

export default Detail
