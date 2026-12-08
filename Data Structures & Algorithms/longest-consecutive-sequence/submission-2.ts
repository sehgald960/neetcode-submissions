class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if(nums.length ===0)return 0;
        let vault=new Set<number>(nums);
        let longest = 0;
        for(const num of vault){
            if(!vault.has(num-1)){
                let current = num;
                let streak = 1;
                while(vault.has(current + 1)){
                    streak++;
                    current++;
                }
                longest = Math.max(longest, streak);
            }
        }
        console.log(longest);
        return longest;
    }
}
