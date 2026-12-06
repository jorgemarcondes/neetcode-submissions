class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const regex = /^[a-zA-Z0-9]$/;
        let normalized = '';
        let str1 = '';
        let str2 = '';

        for (let i = 0; i < s.length; i++) {
            if (regex.test(s[i])) {
                normalized += s[i].toLowerCase();
            }
        }

        for (let i = 0, j = normalized.length - 1; i < normalized.length; i++, j--) {
            str1 += normalized[i];
            str2 += normalized[j];
        }

        return str1 === str2;
    }
}
