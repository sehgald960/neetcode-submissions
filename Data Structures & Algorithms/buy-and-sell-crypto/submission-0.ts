class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        if(prices.length === 0)return 0;
        let minPrice: number = prices[0];
        let maxProfit: number = 0;
        for(const price of prices){
            if(price< minPrice)minPrice = price;
            else{
                const profit  = price-minPrice;
                if(profit> maxProfit)
                maxProfit = profit;
            }
        }
        return maxProfit
    }
}
