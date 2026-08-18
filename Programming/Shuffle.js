var shuffle = function(nums, n) {
   let i=0;
   let j=n;
   let result=[];
   for(let k=0;k<n;k++){
    result.push(nums[i]);
    result.push(nums[j]);
    i++;
    j++;
   }
   return result;
    
};
let nums=[2,5,1,3,4,7];
let n=3;
console.log(shuffle(nums,n));