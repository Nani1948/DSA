var search = function(nums, target) {
    let start=0;
    let end=nums.length-1;
    //Find the middle index:
    while(start<=end){
        let mid=Math.floor((start+end)/2);
        //if nums[mid] == target, return mid.
        if(nums[mid]===target){
            return mid;
        }
        //if nums[mid] < target, start=mid+1;
        if(nums[mid]<target){
            start=mid+1;

        }
        //Otherwise end = mid-1;return -1;

        else{
            end=mid-1;
        }
    }
    return-1;
};
let nums=[-1,0,3,5,9,12];
let target=9;
console.log(search(nums,target))