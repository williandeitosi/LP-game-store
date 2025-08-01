import { Check, Play, Star } from "lucide-react";
import { Button } from "./ui/button";

const Hero = () => {
  return (
    <section className="relative flex items-center min-h-[900px] justify-center bg-gray-800 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url("/assets/hero-section.jpg")` }}
      ></div>
      <div className="relative z-20 w-full 2xl:w-3/4 mx-auto p-8 rounded-lg space-y-6">
        <div className=" inline-flex gap-2 py-1 px-6 justify-center items-center bg-green-500/10 rounded-full">
          🔥
          <span className="text-lg font-semibold text-green-500 ">
            Destaque da Semana
          </span>
        </div>
        <p className="text-7xl font-bold ">
          Os Melhores <br />
          <span className="text-7xl font-bold  bg-linear-to-r from-purple-600 to-purple-400/60 bg-clip-text text-transparent">
            Jogos Estão Aqui
          </span>
        </p>

        <p className="text-lg text-zinc-400 w-2/5">
          Descubra uma vasta coleção de jogos incríveis com os melhores preços.
          Desde indies únicos até blockbusters AAA.
        </p>
        <div className="flex gap-4">
          <Button className="flex justify-center !px-12 items-center text-black/60 font-bold bg-linear-45 py-6  from-purple-600/60 to-purple-400 hover:bg-purple-600  hover:scale-105 transition duration-300">
            <Play className="mr-2" strokeWidth={3} />
            Explorar Jogos
          </Button>
          <Button className="flex justify-center items-center px-6  py-6 bg-transparent border text-white font-bold border-gray-700 hover:bg-green-500 transition-colors duration-300">
            Ver Ofertas
          </Button>
        </div>
        <div className="flex items-center gap-6 text-zinc-400">
          <span className="flex items-center gap-2">
            <Star className="text-green-600 fill-current" />
            +10.000 jogos
          </span>
          <span className="flex items-center gap-2">
            <Check />
            Compra segura
          </span>
          <span className="flex items-center gap-2">
            <Check />
            Download instantâneo
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
