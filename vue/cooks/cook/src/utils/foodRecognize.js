import OpenAI from "openai";

//在运行环境中读取 github 的 token
const token = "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"
// const token = process.env["GITHUB_TOKEN"];
const endpoint = "https://models.inference.ai.azure.com";
const modelName = "gpt-4o"

export async function main(base64Image) {
  // // const client = new OpenAI({
  // //   baseURL: endpoint, apiKey: token, dangerouslyAllowBrowser: true
  // // });

  // // 使用传入的base64Image来构造image_url
  // const response = await client.chat.completions.create({
  //   model: modelName,
  //   temperature: 1.0,
  //   top_p: 1.0,
  //   messages: [
  //     { role: 'system', content: '你是一个可以识别食材的好帮手' },
  //     {
  //       role: 'user', content: [
  //         {
  //           type: 'text', text: `请帮我分析这张图片中的食材：
  //           - 确定食材的名字；
  //           - 提供匹配度（如果可能的话）；
  //           - 列出两个与之非常相似的其他食材；
  //           - 提供该食材的四种最主要的营养成分；
  //           - 给出一条大约150字左右的健康提示；
  //           - 建议合适的存储方法；
  //           - 推荐两个包含此食材的菜谱，每个菜谱应包括图片（返回url地址）、名字和一个约50字的概述。
  //           请以JSON格式返回上述所有信息。键用英文，分别为{name,match,similar,nutrition,tips,store,recommend:{image,name,desc}},值用中文,}`
  //         },
  //         {
  //           type: 'image_url', image_url: {
  //             url: base64Image, // 直接使用传入的Base64图像数据
  //             detail: 'auto'
  //           }
  //         }
  //       ]
  //     },
  //   ]
  // });

  // // console.log(response.choices[0].message.content);
  // return response.choices[0].message.content; // 返回结果以便进一步处理
  return {
    name: "西红柿11111",
    match: "80%",
    similar: ["番茄", "樱桃"],
    nutrition: {
      水分: "94%",
      热量: "12千卡/100克",
      番茄红素: "22毫克/100克",
      膳食纤维: "1.2克/100克",
    },
    tips: "含有丰富维生素c",
    store: "阴凉通风处",
    recommend: [
      {
        image: "test.jpg",
        name: "西红柿炒鸡蛋",
        desc: "非常可口，非常推荐"
      },
      {
        image: "test2.jpg",
        name: "西红柿",
        desc: "好吃想吃"
      }
    ]
  }
}

