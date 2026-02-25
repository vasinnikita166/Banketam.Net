import { useEffect, useMemo, useState } from "react";
import "./Slider.css";

export default function Slider({ images = [], interval = 3000 }) {
  const slides = useMemo(() => images.filter(Boolean), [images]);
  
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)
  const next = () => setIndex((i) => (i + 1) % slides.length)
  
  useEffect(() => {
    if (slides.length <= 1) return
    const id = setInterval(() => {
        setIndex((i) => (i + 1) % slides.length)
    }, interval)
    return () => clearInterval(id)
  }, [slides.length, interval])

  if (!slides.length) return null

  return (
    <div className="Slider">
      <div className="Frame">
        <img src={slides[index]} alt={`slide-${index + 1}`}/>
        <button className='SliderBtn SliderBtnLeft' type='button' onClick={prev}>{'<'}</button>
        <button className='SliderBtn SliderBtnRight' type='button' onClick={next}>{'>'}</button>
      </div>
      <div className='SliderDots'>
        {slides.map((_, i) => (
            <button 
                key={i}
                type='button'
                className={i === index ? 'Dot DotActive': 'Dot'}
                onClick={() => setIndex(i)}
                aria-label={`slide-${i + 1}`}
                />
        ))}
      </div>
    </div>
  );
}