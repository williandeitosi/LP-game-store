import {
  Facebook,
  GamepadIcon,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className=" flex justify-center py-20 space-y-6 w-full border-t border-gray-700 bg-gray-900 text-white text-xl">
      <div className="w-full 2xl:w-3/4 px-4 py-12 ">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GamepadIcon className="h-12 w-12  text-purple-700 " />
              <span className="text-2xl font-bold bg-linear-to-r from-purple-800 to-purple-400 bg-clip-text text-transparent">
                GameStore
              </span>
            </div>
            <p className="text-gray-400">
              Sua loja de jogos definitiva. Os melhores títulos com os melhores
              preços.
            </p>
            <div className="flex gap-4">
              <Facebook className=" cursor-pointer text-gray-400 hover:text-green-800 transition-colors" />
              <Twitter className=" cursor-pointer text-gray-400 hover:text-green-800 transition-colors" />
              <Instagram className=" cursor-pointer text-gray-400 hover:text-green-800 transition-colors" />
              <Youtube className=" cursor-pointer text-gray-400 hover:text-green-800 transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Loja</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Novos Lançamentos
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Mais Vendidos
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Ofertas
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Grátis para Jogar
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Contato
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Downloads
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Status do Sistema
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Sobre Nós
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Carreiras
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Imprensa
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-800 transition-colors"
                >
                  Desenvolvedores
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center ">
          <p className="text-gray-400">
            &copy; 2024 GameStore. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a
              href="#"
              className="text-gray-400 hover:text-purple-800 transition-colors"
            >
              Política de Privacidade
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-purple-800 transition-colors"
            >
              Termos de Uso
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-purple-800 transition-colors"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
