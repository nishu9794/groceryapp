import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from '../assets/list.json'
import Card from './Card';
function Freebook() {

const lt= list.filter((dtat)=>dtat.category==="free")
var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }]
    }


  return (
    <div>

<div className="slider-container">
      <Slider {...settings}>
       {lt.map((item)=>(
        <Card item={item} key={item.id}/>
       )

       )}
      </Slider>
    </div>


    </div>
  )
}

export default Freebook