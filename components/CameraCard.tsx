import { Text, View } from "react-native";
import { useTheme } from "react-native-paper";
import VideoPlayer from "./VideoPlayer";

  export default function CameraCard({
    cameraName,
    streamUri,
  }: {
    cameraName: string;
    streamUri: string;
  }) {
    const theme = useTheme();

    return (
      <View
        className="flex flex-col w-full rounded-lg box-border"
        style={{ backgroundColor: theme.colors.primaryContainer }}
      >
        {/* Cabeçalho do Card */}
        <View className="flex flex-row justify-between items-center p-2">
          <Text
            className="text-lg font-semibold ml-2 text-white"
            style={{ color: theme.colors.onPrimaryContainer }}
          >
            {cameraName}
          </Text>
          <View className={"px-2 py-1 rounded-lg bg-green-500"}>
            <Text className="text-white font-bold text-xs">Online</Text>
          </View>
        </View>

        {/* Área de Visualização do Vídeo */}
        <VideoPlayer
          className="flex-1 rounded-lg"
          isMuted={false}
          source={streamUri}
        />
      </View>
    );
  }
