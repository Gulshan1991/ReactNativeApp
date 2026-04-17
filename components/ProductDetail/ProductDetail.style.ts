import { StyleSheet } from "react-native";
import { colors } from "../../constants/colors";

export const styles = StyleSheet.create(
    {
        container: {
            flex: 1,
            paddingHorizontal: 8,
            paddingVertical: 20,
            backgroundColor: colors.primary500,
        },
        name: {
            fontSize: 30,
            fontWeight:'bold',
            marginBottom: 4,
            color: colors.gray700,
        },
        priceContainer: {
            flexDirection: 'row',
            alignItems: 'center',
         },
        textBold: {
           fontSize: 15,
           color: colors.gray700,
           fontWeight: 'bold',
           paddingRight: 4,
        },
        textBase: {
        fontSize: 12,
        color: colors.gray700,
       },

    }
);