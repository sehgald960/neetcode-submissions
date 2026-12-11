class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        if(strs.length === 0)return '';
        let encodedStr: string = '';
        for(const str of strs){
            encodedStr+= (str.length+'#'+str)            
        }
        // console.log('Encoded', encodedStr);
        return encodedStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        if(!str)return [];
        let i = 0;
        let decoded = [];
        while(i< str.length){
            const hasIndex = str.indexOf('#', i);
            const len  = Number(str.slice(i, hasIndex));
            const start = hasIndex+1;
            const end = start+ len;
            decoded.push(str.slice(start, end));
            i= end;
        }
        return decoded;
    }
}
