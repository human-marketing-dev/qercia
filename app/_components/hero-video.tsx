import { Photo } from "@/app/_components/photo";
import poster from "@/public/fotos/hero-qercia-video.webp";

// Toma aérea del dron (segundos 3 a 23 del original), 1080p y sin audio. AV1 a 60 fps para
// Chrome, Firefox y Edge; HEVC a 30 fps para Safari, que solo reproduce AV1 en equipos
// recientes. Debajo va el primer cuadro como foto: se ve mientras carga el video y en lugar
// de él cuando el sistema pide reducir el movimiento.
export function HeroVideo() {
  return (
    <div className="absolute inset-0">
      <Photo
        src={poster}
        alt="Vista aérea de Qercia entre la vegetación, con las montañas al fondo"
        sizes="100vw"
        eager
        className="absolute inset-0"
      />
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src="/video/hero-qercia-av1.mp4" type='video/mp4; codecs="av01.0.09M.08"' />
        <source src="/video/hero-qercia-hevc.mp4" type='video/mp4; codecs="hvc1.1.6.L120.90"' />
      </video>
    </div>
  );
}
