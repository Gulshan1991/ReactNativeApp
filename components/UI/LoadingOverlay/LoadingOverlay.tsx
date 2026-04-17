import { ActivityIndicator, View } from "react-native";
import { styles } from "./LoadingOverlay.style";

const LoadingOverlay: React.FC = () => {
    return (
        <View style={styles.container}>
            <ActivityIndicator size='large' color='#0000ff'/>
        </View>
    );
};

export default LoadingOverlay;