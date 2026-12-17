+++
title = "[PhoneClaw] BatteryLESS"
date = 2026-11-26T21:56:02+08:00
author = "Gopal"
tags = ["ai", "claw"]
cover = ""
summary = "把 Zenfone 的電池拆了🪚"
weight = 2
draft = false
+++

{{< series "phoneclaw" >}}

---

是說我上一篇對於手機要拆電池的原因有點輕描淡寫了。主要是我預計這部手機將長時間運行，鋰電池還裝著且持續充電的情況下，有可能使鋰電池膨脹甚至爆炸，不可不慎@@

> ⚠️ **Warning:** 拆卸鋰電池的過程中，務必小心不要短接兩個電路端點，也決不能嘗試對電池拋、摔、捶、刺、壓等危險動作，它會冒煙，也可能起火爆炸

1.  確保手機關機後，拿吹風機對手機背蓋周圍用熱風吹

2.  之後小心地把手機背蓋撬開，我是使用不要的信用卡~

3.  然後就可以把鋰電池取下來。根據手機不同，應該會有數顆小螺絲需要被轉下

4.  接著應該就可以把像下面圖的鋰電池與電路保護板一併取下

![phone-claw](/images/phoneclaw-batteryless-0.png "70%")

5.  `非常重要:` 用剪刀把保護板跟電池分開時，千萬記得不要兩個端點一起剪開，一個不小心會讓電池短路!!

> 💡 **Note:** 便利商店都可以回收鋰電池，只是記得要用膠帶把電池的兩個端點貼起來 

![phone-claw](/images/phoneclaw-batteryless-1.png "35%")
![phone-claw](/images/phoneclaw-batteryless-2.png "35%")

6.  確認好保護板的正、負極後，就可以分別銲上紅、藍線。然後再把外面一起套上熱縮套縮緊 

7.  最後就可以把所有電路串起來!
```text {open=true}
+----------+      +--------------+                      +---------+
|      (+) |------| IN+     OUT+ |------+-------+-------| (+)     |
|   ASUS   |      |              |      |       |       | Zenfone |
|  Adapter |      |    LM2596    |     C1      C2       | (Load)  |
|          |      |              |      |       |       |         |
|      (-) |------| IN-     OUT- |------+-------+-------| (-)     |
+----------+      +--------------+                      +---------+

ASUS Adapter: 電源供應器 (12V)
LM2596:       降壓模組
C1:           電解電容 (有極性，長腳接正極、短腳接負極)
C2:           陶瓷電容 (無極性)
Zenfone:      負載 (紅線接正極、藍線接負極)

```

![phone-claw](/images/phoneclaw-batteryless-3.png "35%")
![phone-claw](/images/phoneclaw-batteryless-4.png "35%")

---

{{< post_footer >}}
