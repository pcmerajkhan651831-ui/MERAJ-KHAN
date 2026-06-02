import Scene from "@/components/3d/Scene";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden selection:bg-indigo-500/30">
      {/* 3D Background layer */}
      <Scene />
      
      {/* Scrollable Content Layer */}
      <div className="relative z-10 w-full">
        <Hero />
        
        {/* Placeholder for the next section to demonstrate scrolling */}
        <section className="min-h-screen bg-gradient-to-b from-transparent to-black flex items-center justify-center p-6 text-white border-t border-white/10 backdrop-blur-sm">
          <h2 className="text-4xl font-bold">Services Section (Coming Next)</h2>
        </section>
      </div>
    </main>
  );
}