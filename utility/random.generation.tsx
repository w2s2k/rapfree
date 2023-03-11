// Utility helper for random pick
const randomPick = (data:Array<{}>) => {
  const length =data.length
  const randomNUmber = Math.random();
  const index = Math.floor(randomNUmber * length);
  /* console.log("randomPick",{length,randomNUmber,index}) */
  return data[index];
};


const iterateArray = (array:any,iteration:any,limit:any)=>{

const iterations = Math.ceil(limit / iteration);
const result = [];
console.log({iterations,limit,iteration})
for (let i = 0; i < iterations; i++) {
  const item = array[Math.floor(Math.random() * array.length)];
  const start = i * 7;
  result.push({ ...item, start });
}
return result
}
export {
  iterateArray
}
export default randomPick