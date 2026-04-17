import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../types/navigation.types";

type ProductDescRouteProp = RouteProp<RootStackParamList, 'ProductDesc'>;

export type Props = {
    route: ProductDescRouteProp;
};