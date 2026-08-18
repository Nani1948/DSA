var numIdenticalPairs = function(nums) { 
    let freq=new Array(101).fill(0);
    let count=0;
    for(let i=0;i<nums.length;i++){
             count= count+freq[nums[i]];
             freq[nums[i]]++;

           

    }
    return count;
    
};
let nums=[1,2,3,1,1,3];
console.log(numIdenticalPairs(nums));   
