import { generatorExecuse } from "@/services/ia/generator"
import { styles } from "@/styles"
import { MotiView } from "moti"
import React, { useState } from "react"
import {
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native"

export default function Index() {
  const [excuse, setExcuse] = useState("")
  const [answer, setAnswer] = useState("")
  const [isLoading, setLoading] = useState(false)

  const handlePress = async () => {
    if (excuse.length < 5) {
      alert("Mensagem muito curta!")
      return
    }

    setLoading(true)
    setAnswer("")
    const result = await generatorExecuse(excuse)
    setAnswer(result || "...")
    setLoading(false)
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content"></StatusBar>
      <Text style={styles.title}>The Emotion APP</Text>
      <Text style={styles.subtitle}>Me conte mais o que você está sentido</Text>
      <TextInput
        value={excuse}
        onChangeText={setExcuse}
        style={styles.input}
        placeholder="Me diga uma emoção..."
      />
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.button_text}>
          {isLoading ? "Carregando ..." : "Me mostre uma frase motivacional!"}
        </Text>
      </TouchableOpacity>

      {answer && (
        <MotiView
          from={{ opacity: 0, translateY: 200 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={styles.card}
        >
          <Text style={styles.card_title}>Sua desculpa está pronta:</Text>
          <Text style={styles.card_text}>{answer}</Text>
        </MotiView>
      )}
    </View>
  )
}
