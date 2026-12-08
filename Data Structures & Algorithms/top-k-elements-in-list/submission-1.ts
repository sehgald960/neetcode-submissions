class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        let freq = new Map<number, number>();
        let arr = [];
        for(let x of nums){
            freq.set(x, (freq.get(x) || 0)+1)
        }
        let bucket = Array.from({length: nums.length +1}, () => []);
        for(let [k,p] of freq.entries()){
            bucket[p].push(k)
        }
        for(let i = bucket.length-1; i>=1 ;i-- ){
            for(const num of bucket[i]){
                arr.push(num);
                if(arr.length == k)
                return arr
            } 
        }
    }
}
