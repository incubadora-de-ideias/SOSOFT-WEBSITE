import { Link, useLocation } from "react-router-dom";
import iconNav from "../assets/IconFooter.png";

export default function RotaLogo() {
   const verificar = useLocation().pathname === '/'

   function analisar(){
    window.scrollTo ({
        top:0, 
        behavior:"smooth"
    })
   }
   if(verificar){
    return(
        <span onClick={analisar}></span>
    )
   }

   return(
    <Link to='/'>
    <div className="flex items-center gap-3 text-xl font-semibold text-white cursor-pointer sm:text-3xl">
              <img
                src={iconNav}
                alt="Sosoft Logo"
                className="object-contain h-8 sm:h-12"
              />
              <p className="font-grillages" >SOSOFT</p>
            </div>
    </Link>
   )
     
}