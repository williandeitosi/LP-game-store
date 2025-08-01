import { GamepadIcon, Search, ShoppingCart, User } from "lucide-react";
import Link from "next/link";

const nav = {
  home: { href: "/", label: "Jogos" },
  offers: { href: "/games", label: "Ofertas" },
  categories: { href: "/about", label: "Sobre" },
  contact: { href: "/contact", label: "Contato" },
  blog: { href: "/blog", label: "Blog" },
  faq: { href: "/faq", label: "FAQ" },
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 p-6 w-full border-b border-white/10 bg-gray-800/80 backdrop-blur-md">
      <div className="w-full 2xl:w-3/4  mx-auto flex justify-between items-center ">
        <div className="flex items-center gap-2">
          <GamepadIcon className="h-12 w-12  text-purple-700 " />
          <span className="text-2xl font-bold bg-linear-to-r from-purple-800 to-purple-400 bg-clip-text text-transparent">
            GameStore
          </span>
        </div>
        <nav>
          <ul className="flex gap-8 text-zinc-300  ">
            {Object.entries(nav).map(([key, item]) => (
              <li
                key={key}
                className="font-semibold text-lg  hover:text-green-400 hover:scale-110 transition-transform duration-300"
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-6">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Buscar jogos..."
              className="h-9 w-64 rounded-lg bg-secondary border-0 pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="cursor-pointer hover:bg-green-400  transition-all duration-300  p-2 rounded-lg">
            <User className="h-6 w-6 text-white" />
          </div>
          <div className="relative cursor-pointer hover:bg-green-400  transition-all duration-300  p-2 rounded-lg">
            <ShoppingCart className="h-6 w-6 text-white" />
            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-purple-800 text-[10px] font-bold text-white flex items-center justify-center">
              3
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
