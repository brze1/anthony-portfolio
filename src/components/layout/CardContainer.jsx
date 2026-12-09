import paletteImg from '../../assets/Image/palette.jpg'
import Card from "./Card";
import weatherAppImg from '../../assets/Image/weatherapp.png'
import chart from '../../assets/Image/tradingview.jpg'

const CardContainer = () => {
    return(<section className='flex md:flex-row gap-6 justify-center mt-16 mb-8'>
        <div className='flex flex-col gap-4'>
            <Card img={chart} link={'#'}/>
        </div>
        
       <div className='flex flex-col gap-4'>
        
        <Card img={paletteImg} link={'#'}/>
        <Card img={weatherAppImg} link={'https://snack.expo.dev/@iianthonyiio/weather-forecast-app'}/>
       </div>
    </section>)
}
export default CardContainer;