import React from "react";
import { Composition } from "remotion";
import { Ep01MainTenang } from "./episodes/Ep01MainTenang";
import { EP01_TOTAL_FRAMES, FPS } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Ep01MainTenang"
      component={Ep01MainTenang}
      durationInFrames={EP01_TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
