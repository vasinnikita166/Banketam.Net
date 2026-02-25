import Slider from "../../components/Slider/Slider";

import slide1 from "../../assets/images/slide1.jpg";
import slide2 from "../../assets/images/slide2.jpeg";
import slide3 from "../../assets/images/slide3.jpg";
import slide4 from "../../assets/images/slide4.jpg";

import "./Home.css";

export default function Home() {
  return (
    <div className="Home">
      <div className="Layout">
        <div className="Text">
          <h1>Банкетам.Нет</h1>
          <p>Бронирование помещений для банкетов:</p>
          <ul>
            <li>Зал</li>
            <li>Ресторан</li>
            <li>Летняя веранда</li>
            <li>Закрытая веранда</li>
          </ul>
        </div>
        <div className='Slider'>
          <Slider images={[
            slide1,
            slide2,
            slide3,
            slide4
          ]} interval={3000} />
        </div>
      </div>
    </div>
  );
}