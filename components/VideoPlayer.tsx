import { useVideoPlayer, VideoView } from "expo-video";
import { View } from "react-native";

export default function VideoPlayer({
  className,
  isMuted,
  source,
}: {
  className?: string;
  source: string;
  isMuted: boolean;
}) {
  const player = useVideoPlayer(source, (player) => {
    player.loop = true;
    player.muted = isMuted;
    player.play();
    player.timeUpdateEventInterval = 1;
  });

  return (
    <View className="w-full aspect-video">
      <VideoView
        className={className}
        player={player}
        style={{
          width: "100%",
          height: "100%",
          borderBottomLeftRadius: 5,
          borderBottomRightRadius: 5,
        }}
      />
    </View>
  );
}
