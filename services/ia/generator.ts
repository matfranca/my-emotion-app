import { GoogleGenAI } from "@google/genai"

export async function generatorExecuse(emotion: string) {
  const ai = new GoogleGenAI({
    apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY,
  })
  const config = {
    thinkingConfig: {
      thinkingBudget: 0,
    },
    systemInstruction: [
      {
        text: `Estou fazendo um app onde o usuario irá inserir uma frase e quero que você informe uma frase motivacional para melhorar o humor e a emoção,
                    ela pode ser uma frase inventada ou já existente, caso seja alguma existente quero que informe de quem é a frase.
                    Responda de forma direta e simples, sem nenhum links ou anexos.
                    Infome somenete uma frase por entrada.`,
      },
    ],
  }
  const model = "gemini-2.5-flash-lite"
  const contents = [
    {
      role: "user",
      parts: [
        {
          text: emotion,
        },
      ],
    },
  ]

  try {
    const response = await ai.models.generateContent({
      model,
      config,
      contents,
    })

    const result = response?.candidates?.[0]?.content?.parts?.[0]?.text
    return result
  } catch (error) {
    return "Tudo isso irá passar!"
  }
}
