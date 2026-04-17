import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProductsScreen from "../screens/ProductsScreen/ProductsScreen";
import ProductDesc from "../screens/ProductDesc/ProductDesc";
import { colors } from "../constants/colors";
import { RootStackParamList } from "../types/navigation.types";

const stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
             <NavigationContainer>
                <stack.Navigator screenOptions={
                  {
                    headerStyle: {backgroundColor: colors.primary500},
                    headerTintColor: colors.gray700,
                    contentStyle: {backgroundColor: colors.gray700},
                  }
                }>
                  <stack.Screen name="ProductsScreen" component={ProductsScreen}/>
                  <stack.Screen name="ProductDesc" component={ProductDesc}/>
                </stack.Navigator>
              </NavigationContainer>
  );
};

export default AppNavigator;