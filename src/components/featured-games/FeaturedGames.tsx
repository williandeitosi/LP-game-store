import GameCard from "./GameCard";
import { gamesList } from "./gameList";

const FeaturedGames = () => {
  return (
    <section className="container mx-auto py-20 space-y-6">
      <div className="text-center space-y-6 mb-12">
        <h1 className="text-5xl font-bold text-white">
          Jogos em{" "}
          <span className="bg-linear-to-r from-purple-600 to-purple-400/60 bg-clip-text text-transparent">
            Destaque
          </span>
        </h1>
        <p className="text-2xl text-zinc-400">
          Os jogos mais populares e bem avaliados da nossa loja
        </p>
      </div>
      <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-3 gap-6 p-4">
        {gamesList.map((game) => (
          <GameCard
            key={game.id}
            id={game.id}
            image={game.image}
            title={game.title}
            rating={game.rating}
            price={game.price}
            discount={game.discount}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedGames;
