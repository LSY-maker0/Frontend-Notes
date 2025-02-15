# deepseek
 - 开源
 1. 用户增长快，多
 2. 生态会繁荣 （可以定制化）

 - 为什么打造成本低
 1. openai 堆算力 GPU
 2. 英伟达的 cuda 编程
 3. 新的算法 绕开了 英伟达的 cuda 编程

 4. 英伟达股价大跌

deepseek-v3 用了 2048 块 H800 显卡 557.6 万美元， meta llama3 用了 deepseek 的 11 倍。 openai 闭源No.1， llama3 开源No.1

- 性价比高 openai 百万 tokens 280 人民币 
- deepseek 百万tokens 1 人民币

# deepseek 全栈开发
前端 + 后端 + LLM == AI fullstuck

LLM 本地部署（开源）

# ollama
本地部署 LLM 离线
训练好的 LLM，是要有自己的运行环境的
nlp + 机器学习（全球的知识点） + transformers机制 =》 LLM
const add = (x, y) => x + y

LLM(巨大的参数)

# chatBot
vue + koa + deepseek(离线调用)

本地运行的 deepseek，是可以被 ajax 通信的
端口 11434
/api/chat
post