function RemoveElement(arr){

  let element = 5;
  let index=0;
  let n = arr.length;
  for(let i =0; i<n;i++){
    if(arr[i] !== element ){
      index++;
    }

  }
  return index;
}


const arr = [10,5,5,5,5,30,5,4,5];//10,15,30,30,35,35,40,50,50
console.log(RemoveElement(arr));