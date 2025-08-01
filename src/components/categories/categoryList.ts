import {
  Dumbbell,
  Gamepad2,
  Pickaxe,
  SwordIcon,
  Target,
  Users,
} from "lucide-react";

export const categorys = [
  {
    id: 1,
    icon: SwordIcon,
    quantity: 120,
    title: "Ação",
    color: "text-red-500",
  },
  {
    id: 2,
    icon: Dumbbell,
    quantity: 80,
    title: "Esportes",
    color: "text-green-500",
  },
  {
    id: 3,
    icon: Pickaxe,
    quantity: 60,
    title: "Aventura",
    color: "text-blue-500",
  },
  {
    id: 4,
    icon: Target,
    quantity: 50,
    title: "FPS",
    color: "text-purple-500",
  },

  {
    id: 6,
    icon: Gamepad2,
    quantity: 30,
    title: "Indie",
    color: "text-yellow-500",
  },
  {
    id: 7,
    icon: Users,
    quantity: 70,
    title: "Multijogador",
    color: "text-pink-500",
  },
];
