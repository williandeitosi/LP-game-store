import Header from "@/components/Header";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="bg-gray-700 min-h-screen">
      <Header />
      <main>
        <Hero />
      </main>
    </div>
  );
}
