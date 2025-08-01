import { ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";

interface IGameCard {
  id: number;
  image: string;
  title: string;
  rating: number;
  price: number;
  discount: number;
}

const GameCard = ({ id, image, title, rating, price, discount }: IGameCard) => {
  return (
    <div
      key={id}
      className=" flex flex-col  cursor-pointer border-2 border-purple-800 rounded-2xl hover:scale-105 transition-transform duration-300 group"
    >
      <div className="aspect-video overflow-hidden relative rounded-t-2xl ">
        <Image
          src={image}
          alt={title}
          layout="fill"
          objectFit="cover"
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div id="info" className="bg-gray-800  p-6 rounded-b-2xl space-y-4 ">
        <h2 className="text-white font-semibold text-xl line-clamp-1">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              size={18}
              key={i}
              className={`${
                i < (rating ?? 0)
                  ? "text-green-600 fill-current"
                  : "text-zinc-400"
              }`}
            />
          ))}
          <span className="text-zinc-400 font-semibold ml-2">({rating}.0)</span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <div className="flex  text-zinc-400 gap-2">
            <h2 className="text-xl font-bold bg-linear-to-r from-purple-600 to-purple-400/60 bg-clip-text text-transparent">
              R$
              {price.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
              })}
            </h2>
            <h2 className=" line-through self-center">
              R$
              {discount.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
              })}
            </h2>
          </div>
          <Button className="flex items-center gap-2  font-bold   rounded-lg bg-linear-45 !px-8 !py-6  from-purple-600/60 to-purple-400 hover:bg-purple-600  hover:scale-105 transition duration-300 ">
            <ShoppingCart /> Comprar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
