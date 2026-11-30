import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

const LANYARD_FRONT_IMAGE =
  '/assets/aistudio/ID_Card_Panitia_Jalan_Sehat_Kemerdekaan_Modern_Merah_Hitam_3ea80dff.png';
const LANYARD_BACK_IMAGE =
  '/assets/aistudio/ID_Card_Panitia_Jalan_Sehat_Kemerdekaan_Modern_Merah_Hitam__2__3f6aca9b.png';

export function LanyardCard() {
  const isDraggingRef = useRef(false);
  const dragStartRotateYRef = useRef(0);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const smoothX = useSpring(dragX, { stiffness: 320, damping: 20 });
  const smoothY = useSpring(dragY, { stiffness: 320, damping: 20 });
  const smoothRotateY = useSpring(rawRotateY, { stiffness: 170, damping: 20, mass: 0.85 });

  // Natural pendulum swing & subtle vertical tilt when pulled
  const tiltZ = useTransform(smoothX, [-160, 160], [14, -14]);
  const tiltX = useTransform(smoothY, [-120, 140], [10, -10]);

  // Dynamic SVG paths for the two-sided woven lanyard strap attached to top center
  const leftStrapPath = useTransform([smoothX, smoothY], ([vx, vy]) => {
    const endX = 200 + Number(vx) * 0.9 - 8;
    const endY = 82 + Number(vy);
    const ctrlX = 186 + Number(vx) * 0.35;
    const ctrlY = Math.max(26, endY * 0.52);
    return `M 178 -8 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;
  });

  const rightStrapPath = useTransform([smoothX, smoothY], ([vx, vy]) => {
    const endX = 200 + Number(vx) * 0.9 + 8;
    const endY = 82 + Number(vy);
    const ctrlX = 214 + Number(vx) * 0.35;
    const ctrlY = Math.max(26, endY * 0.52);
    return `M 222 -8 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;
  });

  const handleCardClick = () => {
    if (isDraggingRef.current) return;
    const snapped = Math.round(rawRotateY.get() / 180) * 180;
    rawRotateY.set(snapped + 180);
  };

  return (
    <div className="relative w-full h-[500px] sm:h-[540px] lg:h-full lg:min-h-[520px] flex flex-col items-center justify-center select-none overflow-visible">
      {/* Dynamic Elastic Lanyard Ribbon Overlay */}
      <svg
        viewBox="0 0 400 540"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
      >
        <defs>
          <linearGradient id="lanyardRibbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0A0A0A" />
            <stop offset="65%" stopColor="#1F1F1F" />
            <stop offset="100%" stopColor="#0A0A0A" />
          </linearGradient>
        </defs>

        <motion.path
          d={leftStrapPath}
          fill="none"
          stroke="url(#lanyardRibbonGrad)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <motion.path
          d={leftStrapPath}
          fill="none"
          stroke="#5BE2E7"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <motion.path
          d={rightStrapPath}
          fill="none"
          stroke="url(#lanyardRibbonGrad)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <motion.path
          d={rightStrapPath}
          fill="none"
          stroke="#5BE2E7"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Draggable & Pull-to-Spin 3D Lanyard Card */}
      <div className="relative z-20 w-full flex items-center justify-center pt-10 pb-2">
        <motion.div
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.55}
          dragTransition={{ bounceStiffness: 280, bounceDamping: 14 }}
          style={{
            x: dragX,
            y: dragY,
            rotateZ: tiltZ,
            rotateX: tiltX,
            perspective: 1200,
          }}
          onDragStart={() => {
            isDraggingRef.current = true;
            dragStartRotateYRef.current = rawRotateY.get();
          }}
          onDrag={(_event, info) => {
            // Pulling horizontally directly rotates the hanging card on its lanyard axis
            rawRotateY.set(dragStartRotateYRef.current + info.offset.x * 1.25);
          }}
          onDragEnd={(_event, info) => {
            // Apply release momentum and settle cleanly on either front or back face
            const projected = rawRotateY.get() + info.velocity.x * 0.14;
            const snapped = Math.round(projected / 180) * 180;
            rawRotateY.set(snapped);
            setTimeout(() => {
              isDraggingRef.current = false;
            }, 90);
          }}
          onClick={handleCardClick}
          whileTap={{ scale: 0.99 }}
          className="relative cursor-grab active:cursor-grabbing touch-none flex flex-col items-center"
        >
          {/* Metal Swivel Clasp & Ring connecting Lanyard to ID Card */}
          <div
            aria-hidden="true"
            className="flex flex-col items-center -mb-2.5 z-30 pointer-events-none"
          >
            <div className="w-5 h-3 rounded-full bg-[#E5E5E5] ring-2 ring-[#525252]" />
            <div className="w-3.5 h-4 -mt-0.5 rounded-sm bg-gradient-to-b from-[#525252] to-[#171717] shadow-sm" />
            <div className="w-4 h-3 -mt-0.5 rounded-b-md bg-[#D4D4D4] ring-2 ring-[#262626]" />
          </div>

          {/* 3D Flippable ID Card (borderless) */}
          <motion.div
            style={{
              rotateY: smoothRotateY,
              transformStyle: 'preserve-3d',
              aspectRatio: '591 / 1004',
            }}
            className="relative w-[225px] sm:w-[250px] lg:w-[248px] xl:w-[264px] rounded-2xl shadow-[0_24px_48px_-14px_rgba(10,10,10,0.34)]"
          >
            {/* Front Face (Logo & Tulisan DIGITAL) */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className="absolute inset-0 rounded-2xl overflow-hidden bg-[#0A0A0A]"
            >
              <img
                src={LANYARD_FRONT_IMAGE}
                alt="Kartu lanyard depan Vowsss Digital"
                draggable={false}
                className="w-full h-full object-cover pointer-events-none select-none"
              />
            </div>

            {/* Back Face (Promosi Produk Undangan Digital) */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 rounded-2xl overflow-hidden bg-[#0A0A0A]"
            >
              <img
                src={LANYARD_BACK_IMAGE}
                alt="Kartu lanyard belakang promosi produk undangan digital"
                draggable={false}
                className="w-full h-full object-cover pointer-events-none select-none"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
