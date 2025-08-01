import CategoriesCard from "./CategoriesCard";
import { categorys } from "./categoryList";

const Categories = () => {
  return (
    <section className="container mx-auto py-20 space-y-6 flex flex-col justify-center items-center">
      <div className="text-center space-y-6 mb-12">
        <h1 className="text-5xl font-bold text-white">
          Explore por{" "}
          <span className="bg-linear-to-r from-purple-600 to-purple-400/60 bg-clip-text text-transparent">
            Categorias
          </span>{" "}
        </h1>
        <p className="text-2xl text-zinc-400">
          Explore nossos jogos por categoria
        </p>
      </div>
      <div className="grid grid-cols-2  xl:grid-cols-3 2xl:grid-cols-6 gap-6 p-4">
        {categorys.map((category) => (
          <CategoriesCard
            key={category.id}
            id={category.id}
            icon={category.icon}
            title={category.title}
            quantity={category.quantity}
            color={category.color}
          />
        ))}
      </div>
    </section>
  );
};

export default Categories;
