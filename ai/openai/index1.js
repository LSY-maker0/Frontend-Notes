import OpenAI from "openai";
import fs from "fs"

//在运行环境中读取 github 的 token
const token = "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"
// const token = process.env["GITHUB_TOKEN"];
const endpoint = "https://models.inference.ai.azure.com";
const modelName = "gpt-4o"

function getImageDataUrl(imgUrl, imgFormat) {
  const imageBuffer = fs.readFileSync(imgUrl);
  const imageBase64 = imageBuffer.toString('base64')
  return `data:image/${imgFormat};base64,${imageBase64}`;
}
async function main() {
  const client = new OpenAI({ baseURL: endpoint, apiKey: token });

  const response = await client.chat.completions.create({
    model: modelName,
    temperature: 1.0,
    top_p: 1.0,
    messages: [
      { role: 'system', content: '你是一个详细准确描述图片的好帮手' },
      {
        role: 'user', content: [
          { type: 'text', text: '帮我把这张图片上的书名准确地一一识别出来' },
          {
            type: 'image_url', image_url: {
              url: getImageDataUrl("book.jpg", "jpg"),
              detail: 'auto'
            }
          }
        ]
      },
      // { role: 'system', content: '你是一个艺术家' },
      // { role: 'user', content: '我想开一家花店，请你帮我想一个好听的名字' }
    ]
  })
  // console.log(response.choices[0].message.content);
  console.log(response.choices[0].message.content);

}

main()

