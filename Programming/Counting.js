var countKDifference = function(nums, k) {
    let freq=new Array(101).fill(0)
    let count=0;
    for(let i=0;i<nums.length;i++){
        let num=nums[i];
        if(num-k>=1){
            count=count+freq[num-k];
        }
        if(num+k<=100){
            count=count+freq[num+k];
        }
        freq[num]++;
    }
    return count;
    
};
let nums=[1,2,2,1];
let k=1;
console.log(countKDifference(nums,k));