// 定义跟菜谱相关的路由
const Router = require('koa-router');
// 创建一个新的 Router实例
const router = new Router();
const axios = require('axios')
const { verify } = require('../utils/jwt.js');

const { getAllCooks, addCook, getCookById, deleteCook } = require('../controllers/index.js');

router.prefix('/cook')

// 使用deepseek获取做菜步骤
router.get('/generateStep', async (ctx) => {
  const { cookName } = ctx.query
  console.log(cookName);
  const message = `你是一个经验丰富的大厨师，
  我想获取关于"${cookName}"这道菜的详细信息包括菜名，想要做这道菜，请你提供制作时长，原料（分析出改道菜的材料是什么和对应用量），调味料（分析该道菜需要用到的调味料，以及对应用量），步骤，难度系数，关于该道菜的一句话描述以及三个提示，这些字段不要少了，保证我能正确转化为JSON格式，以严格遵循以下格式的JSON形式返回：
  {
    "name": "该道菜的名字",
    "time": "制作时长",  返回一个该道菜的制作时长带单位
    "image": "",
    "material": {
      "材料1":"用量"    // 分析出改道菜所需要食材，该菜用到的食材可以多写几个，里面用逗号
    },
    "flavor": {
      "盐": "用量1",  // 分析该道菜需要用到的调味料，以及对应用量
      "酱油": "用量2"
      // 可继续添加更多调味料
    },
    "steps": [   // 做菜的步骤依依列出来 大概4到6步，每一步是一个对象，如下
      {
        "step": "1" 
        "img_url": "",
        "name": "步骤名称",
        "description": "关于该步骤的具体描述",
        "time": "该步骤所需时间，格式为'XX分钟'",
         "temp": "进行该步骤时所需的温度,如小火，大火，常温" // 步骤所需温度描述
      }
    ],
    "difficulty": "该道菜的难度级别，例如'简单'、'中等'、'困难'",
    "description": "关于该道菜的一句话优雅的介绍",
     "tips": [
      {
        "tip_id": 1, 
        "description": "该提示的具体描述"   注意：这里后面不要加逗号
      },
      {
        "tip_id": 2,
        "description": "该提示的具体描述"   注意：这里后面不要加逗号
      },
      {
        "tip_id": 3,
        "description": "该提示的具体描述"   注意：这里后面不要加逗号
      }
    ]
  }
请根据上述格式提供最接近的数据（注意：每一个对象最后一个属性值后面不要加逗号）
 举个例子，按照以下模板返回：
{
    "name": "红烧排骨",
    "time": "20分钟",
    "image": "",
    "material": {
      "排骨": "200g",
    },
    "flavor": {
      "盐": "5g",
      "酱油" "2ml",
      "胡椒粉": "1.5g"
    },
    "steps": [
      {
        "step": "1",
        "img_url": "",
        "name": "准备排骨",
        "description": "在锅中加入足够的水，放入排骨，大火煮开后撇去浮沫，焯水2-3分钟，去除血水和杂质",
        "time": "20分钟",
        "temp": "小火"
      },
      {
        "step": "2",
        "img_url": "",
        "name": "炒排骨",
        "description": "将焯好水的排骨放入锅中，大火快速翻炒，使排骨均匀裹上糖色",
        "time": "15分钟",
        "temp": "大火"
      },
      {
        "step": "3",
        "img_url": "",
        "name": "炖煮",
        "description": "将大火煮开后转小火，盖上锅盖，慢慢炖煮40-60分钟，直到排骨变得软烂入味",
        "time": "8分钟",
        "temp": "小火"
      }
    ],
    "difficulty": "中等",
    "description": "制作红烧排骨需要烤制和调味的步骤，口感鲜美，属于中等难度。",
    "tips": [
      {
        "tip_id": 1,
        "description": "炒制过程中要注意观察排骨的颜色和熟度，避免炒焦"
      },
      {
        "tip_id": 2,
        "description": "根据需要调整火候和时间，确保排骨均匀烤熟。"
      },
      {
        "tip_id": 3,
        "description": "排骨在炒制前需要先进行腌制，这样可以使其更加入味"
      }
    ]
  }  您需要遵循JSON的严格语法规则。属性名和字符串值必须用双引号括起来，属性之间用英文逗号分隔，且不能有多余的逗号。数组中的元素也用英文逗号分隔,每个对象最后一个属性值后面不加逗号,然后根据输入的菜名将其中的信息替换成输入的菜名，灵活一点灵活一点,

  `;
  const data = {
    model: 'deepseek-r1:1.5b', // 模型名称
    messages: [
      {
        role: 'user', // 角色
        content: `${message}`
      }
    ],
    stream: false // 是否流式返回
  }
  // 跟 deepseek 模型进行通信
  const response = await axios.post("http://localhost:11434/api/chat", data)

  const content = response.data.message.content;
  const text = content
  const startIndex = text.indexOf('{');
  const endIndex = text.lastIndexOf('}') + 1;
  const jsonString = text.substring(startIndex, endIndex);
  // console.log(JSON.parse(jsonString));
  // const result = JSON.parse(jsonString)

  // async function generateImg(msg, size, arr) {
  //   try {
  //     const response = await axios.post('https://open.bigmodel.cn/api/paas/v4/images/generations', {
  //       model: 'cogview-3-flash',
  //       prompt: `${msg}`,
  //       size: `${size}`
  //     }, {
  //       headers: {
  //         'Authorization': 'b72aef143aa04df5926766760d422d49.DnNbKZcDbEEN3AiQ',
  //         'Content-Type': 'application/json'
  //       }
  //     });
  //     console.log(response.data.data[0].url)
  //     return response.data.data[0].url;
  //   } catch (error) {
  //     console.log('生成图片失败');
  //   }
  // }

  try {
    ctx.body = {
      code: 200,
      msg: jsonString,
      message: '生成成功'
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      message: '返回数据格式有误'
    }
  }


  // const msg = {
  //   "name": "红烧排骨111",
  //   "time": "20",
  //   "image": "https://imgs.699pic.com/images/500/712/940.jpg!list1x.v2",
  //   "material": {
  //     "排骨": "200g",
  //     "盐": "5g"
  //   },
  //   "flavor": {
  //     "盐": "5g",
  //     "胡椒粉": "1.5g"
  //   },
  //   "steps": [
  //     {
  //       "step": "1",
  //       "img_url": "https://imgs.699pic.com/images/500/712/940.jpg!list1x.v2",
  //       "name": "准备排骨",
  //       "description": "在锅中加入足够的水，放入排骨，大火煮开后撇去浮沫，焯水2-3分钟，去除血水和杂质",
  //       "time": "20分钟",
  //       "temp": "小火"
  //     },
  //     {
  //       "step": "2",
  //       "img_url": "https://imgs.699pic.com/images/500/712/830.jpg!list1x.v2",
  //       "name": "炒排骨",
  //       "description": "将焯好水的排骨放入锅中，大火快速翻炒，使排骨均匀裹上糖色",
  //       "time": "15分钟",
  //       "temp": "大火"
  //     },
  //     {
  //       "step": "3",
  //       "img_url": "https://imgs.699pic.com/images/500/712/840.jpg!list1x.v2",
  //       "name": "炖煮",
  //       "description": "将大火煮开后转小火，盖上锅盖，慢慢炖煮40-60分钟，直到排骨变得软烂入味",
  //       "time": "8分钟",
  //       "temp": "小火"
  //     }
  //   ],
  //   "difficulty": "中等",
  //   "description": "制作红烧排骨需要烤制和调味的步骤，口感鲜美，属于中等难度。",
  //   "tips": [
  //     {
  //       "tip_id": 1,
  //       "description": "每条排骨在小火烤20分钟时捞出沥干水，盐水大约50g，以保持颜色鲜艳。"
  //     },
  //     {
  //       "tip_id": 2,
  //       "description": "根据需要调整火候和时间，确保排骨均匀烤熟。"
  //     },
  //     {
  //       "tip_id": 3,
  //       "description": "捞出排骨后，盐水大约50g，以保持排骨的鲜味。"
  //     }
  //   ]
  // }
  // try {
  //   ctx.body = {
  //     code: 200,
  //     data: msg,
  //     message: '查询成功'
  //   }
  // } catch (error) {
  //   ctx.body = {
  //     code: 500,
  //     data: error,
  //     message: '服务器异常啊啊啊啊啊啊啊啊啊啊2'
  //   }
  // }
})

// 获取我的食谱
router.get('/getAllCooks', verify(), async (ctx, next) => {
  try {
    const { id } = ctx.query
    const res = await getAllCooks(id)
    if (res.length) {
      ctx.body = {
        code: 200,
        data: res,
        message: '查询成功'
      }
    } else {
      ctx.body = {
        code: 200,
        data: [],
        message: '暂无数据'
      }
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      data: error,
      message: '服务器异常'
    }
  }
})

// 添加一个食谱
router.post('/addCook', verify(), async (ctx, next) => {
  const { userId, steps } = ctx.request.body
  console.log(steps.name);

  const res = await addCook(userId, steps)

  try {
    if (res.note === 1) {
      ctx.body = {
        code: 200,
        note: res.note,
        message: '已经添加过'
      }
    } else if (res) {
      ctx.body = {
        code: 200,
        note: res.note,
        message: '添加成功'
      }
    } else {
      ctx.body = {
        code: 500,
        message: '添加失败'
      }
    }
  } catch {
    ctx.body = {
      code: 500,
      message: '服务器异常'
    }
  }

})

// 根据id获取菜谱
router.get('/getCookById', verify(), async (ctx, next) => {
  const { id } = ctx.query
  const username = ctx.username
  const res = await getCookById(id, username)

  try {
    ctx.body = {
      code: 200,
      data: res,
      message: '查询成功'
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      data: error,
      message: '服务器异常'
    }
  }
})

// deepseek获取每日推荐
router.get('/getRecommend', async (ctx, next) => {
  const msg = '请帮我推荐一道菜，并提供以下信息：该菜的图片URL、菜品名称、简短描述（8个字）、制作所需时间、制作难度等级。请将这些信息以JSON格式返回。例如{"image":"https://imgs.699pic.com/images/500/712/940.jpg!list1x.v2","name":"菜品名称","description":"菜品描述（8个字，优雅一点）,"time":"制作时长","difficulty":"制作难度"}'
  const data = {
    model: 'deepseek-r1:1.5b', // 模型名称
    messages: [
      {
        role: 'user', // 角色
        content: msg
      }
    ],
    stream: false // 是否流式返回
  }
  // 跟 deepseek 模型进行通信
  const response = await axios.post("http://localhost:11434/api/chat", data)
  // console.log(response.data.message.content);

  const content = response.data.message.content;
  // 使用正则表达式移除<think>标签和其内部的所有内容
  const text = content
  const startIndex = text.indexOf('{');
  const endIndex = text.lastIndexOf('}') + 1;
  const jsonString = text.substring(startIndex, endIndex);
  console.log(jsonString);
  try {
    ctx.body = {
      code: 200,
      data: jsonString,
      message: '查询成功'
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      message: '返回数据格式有误'
    }
  }
})


// 根据id删除某个菜
router.get('/deleteCookById', async (ctx, next) => {
  const { id } = ctx.query
  const username = ctx.username

  try {
    await deleteCook(id, username)
    ctx.body = {
      code: 200,
      message: '删除成功'
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      message: '服务器异常'
    }
  }
})

router.get('/generateImg', async (ctx, next) => {
  const { msg, size } = ctx.query
  async function generateImg(msg, size) {
    try {
      const response = await axios.post('https://open.bigmodel.cn/api/paas/v4/images/generations', {
        model: 'cogview-3-flash',
        prompt: `${msg}`,
        size: `${size}`
      }, {
        headers: {
          'Authorization': 'b72aef143aa04df5926766760d422d49.DnNbKZcDbEEN3AiQ',
          'Content-Type': 'application/json'
        }
      });
      console.log(response.data.data[0].url)
      return response.data.data[0].url;
    } catch (error) {
      console.log('生成图片失败');
    }
  }
  try {
    const url = await generateImg(msg, size); // 使用await等待异步函数完成
    ctx.body = {
      code: 200,
      url: url
    };
  } catch (error) {
    ctx.body = {
      code: 500,
      message: '生成图片失败'
    };
  }
})

module.exports = {
  cookRouter: router
};