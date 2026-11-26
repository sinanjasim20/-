import { Composition, Still } from "remotion";
import { Sheet, sheetMetadata } from "./lib/Sheet";
import { NOVA_CENTER_FRAMES, NovaCenter } from "./reels/nova-center/NovaCenter";

// Every reel is one 1080 × 1920 composition at 30 frames a second.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NovaCenter"
        component={NovaCenter}
        durationInFrames={NOVA_CENTER_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="Sheet"
        component={Sheet}
        width={1080}
        height={1080}
        defaultProps={{ items: [], columns: 4 }}
        calculateMetadata={sheetMetadata}
      />
    </>
  );
};
