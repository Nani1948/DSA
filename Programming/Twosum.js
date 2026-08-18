var twoSum = function(nums, target) {
    let arr=new Array(2);
    //Traverse  the nums array from 0 to nums.length.

    for(let i=0;i<nums.length;i++){
     //Traverse the nums array from i+1 to nums.length
         for(let j=i+1;j<nums.length;j++){
          // Check if nums[i]+nums[j] is equal to target, yes, store the index of i and j in arr.
          
                 if(nums[i]+nums[j]===target){
                    arr[0]=i;
                    arr[1]=j;
                    return arr;
                 }
         }
    }
     return arr;
};
let nums=[2,7,11,15];
let target=9;
console.log(twoSum(nums,target));   
