import { GameController } from "@/components/GameController";

export default function Home() {
  return (
    <main className="w-screen h-[100dvh] overflow-hidden bg-black flex items-center justify-center">
      {/* Wrapper mobile-first: simula tela de smartphone no desktop */}
      <div className="relative w-full h-full max-w-[450px] shadow-[0_0_60px_rgba(0,0,0,0.85)] bg-dominant overflow-hidden border-x border-[#151515]">
        <GameController />
      </div>
    </main>
  );
}
