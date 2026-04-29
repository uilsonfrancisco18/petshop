"use client";

import {
  Scissors,
  Syringe,
  CarTaxiFront,
  Hotel,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { WhatsappLogo } from "@phosphor-icons/react";
import useEmblaCarousel from "embla-carousel-react";

const services = [
  {
    title: "Banho & Tosa",
    description: "Banho completo para deixar seu pet limpo e cheiroso.",
    price: "R$ 50,00",
    duration: "40 min",
    linkText: "Olá, gostaria de agendar um banho para meu pet.",
    icon: <Scissors />,
  },
  {
    title: "Vacinação",
    description: "Mantenha a vacinação do seu pet em dia.",
    price: "R$ 90,00",
    duration: "20 min",
    linkText: "Olá, gostaria de agendar uma vacinação para meu pet.",
    icon: <Syringe />,
  },
  {
    title: "Transporte",
    description: "Levamos e buscamos seu pet com segurança.",
    price: "R$ 30,00",
    duration: "Sob consulta",
    linkText: "Olá, gostaria de agendar um transporte para meu pet.",
    icon: <CarTaxiFront />,
  },
  {
    title: "Hospedagem",
    description: "Conforto e cuidado para seu pet.",
    price: "R$ 150,00 / dia",
    duration: "24 horas",
    linkText: "Olá, gostaria de agendar uma hospedagem para meu pet.",
    icon: <Hotel />,
  },
];

export function Services() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": {
        slidesToScroll: 3,
      },
    },
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">Serviços</h2>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {services.map((item, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(100%/3)] px-2"
                >
                  <article className="bg-[#1e293b] text-white rounded-2xl p-6 space-y-4 h-full flex flex-col">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl mt-1">{item.icon}</span>

                      <div>
                        <h3 className="text-xl font-bold">{item.title}</h3>
                        <p className="text-sm text-gray-300">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold">{item.price}</p>

                      <div className="flex items-center gap-1 text-sm text-gray-400">
                        <Clock size={16} />
                        <span>{item.duration}</span>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/5500000000000?text=${encodeURIComponent(
                        item.linkText
                      )}`}
                      target="_blank"
                      className="bg-green-500 hover:bg-green-600 rounded-xl px-4 py-2 flex items-center justify-center gap-2"
                    >
                      <WhatsappLogo size={20} />
                      Agendar
                    </a>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollPrev}
            className="bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute left-2 -translate-y-1/2 top-1/2"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <button
            onClick={scrollNext}
            className="bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute right-2 -translate-y-1/2 top-1/2"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
    </section>
  );
}