import Image from "next/image";
import { Check, MapPin } from "lucide-react";
import about1Img from "../../public/imagens/about-1.png";
import about2Img from "../../public/imagens/about-2.png";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";



export function About() {
    return (
        <section className="bg-[#FDF6ec] py-16 ">
            <div className="container px-4 mx-auto ">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                     
                      <div className="relative">

              
                <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
                    <Image
                    src={about1Img}
                    alt="Imagem de um cachorro feliz"
                    fill
                    quality={100}
                    priority
                    className="object-cover hover:scale-110 duration-300"
                    />
                </div>
                 <div className="absolute w-40 h-40 right-4 -bottom-8 rounded-lg overflow-hidden border-4 border-white">
                    <Image
                    src={about2Img}
                    alt=""
                    fill
                    quality={100}
                    priority
                   
                    />
                 </div>

               </div> 
               <div className="space-y-6 mt-10">
                <h2 className="text-4x1 font-bold">SOBRE</h2>
              
               <p> ipsum dolor sit amet consectetur adipisicing elit. Eos ipsum cup  e aperiam? Placeat, saepe</p>

                <ul className="space-y-4">
                      <li className="flex items-center gap-2">
                        <Check className="text-red-500" />
                        Abertos desde 2006
                    </li>
                </ul>
                <ul>
                     <li className="flex items-center gap-2">
                        <Check className="text-red-500" />
                        Equipe com mais de 10 profissionais
                    </li>
                </ul>
                <ul>
                     <li className="flex items-center gap-2">
                        <Check className="text-red-500" />
                        Atendimento personalizado
                    </li>
                </ul>

               <div className="flex gap-2">

                 <a href="#" className="bg-green-500 px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-2 text-white">
                    <WhatsappLogo className="w-5 h-5" />
                    Contato via whatsapp
                </a>

                 <a href="" className="flex items-center justify-center w-fit gap-2 py-2 rounded-md">
                    <MapPin className="w-5 h-5 text-whitetext-blck-500 " />
                    Endereço da loja
                </a>
               </div>

               </div>
              
            </div>
                    
         </div>
             
        </section>

    )
}