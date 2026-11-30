class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {    
        let left: number = 0;
        let right: number = nums.length-1;
        while(left<=right){
            const mid = Math.floor((left + right )/2);
            console.log('mid', mid);
            if(nums[mid] === target)return mid;
            if(nums[mid]>target) right = mid-1;
            else left = mid+1;
        }
        return -1
    }
}
