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
import { ChristmasLights, FestiveSnowfall } from '../components/ArchitectureDecor';
import { CameraRig } from '../components/CameraRig';
import { Character2D } from '../components/Character2D';
import { FONT_FAMILY, THEME } from '../components/theme';

interface SceneProps {
  durationInFrames: number;
  isSpeaking: boolean;
}

const MapReliefShot: React.FC<{ shotDuration: number }> = ({ shotDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pin1 = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 10, stiffness: 220 } });
  const pin2 = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 10, stiffness: 220 } });
  const pin3 = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 10, stiffness: 220 } });
  const dashOffset = interpolate(frame, [0, shotDuration], [320, 0]);

  return (
    <CameraRig
      durationInFrames={shotDuration}
      zoomFrom={1.04}
      zoomTo={1.12}
      panXFrom={-26}
      panXTo={28}
      panYFrom={14}
      panYTo={-16}
    >
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #B8E6F5 0%, #7BC4DC 55%, #4B9BB8 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Nubes decorativas de fondo */}
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none">
          <g opacity="0.8">
            <ellipse cx="180" cy="400" rx="110" ry="42" fill={THEME.white} stroke={THEME.ink} strokeWidth="5" />
            <ellipse cx="890" cy="480" rx="95" ry="38" fill={THEME.white} stroke={THEME.ink} strokeWidth="5" />
          </g>

          {/* Mapa en relieve tipo tabla 2D arquitectónica */}
          <g transform="translate(80, 560)">
            {/* Espesor / relieve inferior */}
            <path
              d="M40 160 L260 60 L660 80 L880 190 L850 640 L630 780 L210 740 L20 560 Z"
              fill="#5A3921"
              stroke={THEME.ink}
              strokeWidth="10"
              strokeLinejoin="round"
              transform="translate(0, 48)"
            />
            {/* Superficie principal del mapa */}
            <path
              d="M40 160 L260 60 L660 80 L880 190 L850 640 L630 780 L210 740 L20 560 Z"
              fill="#EBD5A7"
              stroke={THEME.ink}
              strokeWidth="10"
              strokeLinejoin="round"
            />
            {/* Capas topográficas verdes y tierra */}
            <path
              d="M110 210 L290 128 L610 155 L765 250 L725 560 L540 660 L230 620 L105 470 Z"
              fill="#97C986"
              stroke={THEME.ink}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path
              d="M210 250 L360 190 L570 220 L650 350 L560 520 L310 510 L195 400 Z"
              fill="#6AA86A"
              stroke={THEME.ink}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Río azul serpenteante */}
            <path
              d="M90 480 Q 250 400 390 470 T 790 360"
              stroke={THEME.skyTop}
              strokeWidth="36"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M90 480 Q 250 400 390 470 T 790 360"
              stroke={THEME.ink}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="16 26"
              opacity="0.35"
              fill="none"
            />

            {/* Arquitectura mini en el mapa (torres, casas coloniales, puente) */}
            {/* Ciudad izquierda */}
            <g transform="translate(170, 260)">
              <rect x="0" y="34" width="66" height="90" fill="#F4A261" stroke={THEME.ink} strokeWidth="5" />
              <polygon points="-8,34 33,2 74,34" fill={THEME.red} stroke={THEME.ink} strokeWidth="5" strokeLinejoin="round" />
              <rect x="20" y="58" width="24" height="32" rx="4" fill="#FFF7E8" stroke={THEME.ink} strokeWidth="3.5" />
            </g>
            {/* Torre / Catedral central */}
            <g transform="translate(410, 150)">
              <rect x="24" y="40" width="76" height="130" fill="#FFF5DF" stroke={THEME.ink} strokeWidth="6" />
              <polygon points="14,42 62,-8 110,42" fill={THEME.blue} stroke={THEME.ink} strokeWidth="6" strokeLinejoin="round" />
              <rect x="50" y="70" width="24" height="40" rx="12" fill={THEME.ink} />
              <rect x="0" y="96" width="124" height="74" fill="#E8D3B0" stroke={THEME.ink} strokeWidth="5" />
              <rect x="44" y="122" width="36" height="48" rx="18" fill={THEME.woodMid} stroke={THEME.ink} strokeWidth="4" />
            </g>
            {/* Montaña / Tepuy derecho */}
            <g transform="translate(640, 230)">
              <path
                d="M0 120 L26 24 L138 18 L166 120 Z"
                fill="#C47D55"
                stroke={THEME.ink}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <rect x="24" y="14" width="116" height="22" rx="8" fill="#4E9460" stroke={THEME.ink} strokeWidth="5" />
            </g>

            {/* Ruta punteada dorada animada */}
            <path
              d="M204 410 Q 340 280 470 336 T 700 370"
              stroke={THEME.ink}
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
              opacity="0.22"
            />
            <path
              d="M204 410 Q 340 280 470 336 T 700 370"
              stroke={THEME.gold}
              strokeWidth="10"
              strokeDasharray="24 18"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              fill="none"
            />

            {/* Pines de ubicación animados */}
            {[
              { x: 204, y: 404, s: pin1, col: THEME.red },
              { x: 470, y: 332, s: pin2, col: THEME.gold },
              { x: 700, y: 368, s: pin3, col: THEME.teal },
            ].map((p, i) => (
              <g key={i} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
                <path
                  d="M0 0C-22 -26 -30 -44 -30 -58C-30 -76 -17 -90 0 -90C17 -90 30 -76 30 -58C30 -44 22 -26 0 0Z"
                  fill={p.col}
                  stroke={THEME.ink}
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <circle cx="0" cy="-58" r="12" fill={THEME.white} stroke={THEME.ink} strokeWidth="4" />
              </g>
            ))}
          </g>
        </svg>

        {/* Etiqueta flotante del plano */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 1410,
            transform: 'translateX(-50%) rotate(-2deg)',
            backgroundColor: THEME.white,
            border: `6px solid ${THEME.ink}`,
            borderRadius: 24,
            padding: '14px 36px',
            boxShadow: `0 9px 0 ${THEME.ink}`,
            fontFamily: FONT_FAMILY,
            fontWeight: 900,
            fontSize: 40,
            color: THEME.ink,
            whiteSpace: 'nowrap',
          }}
        >
          MAPAS & HISTORIAS REALES
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

const MysteryMagnifierShot: React.FC<{ shotDuration: number }> = ({ shotDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lensX = interpolate(frame, [0, shotDuration], [220, 680], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lensY = 820 + Math.sin(frame * 0.14) * 58;
  const cardPop = spring({ frame, fps, config: { damping: 12, stiffness: 190 } });

  return (
    <CameraRig
      durationInFrames={shotDuration}
      zoomFrom={1.08}
      zoomTo={1.0}
      panXFrom={22}
      panXTo={-18}
    >
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #1F2D4A 0%, #2C4166 72%, #19243A 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Arquitectura interior nocturna con arco de fondo */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 320,
            width: 820,
            height: 1120,
            transform: 'translateX(-50%)',
            borderRadius: '410px 410px 24px 24px',
            backgroundColor: '#31476B',
            border: `8px solid ${THEME.ink}`,
            opacity: 0.72,
          }}
        />

        {/* Tablero de investigación con fotos y cuerda roja */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 470,
            width: 904,
            height: 820,
            backgroundColor: '#C58A52',
            border: `10px solid ${THEME.ink}`,
            borderRadius: 28,
            boxShadow: `0 16px 0 ${THEME.ink}`,
            transform: `scale(${0.92 + cardPop * 0.08})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 22,
              backgroundColor: '#D8A26A',
              border: `5px solid ${THEME.ink}`,
              borderRadius: 16,
            }}
          >
            {/* Hilos rojos conectando pistas */}
            <svg width="860" height="776" viewBox="0 0 860 776" fill="none" style={{ position: 'absolute', inset: 0 }}>
              <line x1="180" y1="180" x2="640" y2="210" stroke={THEME.red} strokeWidth="7" />
              <line x1="180" y1="180" x2="430" y2="520" stroke={THEME.red} strokeWidth="7" />
              <line x1="640" y1="210" x2="430" y2="520" stroke={THEME.red} strokeWidth="7" />
              <circle cx="180" cy="180" r="14" fill={THEME.red} stroke={THEME.ink} strokeWidth="4" />
              <circle cx="640" cy="210" r="14" fill={THEME.gold} stroke={THEME.ink} strokeWidth="4" />
              <circle cx="430" cy="520" r="14" fill={THEME.red} stroke={THEME.ink} strokeWidth="4" />
            </svg>

            {/* Foto pista 1 */}
            <div
              style={{
                position: 'absolute',
                left: 72,
                top: 120,
                width: 240,
                height: 260,
                backgroundColor: THEME.white,
                border: `6px solid ${THEME.ink}`,
                borderRadius: 12,
                transform: 'rotate(-7deg)',
                padding: 16,
                boxShadow: `0 8px 0 rgba(21,24,34,0.22)`,
              }}
            >
              <div style={{ width: '100%', height: 160, backgroundColor: '#243B55', border: `4px solid ${THEME.ink}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 82, color: THEME.gold }}>?</span>
              </div>
              <div style={{ marginTop: 14, fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 26, color: THEME.ink, textAlign: 'center' }}>
                CASO #01
              </div>
            </div>

            {/* Nota pista 2 */}
            <div
              style={{
                position: 'absolute',
                right: 78,
                top: 132,
                width: 256,
                height: 230,
                backgroundColor: THEME.goldLight,
                border: `6px solid ${THEME.ink}`,
                borderRadius: 12,
                transform: 'rotate(6deg)',
                padding: 20,
                boxShadow: `0 8px 0 rgba(21,24,34,0.22)`,
              }}
            >
              <div style={{ fontFamily: FONT_FAMILY, fontWeight: 900, fontSize: 28, color: THEME.ink, marginBottom: 14 }}>
                DATO VIRAL
              </div>
              <div style={{ height: 18, width: '90%', backgroundColor: THEME.ink, borderRadius: 8, opacity: 0.25, marginBottom: 12 }} />
              <div style={{ height: 18, width: '74%', backgroundColor: THEME.ink, borderRadius: 8, opacity: 0.25, marginBottom: 12 }} />
              <div style={{ height: 18, width: '82%', backgroundColor: THEME.red, borderRadius: 8 }} />
            </div>

            {/* Carpeta secreta inferior */}
            <div
              style={{
                position: 'absolute',
                left: 250,
                bottom: 84,
                width: 360,
                height: 230,
                backgroundColor: '#F3D299',
                border: `6px solid ${THEME.ink}`,
                borderRadius: 18,
                boxShadow: `0 10px 0 ${THEME.ink}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <div
                style={{
                  backgroundColor: THEME.red,
                  border: `4px solid ${THEME.ink}`,
                  borderRadius: 10,
                  padding: '6px 20px',
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 30,
                  color: THEME.white,
                  transform: 'rotate(-6deg)',
                }}
              >
                MISTERIO
              </div>
              <div style={{ fontFamily: FONT_FAMILY, fontWeight: 800, fontSize: 24, color: THEME.ink }}>
                Escenas que atrapan
              </div>
            </div>
          </div>
        </div>

        {/* LUPA 2D ANIMADA BARRIENDO LAS PISTAS */}
        <svg
          width="320"
          height="320"
          viewBox="0 0 320 320"
          fill="none"
          style={{
            position: 'absolute',
            left: lensX - 100,
            top: lensY - 120,
            zIndex: 30,
            filter: 'drop-shadow(0px 14px 0px rgba(21,24,34,0.34))',
          }}
        >
          {/* Mango */}
          <line x1="184" y1="184" x2="278" y2="278" stroke={THEME.ink} strokeWidth="44" strokeLinecap="round" />
          <line x1="184" y1="184" x2="278" y2="278" stroke={THEME.red} strokeWidth="26" strokeLinecap="round" />
          {/* Aro de la lupa */}
          <circle cx="126" cy="126" r="88" fill="rgba(130, 224, 255, 0.34)" stroke={THEME.ink} strokeWidth="26" />
          <circle cx="126" cy="126" r="88" fill="none" stroke={THEME.gold} strokeWidth="10" />
          {/* Brillo cristal */}
          <path d="M84 94C96 76 118 68 140 72" stroke={THEME.white} strokeWidth="10" strokeLinecap="round" opacity="0.9" />
          <circle cx="78" cy="116" r="6" fill={THEME.white} opacity="0.9" />
        </svg>

        <FestiveSnowfall count={12} color="rgba(255,232,163,0.7)" />

        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 1410,
            transform: 'translateX(-50%) rotate(2deg)',
            backgroundColor: THEME.gold,
            border: `6px solid ${THEME.ink}`,
            borderRadius: 24,
            padding: '14px 36px',
            boxShadow: `0 9px 0 ${THEME.ink}`,
            fontFamily: FONT_FAMILY,
            fontWeight: 900,
            fontSize: 40,
            color: THEME.ink,
            whiteSpace: 'nowrap',
          }}
        >
          CASOS DE MISTERIO
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

const PhoneCharacterShot: React.FC<{ shotDuration: number; isSpeaking: boolean }> = ({
  shotDuration,
  isSpeaking,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 10, stiffness: 210 } });
  const b2 = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 10, stiffness: 210 } });
  const b3 = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 10, stiffness: 210 } });

  return (
    <CameraRig durationInFrames={shotDuration} zoomFrom={1.0} zoomTo={1.07}>
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #E8F8F5 0%, #B8E7DF 68%, #8ED4C8 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Rayas diagonales limpias */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(-45deg, rgba(255,255,255,0.28) 0px, rgba(255,255,255,0.28) 28px, transparent 28px, transparent 68px)',
          }}
        />

        <ChristmasLights top={6} />

        {/* Tarjetas animadas saliendo del celular */}
        {[
          { label: 'HISTORIAS', x: 88, y: 470, col: THEME.red, rot: -9, s: b1 },
          { label: 'MISTERIO', x: 650, y: 500, col: THEME.blue, rot: 8, s: b2 },
          { label: 'DATOS VIRALES', x: 560, y: 690, col: THEME.gold, rot: -5, s: b3 },
        ].map((chip) => (
          <div
            key={chip.label}
            style={{
              position: 'absolute',
              left: chip.x,
              top: chip.y,
              backgroundColor: chip.col,
              border: `6px solid ${THEME.ink}`,
              borderRadius: 22,
              padding: '16px 28px',
              boxShadow: `0 9px 0 ${THEME.ink}`,
              transform: `scale(${chip.s}) rotate(${chip.rot}deg)`,
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 34,
              color: chip.col === THEME.gold ? THEME.ink : THEME.white,
              zIndex: 28,
            }}
          >
            {chip.label}
          </div>
        ))}

        {/* Personaje 2D sosteniendo celular */}
        <Character2D
          pose="phone"
          mood="excited"
          isSpeaking={isSpeaking}
          christmasHat
          scale={1.58}
          style={{ position: 'absolute', left: 260, top: 820, zIndex: 24 }}
        />

        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 1410,
            transform: 'translateX(-50%) rotate(-1.5deg)',
            backgroundColor: THEME.white,
            border: `6px solid ${THEME.ink}`,
            borderRadius: 24,
            padding: '14px 36px',
            boxShadow: `0 9px 0 ${THEME.ink}`,
            fontFamily: FONT_FAMILY,
            fontWeight: 900,
            fontSize: 38,
            color: THEME.ink,
            whiteSpace: 'nowrap',
            zIndex: 32,
          }}
        >
          HECHO DESDE TU CELULAR
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};

export const Scene3Showcase: React.FC<SceneProps> = ({
  durationInFrames,
  isSpeaking,
}) => {
  const shot1Dur = Math.round(durationInFrames * 0.34);
  const shot2Dur = Math.round(durationInFrames * 0.33);
  const shot3Dur = Math.max(1, durationInFrames - shot1Dur - shot2Dur);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* SFX en cada cambio ágil de cámara */}
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.34} />
      </Sequence>
      <Sequence from={8} durationInFrames={10}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={20} durationInFrames={10}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={shot1Dur} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.36} />
      </Sequence>
      <Sequence from={shot1Dur + shot2Dur} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.36} />
      </Sequence>
      <Sequence from={shot1Dur + shot2Dur + 12} durationInFrames={14}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.38} />
      </Sequence>

      <Sequence from={0} durationInFrames={shot1Dur}>
        <MapReliefShot shotDuration={shot1Dur} />
      </Sequence>
      <Sequence from={shot1Dur} durationInFrames={shot2Dur}>
        <MysteryMagnifierShot shotDuration={shot2Dur} />
      </Sequence>
      <Sequence from={shot1Dur + shot2Dur} durationInFrames={shot3Dur}>
        <PhoneCharacterShot shotDuration={shot3Dur} isSpeaking={isSpeaking} />
      </Sequence>
    </AbsoluteFill>
  );
};
