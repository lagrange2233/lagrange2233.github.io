/* ============================================================
   演示清单 —— 全站唯一的数据源。
   新增一个演示：把页面放进 demos/<slug>/index.html，
   然后在下面 demos 数组里加一条记录（复制最后一条改内容即可）。

   三类标签（索引页按这三类做筛选，字段名固定）：
     topic   知识点   如 "解析几何"、"函数与导数"
     grade   年级     如 "高一"、"高二"、"高三"
     book    课本     如 "选择性必修二"、"必修一"

   其他字段：
     slug   演示文件夹名（同时作为唯一 id）
     path   从站点根到演示页的相对路径，必须以 / 结尾
     title  卡片标题，可以用 $...$ 写公式
     subtitle 一句话说明「拖动什么、能看到什么」
     level  难度 1~3
     tags   额外关键词（可选，只参与搜索，不显示成标签）
     date   上线日期 YYYY-MM-DD（默认按它倒序排列）
   ============================================================ */
window.DEMOS = {
  site: {
    title: "高中数学 · 动态演示",
    repo: "https://github.com/lagrange2233/lagrange2233.github.io"   // 首页页脚的「源码 / 更新记录」链接
  },
  /* ⚠️ 每条记录必须填 topic / grade / book 三类标签，缺一不可：
     索引页的三行筛选就是按这三个字段做的，漏了这条演示在筛选里会失踪。 */
  demos: [
    {
      slug: "triangle-pile",
      path: "demos/triangle-pile/",
      title: "三角垛：第 $n$ 层有几个球，为什么是 $\\frac{n(n+1)}{2}$",
      subtitle: "最上层 1 个，往下每层多一条边。拖动自由转视角、拉开「分层展开」，各层就分开摆好，一层层数出 $1,3,6,10,\\dots$；点「逐层生长」看它一层一层堆起来，合计 $S_n=\\frac{n(n+1)(n+2)}{6}$ 同步跳数",
      topic: "数列",
      grade: "高二",
      book: "选择性必修二",
      level: 2,
      tags: ["三角垛", "三角形数", "四面体数", "数列的概念", "递推公式", "通项公式", "累加法", "a_n=n(n+1)/2", "杨辉", "详解九章算法", "商功", "分层", "计数"],
      date: "2026-12-02"
    },
    {
      slug: "parabola-fixed-point",
      path: "demos/parabola-fixed-point/",
      title: "抛物线中 $OA\\perp OB$ 时，直线 $AB$ 恒过定点 $(2p,0)$",
      subtitle: "拖动倾斜角 $\\theta$ 让弦 $AB$ 转动：$A$、$B$ 一路在动，而 $\\angle AOB$ 始终是 $90^\\circ$、$AB$ 始终穿过 $x$ 轴上的同一点。再拖 $p$，看定点为什么只由 $p$ 决定",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 3,
      tags: ["抛物线", "定点", "垂直", "参数法", "t1t2=-1", "联立", "弦", "圆锥曲线", "斜率之积"],
      date: "2026-11-25"
    },
    {
      slug: "parabola-focus-sum",
      path: "demos/parabola-focus-sum/",
      title: "抛物线上 $|MF|+|MA|$ 最小值探究",
      subtitle: "焦点到准线距离为 4，于是 $y^{2}=8x$。$A(2,3)$ 在焦点这一侧，折线 $A\\to M\\to M'$ 能拉直成 $|AA'|=4$；换成 $A(2,5)$ 落到抛物线外侧，折线怎么也拉不直，得改让 $A,M,F$ 共线，最小值变成 $|AF|=5$",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 2,
      tags: ["抛物线", "抛物线的定义", "焦点", "准线", "距离之和", "最值", "折线拉直", "三点共线", "三角不等式", "转化", "点在抛物线外", "例4-2"],
      date: "2026-11-23"
    },
    {
      slug: "fold-pyramid",
      path: "demos/fold-pyramid/",
      title: "2025临沂期中T18——折叠问题",
      subtitle: "把 $\\triangle ADE$ 沿折痕 $DE$ 折起，平面图形就变成四棱锥 $A_1\\text{-}BCDE$：拖动折叠角，二面角 $A_1\\text{-}DE\\text{-}C$、$A_1D$ 与平面 $A_1BC$ 的线面角、平面 $CND$ 与平面 $A_1BE$ 的夹角余弦一起实时变化",
      topic: "立体几何",
      grade: "高二",
      book: "选择性必修一",
      level: 3,
      tags: ["折叠", "平面图形的折叠", "二面角", "线面角", "面面角", "四棱锥", "空间向量", "折痕", "直角梯形", "临沂期中", "T18"],
      date: "2026-10-31"
    },
    {
      slug: "chord-of-contact",
      path: "demos/chord-of-contact/",
      title: "动点引切线，切点弦扫出的区域是什么",
      subtitle: "圆 $C_1$ 上的动点 $M$ 向圆 $C_2$ 引切线：切点弦 $AB$ 到圆心的距离恒为 $\\frac43$、长度恒为 $\\frac{4\\sqrt5}{3}$，拖动 $M$ 看它把圆环 $\\frac43\\le\\rho\\le 2$ 一点点涂满",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 3,
      tags: ["直线与圆", "切点弦", "切点弦方程", "切线方程", "轨迹", "区域", "圆环", "面积", "内切圆", "切线", "动点", "参数法"],
      date: "2026-10-31"
    },
    {
      slug: "ellipse-eccentricity",
      path: "demos/ellipse-eccentricity/",
      title: "椭圆的离心率：形状到底由谁决定",
      subtitle: "课本图 3.1-10 的三组操作：锁住 $a$ 改 $c$、锁住 $c$ 改 $a$、$a,c$ 同倍缩放。$c$ 越接近 $a$ 椭圆越扁，同倍缩放却形状不变——右侧「形状指纹」只画比例，一眼看出 $e=\\frac{c}{a}$ 才是决定形状的那个数",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 1,
      tags: ["椭圆", "离心率", "半焦距", "长半轴", "短半轴", "扁平", "相似", "形状不变", "同倍缩放", "e=c/a", "图3.1-10"],
      date: "2026-10-30"
    },
    {
      slug: "circle-extrema",
      path: "demos/circle-extrema/",
      title: "借助式子的几何意义解决与圆有关的最值问题",
      subtitle: "圆 $x^{2}+y^{2}-4x+1=0$ 上一点 $P(x,y)$：$\\dfrac{y}{x}$ 看成斜率、$y-x$ 看成截距、$(x+1)^{2}+(y+1)^{2}$ 看成两点距离的平方，拖动 $P$ 看最值在哪里取到",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 3,
      tags: ["直线与圆", "最值", "斜率", "截距", "两点间距离", "相切", "几何意义", "圆的最值"],
      date: "2026-10-26"
    },
    {
      slug: "ellipse-rope",
      path: "demos/ellipse-rope/",
      title: "椭圆的定义",
      subtitle: "三个页签：① 定长细绳的两端从同一点拉开，轨迹从圆连续变成椭圆；② 例 6 中到定点 $F(4,0)$ 与到定直线 $x=\\frac{25}{4}$ 的距离之比恒为 $\\frac45$；③ 例 3 中两直线 $MA,MB$ 的斜率之积恒为 $-4/9$",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 1,
      tags: ["椭圆", "第一定义", "第二定义", "第三定义", "准线", "离心率", "距离之比", "斜率之积", "焦点", "绳长", "距离之和为定值", "圆锥曲线", "统一定义", "轨迹方程", "例6", "例3"],
      date: "2026-10-26"
    },
    {
      slug: "conic-sections",
      path: "demos/conic-sections/",
      title: "圆锥曲线",
      subtitle: "转动截面与轴的夹角 $\\gamma$，看截口在圆、椭圆、抛物线、双曲线之间连续切换",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 2,
      tags: ["圆锥曲线", "截面", "离心率", "双曲线", "抛物线", "椭圆"],
      date: "2026-10-26"
    },
    {
      slug: "circle-3points",
      path: "demos/circle-3points/",
      title: "圆上到直线距离等于定长的点的个数问题",
      subtitle: "拖动直线 $y=x+b$，看两条平行线与圆的公共点个数如何跳变",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 3,
      tags: ["直线与圆", "点到直线距离", "分类讨论"],
      date: "2026-10-21"
    },
    {
      slug: "midpoint-locus",
      path: "demos/midpoint-locus/",
      title: "圆上动点引垂线，垂足弦中点 $M$ 的轨迹",
      subtitle: "让 $P$ 绕圆跑一圈，看 $PD$ 的中点 $M$ 描出椭圆 $\\dfrac{x^{2}}{4}+y^{2}=1$——为什么是椭圆？",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修二",
      level: 2,
      tags: ["圆锥曲线", "求轨迹方程", "椭圆", "相关点法", "参数法", "伸缩变换"],
      date: "2026-10-27"
    },
    {
      slug: "chord-min",
      path: "demos/chord-min/",
      title: "过圆内一定点的直线被圆截得弦长的最小值",
      subtitle: "拖动倾斜角 $\\alpha$ 转动过 $P_0$ 的弦，看弦长如何被「圆心到弦的距离」$d$ 控制",
      topic: "解析几何",
      grade: "高二",
      book: "选择性必修一",
      level: 2,
      tags: ["直线与圆", "弦长", "垂径定理", "最值"],
      date: "2026-10-25"
    }
  ]
};
