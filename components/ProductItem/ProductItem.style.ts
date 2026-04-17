import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export const styles = StyleSheet.create({

    container: {
        padding: 12,
        marginVertical: 8,
        backgroundColor: colors.primary500,
        justifyContent: 'space-between',
        borderRadius: 6,
    },
    innerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1,
    },
    nameContainer:{
       flexDirection: 'row',
       justifyContent: 'space-between', 
    },
    textBase: {
        fontSize: 16,
        color: colors.gray700,
    },
    textBold: {
        fontSize: 16,
        color: colors.gray700,
        fontWeight: 'bold',
        paddingRight: 4,
    },
    description: {
        flexShrink: 1,
    },
});