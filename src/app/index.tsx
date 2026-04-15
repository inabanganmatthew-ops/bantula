import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.textstyle}>Shane Matthew I Bantula</Text>
      <Text style={styles.textstyle2}> BSIT 2A</Text>

      <Link href={"/about"}>About</Link>
      <Link href={"/life"}>This is my life</Link>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "black",
   
  },
  textstyle: {
    fontSize: 30,
    color: "white",
  },

  textstyle2: {
    fontSize: 20,
    color: "white",
  }

});
