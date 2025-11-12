import CameraCard from "@/components/CameraCard";
import { Text, View } from "react-native";
import { useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

const CAMERA_URI =
  "rtsp://admin:@192.168.18.2:554/user=admin_password=_channel=0_stream=0.sdp?";

export const PLACEHOLDER_VIDEO_URI =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export default function Index() {
  const theme = useTheme();

  return (  
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: theme.colors.background }}
    >
      <View className="px-5 py-5 flex-1 flex-col gap-5">
        <Text
          className="text-3xl font-bold text-left"
          style={{ color: theme.colors.onBackground }}
        >
          Monitor de Câmeras
        </Text>

        {/* <CameraCard cameraName="Garagem" streamUri={PLACEHOLDER_VIDEO_URI} /> */}
        <CameraCard cameraName="Área de churrasco" streamUri={CAMERA_URI} />
      </View>
    </SafeAreaView>
  );
}
