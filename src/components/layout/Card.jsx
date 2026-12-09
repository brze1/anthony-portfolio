const Card = ({img,link}) => {
    return(<>
    <div  className="py-4 px-3 rounded-lg border-stone-400 border-r border-b-2 hover:drop-shadow-black hover:drop-shadow-xl max-w-min max-h-min bg-stone-200 hover:bg-stone-300 hover:-translate-y-2 transition ease-in-out duration-250">
        <a href={link} target={link != "#" ? "_blank" :""} rel="noopener noreferrer">
        <img src={img} className=" max-h-96 max-w-48 lg:max-h-192 lg:max-w-96 rounded-lg bg-cover bg-center"></img>
        </a>
    </div>
    </>);
}

export default Card;