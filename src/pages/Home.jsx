import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Scene from "../components/three/Scene";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* 3D Background */}
      

      <Navbar />

      <main className="relative ">
        <Hero />
      </main>
      <div className="fixed inset-0 ">
        <Scene />
      </div>
    </div>
  );
}