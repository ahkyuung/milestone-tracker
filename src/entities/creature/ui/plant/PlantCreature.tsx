import { PLANT_VARIANTS, type PlantVariant } from "./variants";
import { Leaf } from "./Leaf";
import { PotSvg } from "./PotSvg";
import { Bloom } from "./Bloom";

interface PlantCreatureProps {
  stage?: number;
  size?: number;
  variant?: PlantVariant;
}

export const PlantCreature = ({ stage = 4, size = 200, variant = "a" }: PlantCreatureProps) => {
  const V = PLANT_VARIANTS[variant];
  const potSize = size * 0.62;
  const leafSize = size * (0.18 + stage * 0.04);
  const stemBase = size * 0.08 + potSize * 0.05;

  return (
    <div style={{ width: size, height: size, position: "relative" }}>
      <div
        style={{
          position: "absolute",
          bottom: size * 0.06,
          left: "50%",
          width: size * 0.65,
          height: 5,
          borderRadius: "50%",
          background: "rgba(58,47,28,0.14)",
          transform: "translateX(-50%)",
          filter: "blur(3px)",
        }}
      />
      <div style={{ position: "absolute", bottom: size * 0.08, left: "50%", transform: "translateX(-50%)" }}>
        <PotSvg variant={variant} size={potSize} />
      </div>
      {stage >= 1 && (
        <div
          style={{
            position: "absolute",
            bottom: stemBase,
            left: "50%",
            transform: "translateX(-50%)",
            width: size,
            height: size,
            pointerEvents: "none",
          }}
        >
          {stage >= 3 && (
            <>
              <div style={{ position: "absolute", bottom: 0, left: `calc(50% - ${leafSize * 0.42 + 22}px)`, transformOrigin: "bottom center" }}>
                <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * 0.8} rotate={-46} />
              </div>
              <div style={{ position: "absolute", bottom: 0, right: `calc(50% - ${leafSize * 0.42 + 22}px)`, transformOrigin: "bottom center" }}>
                <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * 0.8} rotate={46} mirror />
              </div>
            </>
          )}
          {stage >= 2 && (
            <>
              <div style={{ position: "absolute", bottom: 0, left: `calc(50% - ${leafSize * 0.42 + 4}px)`, transformOrigin: "bottom center" }}>
                <Leaf color={V.leafLight} deep={V.leafDeep} size={leafSize * 0.95} rotate={-20} />
              </div>
              <div style={{ position: "absolute", bottom: 0, right: `calc(50% - ${leafSize * 0.42 + 4}px)`, transformOrigin: "bottom center" }}>
                <Leaf color={V.leafLight} deep={V.leafDeep} size={leafSize * 0.95} rotate={20} mirror />
              </div>
            </>
          )}
          <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", transformOrigin: "bottom center" }}>
            <Leaf color={V.leaf} deep={V.leafDeep} size={leafSize * (stage >= 2 ? 1.05 : 0.85)} />
          </div>
          {stage >= 4 && (
            <>
              <Bloom
                color={V.bloom}
                size={14}
                style={{ position: "absolute", bottom: leafSize * 1.5, left: "50%", transform: "translateX(-150%)" }}
              />
              <Bloom
                color={V.bloom}
                size={16}
                style={{ position: "absolute", bottom: leafSize * 1.4, left: "50%", transform: "translateX(40%)" }}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};
