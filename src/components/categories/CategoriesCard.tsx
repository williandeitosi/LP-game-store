import { LucideIcon } from "lucide-react";

interface ICategoryCard {
  id: number;
  icon: LucideIcon;
  title: string;
  quantity: number;
  color: string;
}

const CategoriesCard = ({
  id,
  icon: Icon,
  title,
  quantity,
  color,
}: ICategoryCard) => {
  return (
    <div
      key={id}
      className="cursor-pointer mx-auto bg-gray-800 p-4 w-60 h-40 rounded-2xl border-b-4  border-green-500   text-white"
    >
      <div className="flex flex-col gap-5 items-center justify-center w-full h-full hover:scale-110 transition-all duration-300 group">
        <Icon size={40} className={`${color}`} />
        <div className="flex flex-col items-center">
          <p className="text-lg font-semibold ">{title}</p>
          <span className="text-lg  text-gray-400">{quantity}+</span>
        </div>
      </div>
    </div>
  );
};

export default CategoriesCard;
