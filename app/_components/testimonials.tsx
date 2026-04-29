"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    content:
      "Excelente atendimento! Meu cachorro voltou super cheiroso e feliz. Recomendo demais.",
    author: "Carlos Silva",
    role: "Tutor de Luna (Golden Retriever)",
    image: "/imagens/tutor1.png",
  },
  {
    content:
      "A equipe foi muito cuidadosa com a minha gatinha. Atendimento rápido e profissional.",
    author: "Mariana Souza",
    role: "Tutora de Mia (Siamês)",
    image: "/imagens/tutor1.png",
  },
  {
    content:
      "Usei o serviço de hospedagem e fiquei tranquila durante toda a viagem. Atendimento nota 10!",
    author: "Fernanda Lima",
    role: "Tutora de Lula (Bulldog Francês)",
    image: "/imagens/tutor1.png",
  },
  {
    content:
      "O transporte facilitou muito minha rotina. Serviço seguro e pontual.",
    author: "João Pedro",
    role: "Tutor de Max (Pinscher)",
    image: "/imagens/tutor1.png",
  },
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-[#FFD449] py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12"
         data-aos="fade-down"
        >
          Depoimentos dos nossos Clientes
        </h2>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((item, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 px-3">
                  <article className="bg-[#1e293b] text-white rounded-2xl p-6 space-y-6 h-full flex flex-col items-center text-center">
                    <Image
                      src={item.image}
                      alt={item.author}
                      width={80}
                      height={80}
                      className="w-20 h-20 rounded-full object-cover"
                    />

                    <p className="text-lg italic">“{item.content}”</p>

                    <div>
                      <h3 className="font-bold text-xl">{item.author}</h3>
                      <p className="text-sm text-gray-300">{item.role}</p>
                    </div>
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