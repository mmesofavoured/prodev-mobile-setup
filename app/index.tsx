import { View, Text, Image, TouchableOpacity } from "react-native";
import { styles } from "../styles";

export default function Index() {
  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/logo.png")} />
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.text}>Login to continue</Text>

      <TouchableOpacity>
        <Text>Login</Text>
      </TouchableOpacity>
    </View>
  );
}
