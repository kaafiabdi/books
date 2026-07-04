import { Text, View } from "react-native";
import "./global.css"
import { Link } from "expo-router";


export default function Index() {
  return (
    <View>
      <Text>this is home page</Text>
      <Link href={"/signup"}>signupt</Link>
    </View>
  );
}
