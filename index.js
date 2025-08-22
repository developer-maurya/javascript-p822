const getPromise = () => {
  return new Promise((resolve, reject) => {
    console.log("i am Promise");
   
    resolve("success")
  })
}
let myPromise = getPromise();

myPromise.then((res) => {
  console.log("promise fulfilled:", res)
}).catch((err) => {
  console.log("promise rejected:", err)
})

function getData(dataId,getNextData){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      reject("error");
      if(getNextData){
        getNextData();
      }

    },5000)
  })
}