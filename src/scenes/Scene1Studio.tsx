import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  ChristmasLights,
  FestiveSnowfall,
  PottedPlant,
  WainscotingWall,
} from '../components/ArchitectureDecor';
import { CameraRig } from '../components/CameraRig';
import { Character2D } from '../components/Character2D';
import { FONT_FAMILY, THEME } from '../components/theme';
import { VenezuelaMap } from '../components/VenezuelaMap';

interface SceneProps {
  durationInFrames: number;
  isSpeaking: boolean;
}

export const Scene1Studio: React.FC<SceneProps> = ({
  durationInFrames,
  isSpeaking,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cloudDrift = interpolate(frame, [0, durationInFrames], [0, 52]);
  const mapStart = Math.round(durationInFrames * 0.1);
  const lampGlowPulse = 0.85 + 0.15 * Math.sin(frame * 0.1);

  const phonePop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  const monitorWave = Math.sin(frame * 0.25) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: '#F9EBD2', overflow: 'hidden' }}>
      {/* SFX cortos */}
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.34} />
      </Sequence>
      <Sequence from={mapStart + 2} durationInFrames={15}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.42} />
      </Sequence>
      <Sequence from={mapStart + 18} durationInFrames={22}>
        <Audio src={staticFile('sfx/chime.wav')} volume={0.3} />
      </Sequence>

      <CameraRig
        durationInFrames={durationInFrames}
        zoomFrom={1.0}
        zoomTo={1.06}
        panXFrom={-10}
        panXTo={10}
        panYFrom={6}
        panYTo={-8}
      >
        {/* Fondo de pared del estudio con franjas sutiles */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, #FBF0DB 0%, #F2DEC0 65%, #E7CDA4 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(21,24,34,0.03) 0px, rgba(21,24,34,0.03) 4px, transparent 4px, transparent 76px)',
          }}
        />

        {/* VENTANA ARQUEADA CON ARQUITECTURA EXTERIOR */}
        <div
          style={{
            position: 'absolute',
            left: 58,
            top: 325,
            width: 470,
            height: 550,
            borderRadius: '235px 235px 18px 18px',
            border: `10px solid ${THEME.ink}`,
            backgroundColor: THEME.skyTop,
            overflow: 'hidden',
            boxShadow: `0 12px 0 rgba(21,24,34,0.16)`,
          }}
        >
          <svg width="470" height="550" viewBox="0 0 470 550" fill="none">
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4CB1E6" />
                <stop offset="100%" stopColor="#D1F1FF" />
              </linearGradient>
            </defs>
            <rect width="470" height="550" fill="url(#skyGrad)" />

            {/* Nubes en movimiento */}
            <g transform={`translate(${cloudDrift - 25}, 78)`}>
              <ellipse cx="90" cy="40" rx="52" ry="26" fill={THEME.white} stroke={THEME.ink} strokeWidth="4" />
              <ellipse cx="132" cy="34" rx="40" ry="22" fill={THEME.white} />
              <ellipse cx="62" cy="46" rx="34" ry="18" fill={THEME.white} />
            </g>
            <g transform={`translate(${260 - cloudDrift * 0.6}, 148)`}>
              <ellipse cx="95" cy="34" rx="46" ry="22" fill={THEME.white} stroke={THEME.ink} strokeWidth="4" />
              <ellipse cx="128" cy="38" rx="30" ry="16" fill={THEME.white} />
            </g>

            {/* Montañas estilo Ávila */}
            <path
              d="M-20 430 L90 250 L185 335 L295 215 L410 325 L495 270 L495 550 L-20 550 Z"
              fill="#3F9176"
              stroke={THEME.ink}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M295 215 L360 365 L495 550 L295 550 Z"
              fill="#2E755F"
              opacity="0.45"
            />

            {/* Arquitectura exterior: edificios y techos coloniales */}
            <rect x="24" y="340" width="90" height="210" fill="#E8A87C" stroke={THEME.ink} strokeWidth="5" />
            <polygon points="18,342 69,306 120,342" fill="#C3523C" stroke={THEME.ink} strokeWidth="5" strokeLinejoin="round" />
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <rect x="42" y={362 + r * 44} width="20" height="24" rx="3" fill="#FFF3C4" stroke={THEME.ink} strokeWidth="3" />
                <rect x="76" y={362 + r * 44} width="20" height="24" rx="3" fill="#FFF3C4" stroke={THEME.ink} strokeWidth="3" />
              </g>
            ))}

            <rect x="128" y="302" width="110" height="248" fill="#F2D096" stroke={THEME.ink} strokeWidth="5" />
            {[0, 1, 2, 3].map((r) => (
              <g key={r}>
                <rect x="148" y={326 + r * 46} width="24" height="28" rx="4" fill="#6CC4EE" stroke={THEME.ink} strokeWidth="3" />
                <rect x="190" y={326 + r * 46} width="24" height="28" rx="4" fill="#FFF3C4" stroke={THEME.ink} strokeWidth="3" />
              </g>
            ))}

            <rect x="252" y="358" width="96" height="192" fill="#90C2E7" stroke={THEME.ink} strokeWidth="5" />
            <rect x="282" y="326" width="36" height="32" fill="#D9534F" stroke={THEME.ink} strokeWidth="5" />
            <polygon points="274,326 300,298 326,326" fill={THEME.pineGreen} stroke={THEME.ink} strokeWidth="4" strokeLinejoin="round" />
            {[0, 1].map((r) => (
              <rect key={r} x="272" y={386 + r * 48} width="56" height="26" rx="4" fill="#FFFDF8" stroke={THEME.ink} strokeWidth="3" />
            ))}

            <rect x="360" y="322" width="102" height="228" fill="#DF8C6B" stroke={THEME.ink} strokeWidth="5" />
            <polygon points="354,324 411,286 468,324" fill="#A63A32" stroke={THEME.ink} strokeWidth="5" strokeLinejoin="round" />
          </svg>

          {/* Marcos interiores de la ventana */}
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 10, backgroundColor: THEME.ink, transform: 'translateX(-50%)' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: '52%', height: 10, backgroundColor: THEME.ink }} />
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, backgroundColor: THEME.white, borderTop: `5px solid ${THEME.ink}` }} />
        </div>

        {/* Repisa pequeña sobre pared derecha */}
        <div
          style={{
            position: 'absolute',
            right: 54,
            top: 392,
            width: 390,
            height: 24,
            backgroundColor: THEME.woodMid,
            border: `5px solid ${THEME.ink}`,
            borderRadius: 10,
            boxShadow: `0 7px 0 rgba(21,24,34,0.16)`,
          }}
        />
        {/* Libros y mini pino sobre repisa */}
        <div style={{ position: 'absolute', right: 86, top: 320, display: 'flex', alignItems: 'flex-end', gap: 6 }}>
          <div style={{ width: 28, height: 72, backgroundColor: THEME.red, border: `4px solid ${THEME.ink}`, borderRadius: 5 }} />
          <div style={{ width: 24, height: 60, backgroundColor: THEME.gold, border: `4px solid ${THEME.ink}`, borderRadius: 5 }} />
          <div style={{ width: 30, height: 76, backgroundColor: THEME.teal, border: `4px solid ${THEME.ink}`, borderRadius: 5 }} />
        </div>

        {/* Zócalo y piso */}
        <WainscotingWall top={960} wallColor="#EED7B4" panelColor="#DEC196" />

        {/* Planta decorativa */}
        <PottedPlant x={34} y={962} scale={1.15} />

        {/* Luces navideñas y nieve sutil */}
        <ChristmasLights top={6} />
        <FestiveSnowfall count={15} color="rgba(255,255,255,0.75)" />

        {/* SILUETA DE VENEZUELA + CARTEL "IA GRATIS" */}
        <VenezuelaMap
          showSign
          signText="IA GRATIS"
          startFrame={mapStart}
          width={450}
          style={{ position: 'absolute', right: 44, top: 440, zIndex: 20 }}
        />

        {/* PERSONAJE 2D EN EL ESTUDIO */}
        <Character2D
          pose="explain"
          mood="excited"
          isSpeaking={isSpeaking}
          christmasHat
          scale={1.32}
          style={{ position: 'absolute', left: 106, top: 750, zIndex: 22 }}
        />

        {/* ESCRITORIO DEL ESTUDIO */}
        <div
          style={{
            position: 'absolute',
            left: 34,
            right: 34,
            top: 1245,
            height: 410,
            zIndex: 26,
          }}
        >
          {/* Patas del escritorio */}
          <div style={{ position: 'absolute', left: 56, top: 58, width: 42, height: 340, backgroundColor: THEME.woodDark, border: `6px solid ${THEME.ink}`, borderRadius: 10 }} />
          <div style={{ position: 'absolute', right: 56, top: 58, width: 42, height: 340, backgroundColor: THEME.woodDark, border: `6px solid ${THEME.ink}`, borderRadius: 10 }} />

          {/* Panel trasero / cajón */}
          <div style={{ position: 'absolute', left: 96, right: 96, top: 56, height: 118, backgroundColor: THEME.woodMid, border: `6px solid ${THEME.ink}`, borderRadius: 12 }}>
            <div style={{ width: 92, height: 16, borderRadius: 99, backgroundColor: THEME.gold, border: `4px solid ${THEME.ink}`, margin: '44px auto 0' }} />
          </div>

          {/* Tapa principal del escritorio */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: 62,
              backgroundColor: THEME.woodLight,
              border: `7px solid ${THEME.ink}`,
              borderRadius: 18,
              boxShadow: `0 12px 0 rgba(21,24,34,0.22)`,
            }}
          />

          {/* LÁMPARA DE ESCRITORIO CON HALO CÁLIDO */}
          <div style={{ position: 'absolute', left: 46, top: -214, width: 170, height: 220 }}>
            <svg width="210" height="260" viewBox="0 0 210 260" fill="none">
              {/* Cono de luz cálida */}
              <polygon
                points="108,82 28,224 202,224"
                fill="rgba(255, 224, 120, 0.34)"
                opacity={lampGlowPulse}
              />
              {/* Base */}
              <rect x="26" y="196" width="84" height="22" rx="11" fill={THEME.red} stroke={THEME.ink} strokeWidth="6" />
              {/* Brazos articulados */}
              <line x1="68" y1="196" x2="48" y2="118" stroke={THEME.ink} strokeWidth="14" strokeLinecap="round" />
              <line x1="68" y1="196" x2="48" y2="118" stroke={THEME.gold} strokeWidth="6" strokeLinecap="round" />
              <line x1="48" y1="118" x2="104" y2="66" stroke={THEME.ink} strokeWidth="14" strokeLinecap="round" />
              <line x1="48" y1="118" x2="104" y2="66" stroke={THEME.gold} strokeWidth="6" strokeLinecap="round" />
              {/* Pantalla */}
              <path
                d="M78 46L138 78L108 104L68 82L78 46Z"
                fill={THEME.red}
                stroke={THEME.ink}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <circle cx="108" cy="84" r="10" fill="#FFF7C2" stroke={THEME.ink} strokeWidth="3.5" />
            </svg>
          </div>

          {/* MONITOR DE ESTUDIO */}
          <div style={{ position: 'absolute', left: 312, top: -226, width: 396, height: 240 }}>
            <svg width="396" height="240" viewBox="0 0 396 240" fill="none">
              {/* Base */}
              <rect x="148" y="206" width="100" height="20" rx="8" fill="#465066" stroke={THEME.ink} strokeWidth="6" />
              <rect x="180" y="176" width="36" height="32" fill="#63708A" stroke={THEME.ink} strokeWidth="6" />
              {/* Marco exterior */}
              <rect x="8" y="6" width="380" height="178" rx="22" fill="#2A3042" stroke={THEME.ink} strokeWidth="7" />
              {/* Pantalla */}
              <rect x="26" y="24" width="344" height="142" rx="12" fill="#132238" stroke={THEME.ink} strokeWidth="4" />
              {/* Mini escena 2D animada dentro del monitor */}
              <rect x="42" y="40" width="170" height="84" rx="8" fill="#6CC4EE" stroke={THEME.ink} strokeWidth="3" />
              <circle cx="102" cy={78 + monitorWave * 0.4} r="18" fill={THEME.gold} stroke={THEME.ink} strokeWidth="3" />
              <rect x="136" y="62" width="56" height="44" rx="6" fill={THEME.red} stroke={THEME.ink} strokeWidth="3" />
              {/* Línea de tiempo cartoon */}
              <rect x="42" y="134" width="312" height="18" rx="6" fill="#2D4364" />
              <rect x="48" y="138" width="90" height="10" rx="4" fill={THEME.gold} />
              <rect x="144" y="138" width="108" height="10" rx="4" fill={THEME.tealLight} />
              <rect x="258" y="138" width="76" height="10" rx="4" fill={THEME.red} />
              {/* Panel derecho IA */}
              <rect x="226" y="40" width="128" height="24" rx="6" fill={THEME.teal} />
              <rect x="226" y="72" width="98" height="14" rx="5" fill="#73C2FB" />
              <rect x="226" y="94" width="118" height="14" rx="5" fill={THEME.goldLight} />
              <rect x="226" y="114" width="84" height="10" rx="5" fill="#FF758F" />
            </svg>
          </div>

          {/* TELÉFONO EN SOPORTE */}
          <div
            style={{
              position: 'absolute',
              right: 84,
              top: -158,
              width: 112,
              height: 168,
              transform: `scale(${phonePop}) rotate(-6deg)`,
              transformOrigin: 'bottom center',
            }}
          >
            <svg width="112" height="168" viewBox="0 0 112 168" fill="none">
              <path d="M22 146H92L82 122H34L22 146Z" fill="#465066" stroke={THEME.ink} strokeWidth="5" strokeLinejoin="round" />
              <rect x="18" y="8" width="76" height="132" rx="16" fill={THEME.ink} stroke={THEME.ink} strokeWidth="4" />
              <rect x="27" y="20" width="58" height="104" rx="9" fill="#FFF7E8" />
              <rect x="34" y="29" width="44" height="44" rx="8" fill={THEME.tealLight} stroke={THEME.ink} strokeWidth="3" />
              <polygon points="50,41 66,51 50,61" fill={THEME.white} stroke={THEME.ink} strokeWidth="2.5" strokeLinejoin="round" />
              <rect x="34" y="82" width="44" height="10" rx="5" fill={THEME.red} />
              <rect x="34" y="98" width="32" height="10" rx="5" fill={THEME.gold} />
            </svg>
          </div>
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};
