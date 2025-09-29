import { genkit, z } from 'genkit'
import { deepSeek } from '@genkit-ai/compat-oai/deepseek'

const ai = genkit({
  plugins: [deepSeek({ apiKey: process.env.DEEPSEEK_API_KEY })],
})

export const menuSuggestionFlow = ai.defineFlow(
  {
    name: 'menuSuggestionFlow',
    inputSchema: z.object({ theme: z.string() }),
    outputSchema: z.object({ menuItem: z.string() }),
    streamSchema: z.string(),
  },
  async ({ theme }, { sendChunk }) => {
    const { stream, response } = ai.generateStream({
      model: deepSeek.model('deepseek-chat'),
      prompt: `请为一个以${theme}为主题的餐厅发明一道菜单菜品，要求始终用中文输出。`,
    })

    for await (const chunk of stream) {
      sendChunk(chunk.text)
    }

    const { text } = await response
    return { menuItem: text }
  }
)
