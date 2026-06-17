s = ['flower','flowing','flow']
s1 = []
s1.append('f')
p = len(min(s))
for i in range(p):      #       
    for j in range(1,len(s)):
        if s[j][i] == s1[i]:
            if s[j][i] not in s1 :
                s1.append(s[j][i])
        else : 
            break

print(s1)



s = ['Dog','t','Data','Didi','D']
s1 = []
s2 = min(s)
s1.append(s[0][0])
p = len(min(s))
for i in range(p):      #       
    for j in range(len(s)):
        if s[j][i] == s2[i]:
            if s[j][i] not in s1 :
                s1.append(s[j][i])
        else : 
            break

print(s1)

class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        if len(strs) == 0:
            return ""
        prefix = strs[0]
        for i in range(1, len(strs)):
            while strs[i].find(prefix) != 0:
                prefix = prefix[0 : len(prefix) - 1]
                if prefix == "":
                    return ""
        return prefix

