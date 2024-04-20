// const myRet = (stake, odd, times) => {
//   let capital = 0;
//   let gain = 0;
//   for (let i = 0; i < times; i++) {
//     capital += stake;
//     if (i % 2 == 1) {
//       gain += stake * odd;
//     }
//   }

//   return { capital: capital, return: gain, profit: gain - capital };
// };

interface result {
  capital: number,
  return: number,
  profit: number,
}



const myRet = (stake: number, odd: number, times: number): result => {
  let capital: number = stake * times;
  let gain: number = stake * Math.floor(times / 2) * odd;

  return { capital, return: gain, profit: gain - capital };
};

console.log(myRet(5000, 3, 100));
