const str = `{
"time": "20分钟",
  "image": "",
    "material": {
  "排骨": "150g",
    "酱油": "5g",
      "盐": "5g"
},
"flavor": {
  "酱油": "5g",
    "盐": "5g"
},
"steps": [
  {
    "step": "1",
    "img_url": "",
    "name": "准备材料",
    "description": "将排骨放入锅中，加入适量的酱油和少量盐，翻面充分烹饪。",
    "time": "10分钟",
    "temp": "小火"
  },
  {
    "step": "2",
    "img_url": "",
    "name": "炒青菜",
    "description": "将 prepared 材料煎至金黄后捞出，用少量油再次翻炒均匀。若需要additional, you can add other ingredients as needed.",
    "time": "5分钟",
    "temp": "大火"
  },
  {
    "step": "3",
    "img_url": "",
    "name": "炖煮",
    "description": "将火候和时间调至炖煮状态，直至青菜软烂入味。",
    "time": "15分钟",
    "temp": "小火"
  }
],
  "difficulty": "中等",
    "desc": "炒青菜需要煎、翻炒、炖煮的全过程，难度适中。",
      "tips": [
        {
          "tip_id": 1,
          "description": "使用少量油进行翻炒，避免油炸带来的香味不足。"
        },
        {
          "tip_id": 2,
          "description": "煎制时注意耐心，青菜需金黄后捞出以获得更好的口感。"
        },
        {
          "tip_id": 3,
          "description": "炖煮过程中保持火候均匀，避免 overcrow或欠耗时间导致青菜不软烂。"
        }
      ]
}`


console.log(JSON.parse({
  "name": "西红柿炒鸡蛋",
  "time": "20分钟",
  "image": "",
  "material": {
    "西红柿": "100g",
    "鸡蛋": "50g"
  },
  "flavor": {
    "红糖": "1.5g",
    "盐": "1.5g",
    "酱油": "0.8g"
  },
  "steps": [
    {
      "step": "1",
      "img_url": "",
      "name": "准备西红柿",
      "description": "将西红柿切块，去掉蒂子，用平底锅炒制至软烂。",
      "time": "5分钟",
      "temp": "中火"
    },
    {
      "step": "2",
      "img_url": "",
      "name": "炒鸡蛋",
      "description": "将鸡蛋打散，倒入大油翻炒至硬性入味。加入红糖和盐，用小火慢炒至软烂。",
      "time": "10分钟",
      "temp": "大火"
    },
    {
      "step": "3",
      "img_url": "",
      "name": "调味",
      "description": "撒上酱油，大火翻炒均匀，关火收汁。加入盐水25g，避免腥味。",
      "time": "10分钟",
      "temp": "小火"
    }
  ],
  "difficulty": "中等",
  "desc": "西红柿炒鸡蛋是一种简单易学的烹饪技巧，适合大多数家庭制作。",
  "tips": [
    {
      "tip_id": 1,
      "description": "在炒鸡蛋时要注意不要让鸡蛋过于油热，保持均匀入味。",
    },
    {
      "tip_id": 2,
      "description": "西红柿保存后要放入冰箱冷藏一段时间，防止变凉过凉.",
    },
    {
      "tip_id": 3,
      "description": "调味料的添加可以根据口味进行调整，加入适量的红糖和盐以增加味道。",
    }
  ]
}));
