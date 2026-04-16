import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const SliderSwiper =() => {
  return (
    <Swiper
      // install Swiper modules
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      autoplay={{ delay: 2000 }}
      navigation
      loop={true}
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      onSwiper={(swiper) => console.log(swiper)}
      onSlideChange={() => console.log('slide change')}
    >
      <div className='mb-500 mt-100 px-10 py-500'>
        <SwiperSlide><img src="/image/img5.jpg" alt="img" className='w-full ' /></SwiperSlide>
      <SwiperSlide><img src="/image/img6.jpg" alt="img" className='w-full' /></SwiperSlide>
      <SwiperSlide><img src="/image/img7.jpg" alt="img"className='w-full' /></SwiperSlide>
    <SwiperSlide><img src="/image/img8.jpg" alt="img" className='w-full' /></SwiperSlide>
      <SwiperSlide><img src="/image/img9.jpg" alt="img" className='w-full'/></SwiperSlide>
      <SwiperSlide><img src="/image/img10.jpg" alt="img" className='w-full' /></SwiperSlide>
      </div>
   
    </Swiper>
  );
};

export default SliderSwiper
