const fs = require('fs');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const path = require('path');
const babel = require('@babel/core');

const getModuleInfo = (file) => {
  const body = fs.readFileSync(file, 'utf-8');  // 转化为字符串
  const ast = parser.parse(body, {
    sourceType: 'module'         // 告诉Babel我们要解析的是ESModule模块
  });  // 转化为ast语法树
  // console.log(ast.program.body);

  const deps = {};  // 依赖收集
  traverse(ast, {
    ImportDeclaration({ node }) {
      const dirname = path.dirname(file);
      const abspath = './' + path.join(dirname, node.source.value);
      deps[node.source.value] = abspath;
    }
  });

  // 代码转换
  const { code } = babel.transformFromAst(ast, null, {
    presets: ["@babel/preset-env"]
  })
  console.log(code);

}

getModuleInfo('./src/index.js');