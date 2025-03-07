const str = `{
    "name": "西红柿炒鸡蛋",
    "time": "20分钟",
    "image": "",
    "material": {
      "鸡蛋": "50g",
      "西红柿": "3个"
    },
    "flavor": {
      "盐": "5g",
      "酱油": "1g"
    },
    "steps": [
      {
        "step": "1",
        "img_url": "",
        "name": "鸡蛋和西红柿",
        "description": "将鸡蛋和西红柿放入锅中，倒入少量油翻炒均匀，控制火候使鸡蛋均匀裹上汤汁",
        "time": "20分钟",
        "temp": "小火"
      },
      {
        "step": "2",
        "img_url": "",
        "name": "西红柿煮熟",
        "description": "将西红柿用盐水煮熟，倒入锅中翻炒均匀，保持汤汁浓稠",
        "time": "10分钟",
        "temp": "大火"
      },
      {
        "step": "3",
        "img_url": "",
        "name": "加调料",
        "description": "加入葱、姜、蒜和小苏打调味，翻炒均匀后盛出，保持汤汁多一点",
        "time": "10分钟",
        "temp": "小火"
      }
    ],
    "difficulty": "中等",
    "description": "制作西红柿炒鸡蛋需要掌握基本的烹饪技巧，并且有一定的调味和烹饪难度。",
    "tips": [
      {
        "tip_id": 1,
        "description": "煮鸡蛋的时候控制火候，使鸡蛋均匀裹上汤汁",
      },
      {
        "tip_id": 2,
        "description": "西红柿煮熟后加入调料调味，保持汤汁浓稠",
      },
      {
        "tip_id": 3,
        "description": "盛出后稍微多加一点盐调味，增加风味",
      }
    ]

}`
const a = JSON.parse(str)
console.log(a);
