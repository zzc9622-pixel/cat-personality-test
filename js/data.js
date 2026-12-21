/* ==========================================================================
   MewLog — Cat Personality Test Data & 4D Scoring Engine
   20 Questions across 4 Chapters · 12 Distinct Cat Archetypes
   ========================================================================== */

window.MEWLOG_DATA = (function () {
  const AXES = [
    { key: 'affection',  label: '亲密黏人', short: '黏人', lowLabel: '独立边界', highLabel: '热烈贴贴' },
    { key: 'curiosity',  label: '脑洞猎奇', short: '猎奇', lowLabel: '安稳规律', highLabel: '探索冒险' },
    { key: 'expressive', label: '表达张力', short: '戏精', lowLabel: '内敛克制', highLabel: '直球外放' },
    { key: 'chill',      label: '随性松弛', short: '松弛', lowLabel: '敏锐自律', highLabel: '佛系钝感' }
  ];

  const CATEGORIES = ['全部', '黏人派', '独行派', '戏精派', '佛系派'];

  const CHAPTERS = [
    { index: 0, code: 'CH.01', title: '晨间唤醒', en: 'MORNING WAKE' },
    { index: 1, code: 'CH.02', title: '社交试探', en: 'SOCIAL SIGNAL' },
    { index: 2, code: 'CH.03', title: '独处时光', en: 'SOLO RITUALS' },
    { index: 3, code: 'CH.04', title: '情绪本能', en: 'INNER INSTINCT' }
  ];

  const QUESTIONS = [
    /* ---------------- Chapter 1: 晨间唤醒 (01 - 05) ---------------- */
    {
      id: 1,
      chapter: 0,
      doodle: 'sunbeam',
      title: '周末没有闹钟，你醒来后的第一个动作是？',
      aside: '阳光刚好斜照在床尾，一切都还不着急。',
      options: [
        { label: '立刻翻身找手机或贴贴伴侣', sub: '先确认世界和喜欢的人有没有动静', delta: { affection: 2, expressive: 1 } },
        { label: '在被窝里摊成一张松软煎饼', sub: '发呆十分钟，什么也不想最舒服', delta: { chill: 2, curiosity: -1 } },
        { label: '脑子里突然冒出今天要干的新点子', sub: '刷地坐起来，想试试新菜或新去处', delta: { curiosity: 2, expressive: 1 } },
        { label: '安静看一眼时间，按习惯泡杯热饮', sub: '喜欢清晨没有人打扰的秩序感', delta: { affection: -2, chill: -1 } }
      ]
    },
    {
      id: 2,
      chapter: 0,
      doodle: 'teacup',
      title: '走进一家从没去过的咖啡店，你会怎么点单？',
      aside: '菜单上既有经典款，也有奇怪名字的特调。',
      options: [
        { label: '问店员推荐，顺便聊两句', sub: '有人情味的互动比饮品本身更有趣', delta: { affection: 2, expressive: 2 } },
        { label: '专门挑名字最离谱的季节限定', sub: '好不好喝另说，没尝过就亏了', delta: { curiosity: 2, chill: 1 } },
        { label: '毫不犹豫点自己最稳妥的常喝款', sub: '踩雷会影响半天心情，稳住最重要', delta: { curiosity: -2, chill: -1 } },
        { label: '随缘指一个，端着找最角落的窗边位', sub: '挑个能晒太阳、又不引人注目的地方', delta: { affection: -1, chill: 2 } }
      ]
    },
    {
      id: 3,
      chapter: 0,
      doodle: 'box',
      title: '原定周末出门的计划突然下雨取消了，你会？',
      aside: '雨点敲在窗玻璃上，一整天突然空了出来。',
      options: [
        { label: '窃喜！立刻换回睡衣钻进舒适窝', sub: '终于有正当理由心安理得躺平了', delta: { chill: 2, affection: -1 } },
        { label: '在群里哀嚎一声，再火速约室内局', sub: '情绪得先发泄出来，热闹不能停', delta: { expressive: 2, affection: 2 } },
        { label: '顺手折腾一个想做很久的小手工/新企划', sub: '换个剧本也挺好玩，正好开盲盒', delta: { curiosity: 2, chill: 1 } },
        { label: '有点烦乱，重新把待办清单排一遍', sub: '节奏被打乱总觉得哪里少了点掌控感', delta: { chill: -2, expressive: -1 } }
      ]
    },
    {
      id: 4,
      chapter: 0,
      doodle: 'plant',
      title: '你最喜欢的房间角落，长什么样？',
      aside: '如果只能选一个地方待一整天。',
      options: [
        { label: '软乎乎的大沙发，旁边最好有人陪着', sub: '各自干各自的事，但伸手就能碰到', delta: { affection: 2, chill: 1 } },
        { label: '高处或靠墙的视野位，能看清全屋动静', sub: '安全感来自一切尽在掌握之中', delta: { affection: -2, chill: -2 } },
        { label: '堆满新奇小物件、书和灵感草稿的桌面', sub: '乱中有序，随时能翻出好玩的东西', delta: { curiosity: 2, expressive: 1 } },
        { label: '极简清爽、没有多余杂音的纯白窗台', sub: '安静透亮，光是发呆就能回血', delta: { expressive: -2, curiosity: -1 } }
      ]
    },
    {
      id: 5,
      chapter: 0,
      doodle: 'bell',
      title: '快递箱刚拆开，你对那个空纸箱的态度是？',
      aside: '一个方方正正、散发纸板香味的箱子。',
      options: [
        { label: '先留两天再说，说不定能派上用场', sub: '莫名觉得留着挺踏实，懒得立刻扔', delta: { chill: 2, curiosity: -1 } },
        { label: '第一时间叠平收好，绝不堆在客厅', sub: '眼不见心不烦，空间整洁比什么都重要', delta: { chill: -2, expressive: -1 } },
        { label: '研究一下能不能改造成收纳或好玩摆件', sub: '大脑自动启动奇怪的二次创作开关', delta: { curiosity: 2, expressive: 1 } },
        { label: '拍张战利品照发给朋友炫耀开箱快乐', sub: '好东西没人一起看，快乐直接少一半', delta: { affection: 2, expressive: 2 } }
      ]
    },

    /* ---------------- Chapter 2: 社交试探 (06 - 10) ---------------- */
    {
      id: 6,
      chapter: 1,
      doodle: 'paw',
      title: '走进一场大部分人都不熟的聚会，你会？',
      aside: '客厅里大家正端着饮料三三两两聊天。',
      options: [
        { label: '先锁定全场最有趣的人，主动搭话破冰', sub: '新朋友就像新副本，聊两句就熟了', delta: { expressive: 2, curiosity: 2 } },
        { label: '悄悄贴紧唯一认识的朋友，当挂件', sub: '有熟人在旁边我才敢慢慢舒展开来', delta: { affection: 2, expressive: -1 } },
        { label: '先找小食桌或阳台站着，观察五分钟', sub: '慢热雷达先扫描一遍，确认磁场再开口', delta: { affection: -2, expressive: -2 } },
        { label: '吃好喝好，谁来聊就笑眯眯接几句', sub: '不主动也不抗拒，主打一个随和自在', delta: { chill: 2, affection: 1 } }
      ]
    },
    {
      id: 7,
      chapter: 1,
      doodle: 'fish',
      title: '朋友突然发消息说“我想你了”，你的真实反应？',
      aside: '屏幕弹出一条直球撒娇消息。',
      options: [
        { label: '瞬间融化，回一大串表情包和语音', sub: '被需要被想念的感觉太好了吧！', delta: { affection: 2, expressive: 2 } },
        { label: '心里偷笑，嘴上淡定回一句“那周末约饭”', sub: '其实很开心，只是不太擅长肉麻表达', delta: { affection: 1, expressive: -2 } },
        { label: '第一反应：是不是要找我帮忙或有大事？', sub: '警觉雷达滴滴作响，先礼貌试探一下', delta: { chill: -2, affection: -1 } },
        { label: '发个搞笑梗图回过去，顺手开启整活模式', sub: '用幽默接住真诚，气氛立刻轻松起来', delta: { expressive: 2, chill: 1 } }
      ]
    },
    {
      id: 8,
      chapter: 1,
      doodle: 'yarn',
      title: '在热闹的微信群里，你通常扮演什么角色？',
      aside: '群消息已经不知不觉刷到 99+。',
      options: [
        { label: '气氛组主力，段子、吐槽、表情包齐飞', sub: '有我在的场子基本不会冷掉', delta: { expressive: 2, curiosity: 1 } },
        { label: '潜水观察员，只对真正在乎的话题出手', sub: '平时静音，关键时刻一句精准点破', delta: { expressive: -2, affection: -2 } },
        { label: '温柔捧场王，谁发日常都会点赞夸夸', sub: '见不得朋友的消息掉在地上没人接', delta: { affection: 2, chill: 1 } },
        { label: '干饭/摸鱼打卡员，随缘冒泡从不焦虑', sub: '爬不爬楼看心情，错过也没关系', delta: { chill: 2, expressive: -1 } }
      ]
    },
    {
      id: 9,
      chapter: 1,
      doodle: 'bell',
      title: '有人毫无预兆地突然打来一通语音电话，你会？',
      aside: '手机在桌上嗡嗡震动，没有提前发文字。',
      options: [
        { label: '马上接起，顺便还能边聊边干活', sub: '直接说话比打字痛快多了', delta: { expressive: 2, affection: 2 } },
        { label: '盯着屏幕等它响完，再发微信问“咋啦”', sub: '突然的语音入侵会让领地警报拉响', delta: { affection: -2, chill: -1 } },
        { label: '接起来，但心里默默盘算能聊几分钟', sub: '礼貌在线，不过更喜欢有预期的沟通', delta: { expressive: -1, chill: -1 } },
        { label: '看心情接，接了就慢悠悠听对方唠嗑', sub: '反正也没急事，听听八卦也不错', delta: { chill: 2, curiosity: 1 } }
      ]
    },
    {
      id: 10,
      chapter: 1,
      doodle: 'sunbeam',
      title: '别人当面狠狠夸你好看或厉害时，你会？',
      aside: '对方眼神真诚，完全不是客套。',
      options: [
        { label: '眼睛一亮，大方收下还顺手夸回去', sub: '被夸就该开心呀，双向吹捧多快乐', delta: { expressive: 2, affection: 1 } },
        { label: '表面云淡风轻，内心小尾巴已经摇成螺旋桨', sub: '克制住嘴角，回家能回味整整三天', delta: { expressive: -2, affection: 1 } },
        { label: '笑着打哈哈：“哪有哪有，运气好而已”', sub: '太正式的夸奖反而有点不好意思', delta: { chill: 2, expressive: -1 } },
        { label: '暗自评估：他说的是事实，还是另有期待？', sub: '习惯先保持清醒，不被甜言蜜语冲昏头', delta: { chill: -2, affection: -2 } }
      ]
    },

    /* ---------------- Chapter 3: 独处时光 (11 - 15) ---------------- */
    {
      id: 11,
      chapter: 2,
      doodle: 'moon',
      title: '深夜十一点半，你的精神状态通常是？',
      aside: '窗外安静下来，白天的工作终于彻底结束。',
      options: [
        { label: '突然灵感爆棚！开始搜奇奇怪怪的知识', sub: '白天是人类，晚上才是真正的夜行探索家', delta: { curiosity: 2, chill: -1 } },
        { label: '早就洗漱完瘫在床上，准备进入梦乡', sub: '充足睡眠是维持好脾气的头等大事', delta: { chill: 2, curiosity: -2 } },
        { label: '忍不住翻聊天记录，或找夜猫子朋友闲聊', sub: '夜深人静时，特别想和熟人说点悄悄话', delta: { affection: 2, expressive: 1 } },
        { label: '享受完全属于自己的静音结界', sub: '听歌、看剧或放空，谁也别来找我', delta: { affection: -2, expressive: -1 } }
      ]
    },
    {
      id: 12,
      chapter: 2,
      doodle: 'yarn',
      title: '刷到一个没见过的冷门爱好（比如微缩模型/观鸟），你会？',
      aside: '视频只有三分钟，却突然勾住了你的注意力。',
      options: [
        { label: '当晚就把入门攻略和装备全看一遍', sub: '三分钟热度也是热度，先冲进去看看再说', delta: { curiosity: 2, expressive: 1 } },
        { label: '点个收藏，下次有空再说（大概率忘了）', sub: '欣赏别人的快乐就够了，自己动太累', delta: { chill: 2, curiosity: -1 } },
        { label: '悄悄研究透原理，真的确定喜欢才下手', sub: '要么不做，要做就奔着专业水准去', delta: { curiosity: 1, chill: -2 } },
        { label: '立刻转发给好朋友：“你看这个好不好玩！”', sub: '发现宝藏的第一本能就是叼给同伴看', delta: { affection: 2, curiosity: 1 } }
      ]
    },
    {
      id: 13,
      chapter: 2,
      doodle: 'box',
      title: '如果有人未经同意动了你桌上的私人物品，你会？',
      aside: '虽然对方没有恶意，只是顺手拿去看看。',
      options: [
        { label: '直接炸毛提醒：“下次先跟我说一声”', sub: '边界感必须明明白白画出来，绝不含糊', delta: { chill: -2, expressive: 2 } },
        { label: '嘴上不说，但默默把东西拿回来摆回原位', sub: '心里已经记了一笔，好感度悄悄扣分', delta: { affection: -2, chill: -2 } },
        { label: '看是谁，如果是特别亲近的人完全没关系', sub: '自己人和外人的双标分得清清楚楚', delta: { affection: 2, chill: 1 } },
        { label: '只要没弄坏，随便看呗，多大点事', sub: '心比较大，懒得为小事消耗情绪', delta: { chill: 2, expressive: -1 } }
      ]
    },
    {
      id: 14,
      chapter: 2,
      doodle: 'teacup',
      title: '去旅行时，你更偏爱哪一种节奏？',
      aside: '好不容易攒出四天假期，机票刚订好。',
      options: [
        { label: '每天睡到自然醒，走到哪吃到哪', sub: '打卡太累了，换个城市躺平才是度假', delta: { chill: 2, curiosity: -1 } },
        { label: '钻进本地菜市场、小巷子和冷门博物馆', sub: '旅游就是要体验完全不同的生活切面', delta: { curiosity: 2, affection: -1 } },
        { label: '提前做好精细攻略，交通餐厅全安排妥当', sub: '确定性让我安心，绝不在路边盲选踩坑', delta: { chill: -2, curiosity: -1 } },
        { label: '去哪不重要，关键是和合拍的搭子一路拍照闹腾', sub: '风景是背景板，同行的人才决定记忆温度', delta: { affection: 2, expressive: 2 } }
      ]
    },
    {
      id: 15,
      chapter: 2,
      doodle: 'plant',
      title: '连轴转忙完一周，你最快的“回血方式”是？',
      aside: '电量只剩最后 10%，急需充电。',
      options: [
        { label: '彻底关掉消息，一个人安静待满一整天', sub: '社交电量耗尽，必须进独立隔离舱修复', delta: { affection: -2, expressive: -2 } },
        { label: '约最熟的朋友吃顿热乎大餐，疯狂吐槽', sub: '把委屈和笑话倒出来，血条立刻拉满', delta: { affection: 2, expressive: 2 } },
        { label: '买点好吃的窝着看剧，睡到天昏地暗', sub: '碳水和睡眠能解决世上九成烦恼', delta: { chill: 2, curiosity: -1 } },
        { label: '去一个没去过的新地方走走，换换脑子', sub: '新鲜感对我来说就是最好的多巴胺', delta: { curiosity: 2, chill: 1 } }
      ]
    },

    /* ---------------- Chapter 4: 情绪本能 (16 - 20) ---------------- */
    {
      id: 16,
      chapter: 3,
      doodle: 'moon',
      title: '心里其实有点委屈或生气时，你通常会怎么表现？',
      aside: '表面风平浪静，还是已经竖起耳朵？',
      options: [
        { label: '脸上根本藏不住，哼唧两声直接讲清楚', sub: '有气当场出，憋着过夜太难受了', delta: { expressive: 2, chill: -1 } },
        { label: '瞬间变安静，冷处理一阵自己慢慢消化', sub: '不想失态，等冷静下来再决定怎么面对', delta: { expressive: -2, affection: -2 } },
        { label: '会故意绕到对方视线里晃悠，等对方来哄', sub: '其实很好哄，就差一句温柔的台阶', delta: { affection: 2, expressive: 1 } },
        { label: '吃顿好的睡一觉，明天醒来差不多就忘了', sub: '情绪来得慢去得快，懒得记仇', delta: { chill: 2, expressive: -1 } }
      ]
    },
    {
      id: 17,
      chapter: 3,
      doodle: 'paw',
      title: '最亲近的朋友低落流泪时，你会怎么安慰 TA？',
      aside: '房间安静，TA 刚刚说完一件难过的事。',
      options: [
        { label: '二话不说给个大拥抱，跟着一起共情吐槽', sub: '先站在你这边把坏人骂一顿再说！', delta: { affection: 2, expressive: 2 } },
        { label: '默默递纸巾、倒热水，安静陪坐在旁边', sub: '不需要说太多大道理，我在就是支持', delta: { affection: 2, expressive: -2 } },
        { label: '帮 TA 拆解问题，一起想下一步怎么办', sub: '解决掉痛点，才能真正帮你松一口气', delta: { chill: -2, curiosity: 1 } },
        { label: '拉 TA 出去吃甜品散步，用轻松转移注意力', sub: '先让身体暖起来，天塌下来也能扛', delta: { chill: 2, curiosity: 1 } }
      ]
    },
    {
      id: 18,
      chapter: 3,
      doodle: 'fish',
      title: '面对一个没把握、但挺诱人的新机会，你会？',
      aside: '往前跳一步可能拿到大鱼干，也可能踩空。',
      options: [
        { label: '先跳了再说！落地姿势可以在半空调整', sub: '试错成本没那么可怕，错过才遗憾', delta: { curiosity: 2, chill: 1 } },
        { label: '反复测量距离和风险，有七成把握才出手', sub: '稳准狠才是高手，不打无准备之仗', delta: { chill: -2, curiosity: 1 } },
        { label: '找信任的人商量一圈，听听大家的想法', sub: '有人托底和鼓励，我的胆子会大很多', delta: { affection: 2, expressive: 1 } },
        { label: '掂量一下要费多少劲，太折腾就算了', sub: '现有的小日子已经够舒服，何必内卷', delta: { curiosity: -2, chill: 2 } }
      ]
    },
    {
      id: 19,
      chapter: 3,
      doodle: 'bell',
      title: '你最受不了别人对你做哪件事？',
      aside: '哪一个按钮一按下去，你立刻竖毛？',
      options: [
        { label: '冷暴力、已读不回，把我的热情晾在半空', sub: '我可以独立，但绝不能接受被敷衍忽视', delta: { affection: 2, expressive: 1 } },
        { label: '过度干涉、替我做决定、疯狂说教', sub: '我的地盘我做主，别想轻易驯服我', delta: { affection: -2, chill: -1 } },
        { label: '一成不变、毫无惊喜的枯燥重复', sub: '生活要是失去新鲜感，整个人都会蔫掉', delta: { curiosity: 2, expressive: 1 } },
        { label: '无休止的催促和制造焦虑', sub: '天大的事也不能打扰我按自己的节奏呼吸', delta: { chill: 2, expressive: -1 } }
      ]
    },
    {
      id: 20,
      chapter: 3,
      doodle: 'sunbeam',
      title: '最后一题：理想中完美的一天，核心关键词是？',
      aside: '合上手账前，写下你最想要的生活底色。',
      options: [
        { label: '温柔陪伴 · 有人惦记、彼此治愈', sub: '心安之处，是有熟悉体温的地方', delta: { affection: 2, chill: 1 } },
        { label: '自由尽兴 · 永远对世界保持好奇', sub: '每天都能解锁一点没见过的新鲜事', delta: { curiosity: 2, expressive: 2 } },
        { label: '松弛富足 · 不慌不忙、晒太阳吃好饭', sub: '没有焦虑，时间像黄油一样慢慢化开', delta: { chill: 2, curiosity: -1 } },
        { label: '清醒独立 · 掌控节奏、发光但不喧哗', sub: '温柔有锋芒，按自己的标准漂亮活着', delta: { affection: -2, chill: -2 } }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     12 Cat Archetypes — Plate Colors Carefully Rotated (3-col grid safe!)
     Row 1: 01 dusk  | 02 straw | 03 dark
     Row 2: 04 sage  | 05 clay  | 06 plum
     Row 3: 07 olive | 08 dark  | 09 sage
     Row 4: 10 clay  | 11 dusk  | 12 straw
     Exact 1-in-6 dark plates (#38332C with butter line): No. 03 & No. 08.
     ------------------------------------------------------------------------ */
  const CATS = [
    {
      id: 'ragdoll',
      serial: 'No. 01',
      name: '布偶猫',
      enName: 'Ragdoll',
      title: '温柔贴贴精',
      category: '黏人派',
      plateColor: 'dusk',
      rarity: '9.2%',
      profile: { affection: 88, curiosity: 38, expressive: 52, chill: 82 },
      tagline: '软绵绵的治愈系选手，只要给足安全感，就会毫无保留翻肚皮。',
      sketchDoodle: 'blanket',
      sketchCaption: '贴贴充能中',
      topTraitLabel: '治愈柔韧度',
      topTraitSub: '温柔但不失底线',
      badgeTitle: '人间棉花糖',
      badgeSub: '熟人限定超黏人',
      breakdown: [
        { stage: '社交模式', tag: '温和慢热', text: '面对陌生环境礼貌克制，从不抢风头；但只要确认对方真诚友善，就会悄悄挪到旁边开启全天候陪伴模式。' },
        { stage: '能量充电', tag: '柔软窝点', text: '最怕高压和冷场，疲惫时需要毛毯般的温柔环境——和信任的人窝在一起聊天或静静发呆就能满血复活。' },
        { stage: '心动软肋', tag: '细节偏爱', text: '记住你的小习惯、顺手带的小甜品、及时的一句“我到了”，都能让你瞬间开启咕噜咕噜模式。' },
        { stage: '避雷禁区', tag: '忽冷忽热', text: '你承受不了反复试探和冷暴力，一旦发现真心被敷衍，你会安安静静收起柔软，转身离开不再回头。' }
      ],
      bestMatchId: 'maine',
      bestMatchReason: '一个温柔依赖，一个沉稳兜底，相处像午后晒暖的棉被。',
      rivalMatchId: 'calico',
      rivalMatchReason: '三花猫的忽近忽远会让你有点猜不透，却又莫名被它的飒气吸引。',
      noteToSelf: '你的柔软不是软弱，是很难得的天赋。记得把最多的耐心，也分一点给自己。'
    },
    {
      id: 'orange',
      serial: 'No. 02',
      name: '橘猫',
      enName: 'Orange Tabby',
      title: '松弛干饭家',
      category: '佛系派',
      plateColor: 'straw',
      rarity: '10.6%',
      profile: { affection: 68, curiosity: 44, expressive: 56, chill: 84 },
      tagline: '天大的事也先吃饱再说，自带天然松弛感，是朋友圈的快乐镇定剂。',
      sketchDoodle: 'sunbeam',
      sketchCaption: '晒太阳冠军',
      topTraitLabel: '情绪钝感力',
      topTraitSub: '内耗绝缘体质',
      badgeTitle: '顺毛开心果',
      badgeSub: '有饭有太阳就满足',
      breakdown: [
        { stage: '社交模式', tag: '自来熟暖阳', text: '没什么架子，和谁都能聊上几句。大家在你身边会自动卸下防备，因为你从不评判别人，只关心今晚吃什么。' },
        { stage: '能量充电', tag: '碳水与午睡', text: '遇到烦心事不会死磕内耗，一顿热乎好饭加上一场高质量睡眠，醒来又是生龙活虎的一条好猫。' },
        { stage: '心动软肋', tag: '投喂与真诚', text: '带好吃的找你、愿意陪你慢悠悠压马路的人，轻轻松松就能赢走你的全部偏心。' },
        { stage: '避雷禁区', tag: '无效内卷', text: '最讨厌有人在耳边制造焦虑或疯狂催命，逼急了你会直接往地上一躺，用沉默发起非暴力不合作。' }
      ],
      bestMatchId: 'british',
      bestMatchReason: '两只松弛大师凑一块，连沉默都透着“今天真舒服”的惬意。',
      rivalMatchId: 'dragonli',
      rivalMatchReason: '狸花猫一板一眼催进度，你只想问一句“咱先点个下午茶行不”。',
      noteToSelf: '慢慢来真的没关系，能把普通日子过得香喷喷，本身就是超厉害的本事。'
    },
    {
      id: 'tuxedo',
      serial: 'No. 03',
      name: '奶牛猫',
      enName: 'Tuxedo Cat',
      title: '野生抽象派',
      category: '戏精派',
      plateColor: 'dark',
      rarity: '8.8%',
      profile: { affection: 50, curiosity: 82, expressive: 78, chill: 62 },
      tagline: '穿着优雅小礼服，灵魂却在半夜三点跑酷，永远猜不到你下一秒的脑洞。',
      sketchDoodle: 'yarn',
      sketchCaption: '凌晨三点跑酷',
      topTraitLabel: '脑洞爆发力',
      topTraitSub: '拒绝一切无聊',
      badgeTitle: '快乐制造机',
      badgeSub: '一本正经地整活',
      breakdown: [
        { stage: '社交模式', tag: '灵魂破冰手', text: '看似正经，一开口就自带幽默滤镜。你能用一句神来之笔打破尴尬，把普通聊天瞬间变成脱口秀现场。' },
        { stage: '能量充电', tag: '新鲜多巴胺', text: '无聊比累更消耗你！去没逛过的小店、折腾稀奇古怪的新技能，脑子一转起来能量就哗哗回满。' },
        { stage: '心动软肋', tag: '接住你的梗', text: '最招架不住那个能秒懂你抽象笑点、还愿意陪你一起发疯的同频搭子。' },
        { stage: '避雷禁区', tag: '刻板说教', text: '一成不变的规矩和“你应该怎样”的说教，会让你瞬间弹跳逃离现场。' }
      ],
      bestMatchId: 'american',
      bestMatchReason: '两只好奇宝宝一拍即合，天天都能把寻常生活玩出新花样。',
      rivalMatchId: 'british',
      rivalMatchReason: '你在客厅疯狂整活，英短在沙发淡定眨眼，反差感拉满却意外好笑。',
      noteToSelf: '别因为怕显得奇怪就收起锋芒，世界正需要你这种不按套路出牌的亮光。'
    },
    {
      id: 'british',
      serial: 'No. 04',
      name: '英短蓝猫',
      enName: 'British Shorthair',
      title: '体面独处派',
      category: '佛系派',
      plateColor: 'sage',
      rarity: '9.5%',
      profile: { affection: 26, curiosity: 28, expressive: 22, chill: 82 },
      tagline: '圆润沉稳、情绪极度稳定，享受高质量独处，礼貌但有清晰边界。',
      sketchDoodle: 'teacup',
      sketchCaption: '稳如老茶壶',
      topTraitLabel: '情绪稳定值',
      topTraitSub: '泰山崩前先眨眼',
      badgeTitle: '安静定海神针',
      badgeSub: '不吵不闹最体面',
      breakdown: [
        { stage: '社交模式', tag: '克制礼貌派', text: '极少参与无意义的热闹，更偏爱三两个知己的细水长流。你不抢话，但每次发言都稳准而有分量。' },
        { stage: '能量充电', tag: '安静结界', text: '独处对你不是孤单，而是最高级的奢侈。拉上窗帘、泡杯茶、按自己节奏看书放空，就能彻底回血。' },
        { stage: '心动软肋', tag: '分寸感默契', text: '不需要时刻黏在一起，各自忙碌、回头都在的默契感，最能打动你挑剔的心。' },
        { stage: '避雷禁区', tag: '强行社交', text: '突然的夺命连环 call、没边界的打探隐私，会让你礼貌微笑然后火速静音。' }
      ],
      bestMatchId: 'orange',
      bestMatchReason: '彼此都不给对方压力，待在同一个房间里各自安好就很舒服。',
      rivalMatchId: 'siamese',
      rivalMatchReason: '暹罗恨不得 24 小时连麦汇报，你只想偶尔举牌示意“先静音十分钟”。',
      noteToSelf: '偶尔也可以允许自己表达一点点小任性，真正懂你的人不会觉得你麻烦。'
    },
    {
      id: 'siamese',
      serial: 'No. 05',
      name: '暹罗猫',
      enName: 'Siamese',
      title: '话痨小喇叭',
      category: '黏人派',
      plateColor: 'clay',
      rarity: '7.4%',
      profile: { affection: 92, curiosity: 70, expressive: 95, chill: 38 },
      tagline: '爱憎分明、表达欲拉满，喜欢你就会用一百种方式大声告诉你。',
      sketchDoodle: 'bell',
      sketchCaption: '实时播报中',
      topTraitLabel: '热情表达欲',
      topTraitSub: '真心绝不藏着掖着',
      badgeTitle: '直球热恋家',
      badgeSub: '眼里有光嘴上有糖',
      breakdown: [
        { stage: '社交模式', tag: '高浓度互动', text: '你是人群里鲜活有温度的存在，藏不住心事也不爱绕弯子。分享欲就是你的最高级浪漫。' },
        { stage: '能量充电', tag: '深度倾诉', text: '憋着不说最耗电！和懂你的挚友痛快聊满两小时，或者把想法全倾诉出来，立刻重新满格。' },
        { stage: '心动软肋', tag: '热烈回应', text: '句句有回音、事事有着落，哪怕只是认真听完你的小碎碎念，你就能开心一整天。' },
        { stage: '避雷禁区', tag: '敷衍冷场', text: '最受不了“哦”“嗯”“随便”这种冰冷回复，你的热情只给接得住的人。' }
      ],
      bestMatchId: 'sphynx',
      bestMatchReason: '双向奔赴的高能量组合，聊天永远不会掉地上，越相处越炽热。',
      rivalMatchId: 'black',
      rivalMatchReason: '你句句直球，玄猫常常惜字如金，需要多一点翻译和耐心。',
      noteToSelf: '你的炽热是非常珍贵的礼物，别为了迎合冷淡的人调低自己的音量。'
    },
    {
      id: 'calico',
      serial: 'No. 06',
      name: '三花猫',
      enName: 'Calico',
      title: '随心大女主',
      category: '独行派',
      plateColor: 'plum',
      rarity: '8.1%',
      profile: { affection: 44, curiosity: 66, expressive: 74, chill: 34 },
      tagline: '审美在线、主见极强，宠你时像小太阳，不想理人时自带结界。',
      sketchDoodle: 'crown',
      sketchCaption: '按我心意来',
      topTraitLabel: '自我掌控感',
      topTraitSub: '审美与原则皆在线',
      badgeTitle: '骄傲小甜辣',
      badgeSub: '绝不将就半点委屈',
      breakdown: [
        { stage: '社交模式', tag: '择人而近', text: '你从不讨好所有人，只对欣赏的人绽放光彩。自带一点迷人的反差感：熟之前高冷，熟之后超护短。' },
        { stage: '能量充电', tag: '精致悦己', text: '买一束喜欢的花、布置舒服的角落、做一件只取悦自己的小事，状态马上回升。' },
        { stage: '心动软肋', tag: '懂你的锋芒', text: '欣赏你的独立与挑剔，而不是试图磨平你的棱角——这种尊重最让你动心。' },
        { stage: '避雷禁区', tag: '敷衍将就', text: '敷衍的承诺、粗糙的态度和替你拿主意的控制欲，都会精准踩中你的雷区。' }
      ],
      bestMatchId: 'black',
      bestMatchReason: '势均力敌的清醒组合，彼此尊重空间，又能在精神层面深度同频。',
      rivalMatchId: 'ragdoll',
      rivalMatchReason: '布偶太软萌黏人，有时会让你手足无措，但又忍不住心软照顾它。',
      noteToSelf: '你的“挑剔”其实是认真生活的证明，不必抱歉，继续骄傲地挑选你爱的世界。'
    },
    {
      id: 'dragonli',
      serial: 'No. 07',
      name: '狸花猫',
      enName: 'Dragon Li',
      title: '全能行动派',
      category: '独行派',
      plateColor: 'olive',
      rarity: '8.3%',
      profile: { affection: 32, curiosity: 82, expressive: 46, chill: 26 },
      tagline: '敏锐果断、执行力惊人，平时低调巡逻，关键时刻永远是最稳的靠山。',
      sketchDoodle: 'leaf',
      sketchCaption: '稳准狠巡逻',
      topTraitLabel: '清醒执行力',
      topTraitSub: '看准目标一击必中',
      badgeTitle: '靠谱实干家',
      badgeSub: '话少事稳安全感拉满',
      breakdown: [
        { stage: '社交模式', tag: '慕强且重义', text: '不喜欢虚头巴脑的寒暄，更看重行动与真诚。一旦把你划进自己人名单，就会默默替你挡风遮雨。' },
        { stage: '能量充电', tag: '掌控感秩序', text: '把混乱理顺、完成一项有挑战的目标，或者酣畅淋漓运动一场，都会让你重获满满掌控感。' },
        { stage: '心动软肋', tag: '并肩作战', text: '不依赖、不拖后腿，能与你势均力敌、彼此信任托付的灵魂最让你心动。' },
        { stage: '避雷禁区', tag: '言行不一', text: '光说不做、遇事推诿和毫无底线的糊涂账，会让你直接关上信任大门。' }
      ],
      bestMatchId: 'maine',
      bestMatchReason: '同样稳重可靠，一个冲锋在前，一个温柔守后，堪称神仙队友。',
      rivalMatchId: 'orange',
      rivalMatchReason: '你的高频自律遇上橘猫的佛系躺平，画风常年在“快走”和“再歇会儿”间拉扯。',
      noteToSelf: '你已经扛起够多事了，偶尔把紧绷的耳朵放下来歇一歇，天也不会塌。'
    },
    {
      id: 'black',
      serial: 'No. 08',
      name: '玄猫',
      enName: 'Black Cat',
      title: '神秘观察员',
      category: '独行派',
      plateColor: 'dark',
      rarity: '7.6%',
      profile: { affection: 24, curiosity: 74, expressive: 24, chill: 40 },
      tagline: '外冷内热的夜行思考者，洞察力敏锐，把最深沉的温柔留给极少数人。',
      sketchDoodle: 'moon',
      sketchCaption: '夜色观察者',
      topTraitLabel: '敏锐洞察力',
      topTraitSub: '一眼看透表象背后',
      badgeTitle: '深邃思想家',
      badgeSub: '沉默却极其忠诚',
      breakdown: [
        { stage: '社交模式', tag: '慢热深交型', text: '初见总带一点神秘距离感，像窗台上一道优雅的剪影。但真正走进你内心的人，会发现你其实细腻又有趣。' },
        { stage: '能量充电', tag: '夜色与思考', text: '安静的夜晚、一部好电影、一段无人打扰的深度阅读，能让你从嘈杂日常里迅速抽离复原。' },
        { stage: '心动软肋', tag: '不言而喻的懂', text: '不必解释太多，对方就能读懂你沉默里的在意——这种低噪音的默契是你的终极软肋。' },
        { stage: '避雷禁区', tag: '越界窥探', text: '过于喧闹的尬聊、急于贴近的假熟套近乎，会让你本能地悄无声息隐身。' }
      ],
      bestMatchId: 'calico',
      bestMatchReason: '都自带清冷气场与独特审美，在一起既自由又惺惺相惜。',
      rivalMatchId: 'siamese',
      rivalMatchReason: '暹罗的热情轰炸有时会让你招架不住，却也偶尔被那份坦率照亮。',
      noteToSelf: '不必强迫自己变得外向，黑夜里的金色眼睛，本来就自带安静而笃定的光芒。'
    },
    {
      id: 'american',
      serial: 'No. 09',
      name: '美短虎斑',
      enName: 'American Shorthair',
      title: '阳光社交官',
      category: '戏精派',
      plateColor: 'sage',
      rarity: '9.0%',
      profile: { affection: 64, curiosity: 72, expressive: 68, chill: 68 },
      tagline: '机灵爽朗、好奇心满满，能疯能静、拿得起放得下，自带好人缘体质。',
      sketchDoodle: 'ball',
      sketchCaption: '追风小雷达',
      topTraitLabel: '活力适配度',
      topTraitSub: '哪里好玩去哪里',
      badgeTitle: '全能气氛组',
      badgeSub: '阳光爽朗不矫情',
      breakdown: [
        { stage: '社交模式', tag: '轻盈好相处', text: '情商在线又不油腻，能照顾气氛也会留出空间。不管是老友聚会还是新圈子，你都能自然融入。' },
        { stage: '能量充电', tag: '探索与玩乐', text: '户外走走、发现一家新店、或者来一场轻松的小冒险，动起来比干坐着更能让你满血。' },
        { stage: '心动软肋', tag: '坦荡有趣', text: '大方爽快、爱笑又愿意一起探索新事物的人，最容易和你擦出灿烂火花。' },
        { stage: '避雷禁区', tag: '阴郁猜忌', text: '最怕拐弯抹角阴阳怪气，有话直说大家还能继续愉快玩耍。' }
      ],
      bestMatchId: 'tuxedo',
      bestMatchReason: '快乐加倍组合，一个出奇招一个接得住，永远不缺笑声。',
      rivalMatchId: 'black',
      rivalMatchReason: '你总想拉玄猫出去玩，它只想在窗边看月亮，一动一静挺有意思。',
      noteToSelf: '你照顾大家的情绪总是游刃有余，疲惫时也记得坦然靠在朋友肩上歇会儿。'
    },
    {
      id: 'maine',
      serial: 'No. 10',
      name: '缅因猫',
      enName: 'Maine Coon',
      title: '温柔守护者',
      category: '黏人派',
      plateColor: 'clay',
      rarity: '7.8%',
      profile: { affection: 80, curiosity: 56, expressive: 36, chill: 68 },
      tagline: '外表沉稳大气像小狮子，内心却是细腻温柔的巨型暖宝，默默陪在身旁。',
      sketchDoodle: 'plant',
      sketchCaption: '安静大靠山',
      topTraitLabel: '温柔守护力',
      topTraitSub: '话不多但一直都在',
      badgeTitle: '温柔巨人',
      badgeSub: '情绪稳重超可靠',
      breakdown: [
        { stage: '社交模式', tag: '厚道定心丸', text: '你不爱哗众取宠，但自带让人安心的气场。朋友遇到难事第一个想到的倾诉对象往往是你。' },
        { stage: '能量充电', tag: '慢节奏陪伴', text: '不需要盛大的派对，一场安静的散步、做顿家常菜，或和亲近的人静静待着就很治愈。' },
        { stage: '心动软肋', tag: '被坚定信任', text: '当别人毫无防备地向你展示脆弱、信任你的怀抱时，你内心会涌出无限的保护欲。' },
        { stage: '避雷禁区', tag: '消耗善意', text: '你的好脾气有底线，把你的包容当成理所当然、反复越界的人，会被你礼貌请出生活。' }
      ],
      bestMatchId: 'ragdoll',
      bestMatchReason: '你的宽厚正好接住布偶全部的敏感与撒娇，彼此治愈满分。',
      rivalMatchId: 'tuxedo',
      rivalMatchReason: '你像沉稳家长，奶牛猫像调皮孩子，虽常无奈扶额却又拿它没办法。',
      noteToSelf: '习惯照顾别人的人，也值得被稳稳托住。允许自己偶尔当一回被宠的小猫吧。'
    },
    {
      id: 'sphynx',
      serial: 'No. 11',
      name: '无毛猫',
      enName: 'Sphynx',
      title: '热忱灵魂伴侣',
      category: '戏精派',
      plateColor: 'dusk',
      rarity: '6.2%',
      profile: { affection: 76, curiosity: 78, expressive: 72, chill: 42 },
      tagline: '不惧与众不同，情感炽热坦荡，渴望最深度的亲密与最鲜活的人生体验。',
      sketchDoodle: 'star',
      sketchCaption: '热忱发光体',
      topTraitLabel: '真挚感染力',
      topTraitSub: '不怕独特，只怕无趣',
      badgeTitle: '炽热小暖炉',
      badgeSub: '靠近就会被温暖',
      breakdown: [
        { stage: '社交模式', tag: '真诚破壁者', text: '不在乎世俗刻板标签，靠真实和热情迅速拉近距离。和你相处不需要伪装，聊着聊着就交了心。' },
        { stage: '能量充电', tag: '灵感与拥抱', text: '爱与好奇心是你的双引擎——一场高质量的深度对话，或接触全新艺术与知识，都能瞬间点燃你。' },
        { stage: '心动软肋', tag: '全情投入', text: '最打动你的是不保留的真诚、独特的审美眼光，以及愿意和你一起贴贴取暖的温度。' },
        { stage: '避雷禁区', tag: '世俗偏见', text: '肤浅的评头论足和冷冰冰的疏离，会让你迅速裹紧小毯子，只把热度留给懂你的人。' }
      ],
      bestMatchId: 'siamese',
      bestMatchReason: '两颗热烈跳动的小太阳，情感浓度拉满，在一起永远热气腾腾。',
      rivalMatchId: 'dragonli',
      rivalMatchReason: '你重情感温度，狸花重理性效率，磨合好了反而是绝佳互补。',
      noteToSelf: '你的与众不同就是你最迷人的勋章，保持这股滚烫的热忱去爱世界吧。'
    },
    {
      id: 'munchkin',
      serial: 'No. 12',
      name: '矮脚猫',
      enName: 'Munchkin',
      title: '精致小甜豆',
      category: '佛系派',
      plateColor: 'straw',
      rarity: '7.5%',
      profile: { affection: 76, curiosity: 64, expressive: 68, chill: 58 },
      tagline: '步子虽小但节奏轻快，擅长捕捉生活里微小闪光点，有点小傲娇却超好哄。',
      sketchDoodle: 'ribbon',
      sketchCaption: '小确幸收藏家',
      topTraitLabel: '生活灵气值',
      topTraitSub: '把小日子过出甜味',
      badgeTitle: '轻盈小甜豆',
      badgeSub: '嘴硬心软超可爱',
      breakdown: [
        { stage: '社交模式', tag: '软萌灵动派', text: '自带亲和力与一点点小机灵，说话轻快有分寸，常常在不经意间成为人群里最招人疼的小可爱。' },
        { stage: '能量充电', tag: '微小仪式感', text: '一杯好看的拉花、一份刚出炉的司康、整理干净的小手账，生活里的小甜头就能让你元气满满。' },
        { stage: '心动软肋', tag: '温柔哄劝', text: '偶尔会闹点小别扭，其实完全不记仇——一句真诚夸夸加一点小惊喜，三秒就能顺好毛。' },
        { stage: '避雷禁区', tag: '粗鲁大嗓门', text: '没耐心的催促、粗枝大叶的态度会吓得你缩回小脚脚，温柔沟通才是打开你的正确方式。' }
      ],
      bestMatchId: 'american',
      bestMatchReason: '轻松明快又好玩，一起探索好吃好看的角落，每天都像小假期。',
      rivalMatchId: 'calico',
      rivalMatchReason: '两只都有点小脾气和审美执念，拌嘴两句转头又会互相分享好物。',
      noteToSelf: '不用和别人比谁跨步更大，按你轻快可爱的步频走，沿途风景全都属于你。'
    }
  ];

  /* ------------------------------------------------------------------------
     Dynamic Axis Range Calibration (guarantees accurate 10–96% scaling)
     ------------------------------------------------------------------------ */
  function getAxisBounds() {
    const bounds = {};
    AXES.forEach((a) => {
      bounds[a.key] = { min: 0, max: 0 };
    });
    QUESTIONS.forEach((q) => {
      AXES.forEach((a) => {
        const vals = q.options.map((o) => (o.delta && o.delta[a.key]) || 0);
        bounds[a.key].min += Math.min(...vals);
        bounds[a.key].max += Math.max(...vals);
      });
    });
    return bounds;
  }

  const AXIS_BOUNDS = getAxisBounds();

  function evaluateAnswers(answersMap) {
    const raw = { affection: 0, curiosity: 0, expressive: 0, chill: 0 };
    QUESTIONS.forEach((q) => {
      const idx = answersMap[q.id];
      if (typeof idx === 'number' && q.options[idx]) {
        const d = q.options[idx].delta || {};
        AXES.forEach((a) => {
          raw[a.key] += d[a.key] || 0;
        });
      }
    });

    const scores = {};
    AXES.forEach((a) => {
      const { min, max } = AXIS_BOUNDS[a.key];
      const span = max - min || 1;
      const ratio = (raw[a.key] - min) / span;
      scores[a.key] = Math.round(12 + ratio * 84); // 12 .. 96
    });

    // Rank all 12 cats by Euclidean distance in 4D trait space
    const ranked = CATS.map((cat) => {
      let sq = 0;
      AXES.forEach((a) => {
        const diff = scores[a.key] - cat.profile[a.key];
        sq += diff * diff;
      });
      const dist = Math.sqrt(sq);
      const match = Math.max(72, Math.min(98, Math.round(100 - dist * 0.42)));
      return { cat, dist, match };
    }).sort((x, y) => x.dist - y.dist);

    const primary = ranked[0];
    const secondary = ranked[1];

    // Pick highest scoring user axis for highlight bar & gauge
    let topAxis = AXES[0];
    AXES.forEach((a) => {
      if (scores[a.key] > scores[topAxis.key]) topAxis = a;
    });

    return {
      cat: primary.cat,
      match: primary.match,
      runnerUp: secondary.cat,
      runnerUpMatch: secondary.match,
      scores,
      topAxis
    };
  }

  const QUIZ_WHISPERS = {
    1: '手账第一页：凭第一反应选，不用思考“正确答案”。',
    5: '第 1 章观察快结束了，你的猫耳朵已经冒出尖尖啦。',
    10: '进度过半！你对陌生人和熟人的温差已经悄悄显形。',
    15: '还剩最后 5 题，独处时的小癖好最容易暴露真实猫格。',
    20: '最后一题啦，选完马上为你装订专属猫格手账。'
  };

  function evaluatePairChemistry(idA, idB) {
    const a = getCatById(idA);
    const b = getCatById(idB);
    const pA = a.profile;
    const pB = b.profile;

    const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, Math.round(n)));
    const diffA = Math.abs(pA.affection - pB.affection);
    const diffC = Math.abs(pA.curiosity - pB.curiosity);
    const diffE = Math.abs(pA.expressive - pB.expressive);
    const diffS = Math.abs(pA.chill - pB.chill);

    const isSame = a.id === b.id;
    const isBest = a.bestMatchId === b.id || b.bestMatchId === a.id;
    const isRival = a.rivalMatchId === b.id || b.rivalMatchId === a.id;

    const syncAffection = clamp(96 - diffA * 0.68, 52, 98);
    const curiositySpark = clamp(68 + (pA.curiosity + pB.curiosity) * 0.16 - diffC * 0.34, 54, 98);
    const emotionBalance = clamp(74 + (pA.chill + pB.chill) * 0.14 - Math.abs(diffE - 22) * 0.38 - diffS * 0.18, 56, 97);

    let overall = clamp((syncAffection * 0.38 + curiositySpark * 0.3 + emotionBalance * 0.32), 66, 95);
    if (isBest) overall = clamp(Math.max(overall, 94), 94, 98);
    else if (isSame) overall = clamp(Math.max(overall, 90), 90, 93);
    else if (isRival) overall = clamp(Math.min(overall, 81), 74, 81);

    let pairTitle = '奇妙同频组合';
    let pairTag = '越熟越好玩';
    if (isSame) {
      pairTitle = '灵魂镜像双胞胎';
      pairTag = '世界上的另一个我';
    } else if (isBest) {
      pairTitle = '天选贴贴拍档';
      pairTag = '官方认证绝配';
    } else if (isRival) {
      pairTitle = '欢喜冤家剧场';
      pairTag = '相爱相杀停不下';
    } else if (pA.affection >= 70 && pB.affection >= 70) {
      pairTitle = '双倍糖度贴贴组';
      pairTag = '见面就蹭蹭';
    } else if (pA.affection <= 46 && pB.affection <= 46) {
      pairTitle = '体面结界盟友';
      pairTag = '互不打扰最安心';
    } else if (pA.curiosity >= 70 && pB.curiosity >= 70) {
      pairTitle = '半夜跑酷探险队';
      pairTag = '脑洞永远接得住';
    } else if (pA.chill >= 70 && pB.chill >= 70) {
      pairTitle = '晒太阳松弛联盟';
      pairTag = '一起躺平零内耗';
    } else if (diffE >= 36) {
      pairTitle = '一闹一静互补组';
      pairTag = '一个整活一个宠';
    }

    const firstMeet = isSame
      ? `两只${a.name}照镜子般对视三秒，立刻秒懂彼此的小心思，连不想说话的静音时刻都同步。`
      : (pA.expressive + pB.expressive >= 120
        ? `${a.name}和${b.name}刚凑到一块话匣子就关不上，三分钟聊完近况，五分钟已经约好下顿饭。`
        : (pA.expressive + pB.expressive <= 82
          ? `双方都先保持礼貌安全距离默默观察，确认彼此频率舒服后，才悄悄往同一个窗台靠拢。`
          : `一只负责主动摇尾巴破冰，一只负责含笑接招，气氛不尴不尬刚刚好。`));

    const sweetMoment = isBest
      ? `${a.name}的节奏正好接住${b.name}最柔软的地方：${a.bestMatchId === b.id ? a.bestMatchReason : b.bestMatchReason}`
      : (syncAffection >= 80
        ? `两只猫对亲密距离的拿捏惊人一致，想贴贴时彼此都在，想独处时也绝不互相内耗。`
        : `虽然步调不同，但${pA.chill >= pB.chill ? a.name : b.name}的松弛感总能在关键时刻帮另一只顺毛降温。`);

    const squabbleScene = isRival
      ? `${a.rivalMatchId === b.id ? a.rivalMatchReason : b.rivalMatchReason} 斗完嘴转头还是会互相惦记。`
      : (diffA >= 35
        ? `一只突然想疯狂黏人分享日常，另一只正好想进静音纸箱充电——提前给个暗号就能完美避雷。`
        : (diffS >= 35
          ? `一只觉得“差不多行啦先吃饭”，另一只坚持“细节必须按计划来”，日常在佛系与认真之间反复横跳。`
          : `唯一会起争执的时刻，大概是决定“今晚到底吃什么”和“最后一块小鱼干归谁”。`));

    const advice = overall >= 90
      ? `你们天生自带顺毛磁场，保持现在的坦诚与偏爱，就是最好的相处之道。`
      : (diffA >= 32
        ? `记住：黏人不是控制，独处也不是冷淡。尊重彼此的充电方式，默契值还能再涨 20%。`
        : `多一起尝试没去过的新地方、吃点好吃的，你们的化学反应会在共同经历里越酿越甜。`);

    return {
      catA: a,
      catB: b,
      overall,
      syncAffection,
      curiositySpark,
      emotionBalance,
      pairTitle,
      pairTag,
      firstMeet,
      sweetMoment,
      squabbleScene,
      advice
    };
  }

  function getCatById(id) {
    return CATS.find((c) => c.id === id) || CATS[0];
  }

  return {
    AXES,
    CATEGORIES,
    CHAPTERS,
    QUESTIONS,
    CATS,
    QUIZ_WHISPERS,
    evaluateAnswers,
    evaluatePairChemistry,
    getCatById
  };
})();
