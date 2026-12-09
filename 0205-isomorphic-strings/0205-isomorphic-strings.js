/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function (s, t) {
    let map = new Map()
    let set = new Set()

    for (let i = 0; i < s.length; i++) {

        if (!map.has(s[i]) && !set.has(t[i])) {
            map.set(s[i], t[i])
            set.add(t[i])
        } else if (
            (map.has(s[i]) && map.get(s[i]) !== t[i]) ||
            (!map.has(s[i]) && set.has(t[i]))
        ) {
            return false
        }

    }

    return true
};





