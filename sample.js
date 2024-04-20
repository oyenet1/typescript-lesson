// const myRet = (stake, odd, times) => {
//   let capital = 0;
//   let gain = 0;
//   for (let i = 0; i < times; i++) {
//     capital += stake;
//     if (i % 2 == 1) {
//       gain += stake * odd;
//     }
//   }
var myRet = function (stake, odd, times) {
    var capital = stake * times;
    var gain = stake * Math.floor(times / 2) * odd;
    return { capital: capital, return: gain, profit: gain - capital };
};
console.log(myRet(10000, 3, 30));
