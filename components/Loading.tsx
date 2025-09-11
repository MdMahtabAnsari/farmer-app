import { View } from "tamagui";
import { LoaderCircle } from "@tamagui/lucide-icons";

const Loading = () => {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <LoaderCircle />
        </View>
    );
};

export default Loading;
