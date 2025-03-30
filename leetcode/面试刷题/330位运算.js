// 5 => 101  => 010 = 2   反码转换

function solution(n) {
  console.log(1);

  let arr = []
  while (n) {
    arr.push(n % 2)
    n /= 2
  }

  console.log(arr);


  return 0; // Placeholder returnW
}

function main() {
  solution(5)
  // console.log(solution(5) === 2 ? 1 : 0);
  // console.log(solution(10) === 5 ? 1 : 0);
  // console.log(solution(0) === 1 ? 1 : 0);
}

main();

