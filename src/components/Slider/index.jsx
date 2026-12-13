import { Swiper, SwiperSlide } from 'swiper/react'

import Card from '../Card'
import { Container } from './styles'

function Slider({ info, title, type }) {
  return (
    <>
      {info && title && (
        <Container>
          <h2>{title}</h2>
          <Swiper
            grabCursor
            spaceBetween={10}
            slidesPerView={'auto'}
            className="swiper"
          >
            {info.map((item, index) => (
              <SwiperSlide key={index}>
                <Card type={type} item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Container>
      )}
    </>
  )
}

export default Slider
