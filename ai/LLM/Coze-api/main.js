// 前端 调用 Coze API 的示例代码

const endpoint = 'https://api.coze.cn/open_api/v2/chat'

const payload = {
  bot_id: '7491586262445473826',
  user: 'vae',
  query: '你好',
  stream: false,
  custom_variables: {
    prompt: '你是一个 AI助手'
  }
}

const response = await fetch(endpoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${import.meta.env.VITE_Coze_API_Key}`,
  },
  body: JSON.stringify(payload),
})

const data = await response.json()

document.getElementById('reply').textContent = data.message[0].content