import random

while True:
    ns = [3,4,4,5,5,5,6,6,6,6,7,7,7,7,8,8,8,9,9,10]
    ms = [3,4,4,5,5,5,6,6]
    n = random.choice(ns) #個數
    
    total = 0
    for i in range(n):
        m = random.choice(ms) #長度
        s = ''
        for j in range(m):
            s += random.choice('0123456789')
        s = int(s)
        total += s
        print(format(s, ','))

    input("\n顯示答案？")
    print(format(total, ','))
    print()
    print('---------------')
    
