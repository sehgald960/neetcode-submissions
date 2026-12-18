class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        if(heights.length === 0 )return 0;
        let output=0;
        let left = 0;
        let right = heights.length-1;
        while(left<right){
        const width = right-left;
        const currentHeight = Math.min(heights[left], heights[right]);
        output = Math.max(output, width * currentHeight);
        if(heights[left]< heights[right])left++;
        else right--;
        }
        return output;
    }
}

[1,7,4,5,6]
