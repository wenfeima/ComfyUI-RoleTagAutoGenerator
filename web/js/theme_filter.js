import { app } from "../../scripts/app.js";

const DB = {
    "游戏": {
        "原神": [
            "雷电将军",
            "神里绫华",
            "胡桃",
            "甘雨",
            "刻晴",
            "优菈",
            "夜兰",
            "纳西妲",
            "八重神子",
            "心海",
            "芙宁娜",
            "宵宫",
            "娜维娅",
            "克洛琳德",
            "希格雯",
            "琳妮特",
            "琴",
            "芭芭拉",
            "菲谢尔",
            "迪希雅"
        ],
        "崩坏：星穹铁道": [
            "希儿",
            "布洛妮娅",
            "银狼",
            "卡芙卡",
            "符玄",
            "镜流",
            "花火",
            "黑天鹅",
            "流萤",
            "托帕",
            "知更鸟",
            "三月七",
            "停云",
            "藿藿",
            "青雀",
            "雪衣",
            "玲可",
            "黑塔"
        ],
        "崩坏3": [
            "琪亚娜",
            "芽衣",
            "布洛妮娅",
            "希儿",
            "八重樱",
            "符华",
            "丽塔·洛丝薇瑟",
            "德丽莎·阿波卡利斯",
            "卡莲·卡斯兰娜",
            "姬子"
        ],
        "英雄联盟": [
            "阿狸",
            "阿卡丽",
            "卡莎",
            "金克丝",
            "蔚",
            "凯特琳",
            "拉克丝",
            "厄运小姐",
            "艾瑞莉娅",
            "锐雯",
            "佐伊",
            "娑娜",
            "蕾欧娜"
        ],
        "王者荣耀": [
            "貂蝉",
            "王昭君",
            "西施",
            "杨玉环",
            "妲己",
            "公孙离",
            "大乔",
            "小乔",
            "武则天",
            "甄姬",
            "安琪拉",
            "米莱狄",
            "嫦娥"
        ],
        "明日方舟": [
            "阿米娅",
            "陈",
            "星熊",
            "夜莺",
            "凯尔希",
            "斯卡蒂",
            "德克萨斯",
            "能天使",
            "拉普兰德",
            "塞雷娅",
            "艾雅法拉",
            "浊心斯卡蒂",
            "史尔特尔"
        ],
        "蔚蓝档案": [
            "白子",
            "星野",
            "日富美",
            "优香",
            "陆八魔阿露",
            "鬼方佳代子",
            "天童爱丽丝"
        ],
        "尼尔：机械纪元": [
            "2B",
            "A2",
            "帕斯卡"
        ],
        "守望先锋": [
            "D.Va",
            "黑百合",
            "天使",
            "猎空",
            "艾什",
            "莫伊拉",
            "布丽吉塔",
            "D.Va（女警皮肤）",
            "D.Va（黑猫皮肤）",
            "D.Va（虎神神话皮肤）",
            "天使（女巫皮肤）",
            "天使（女武神皮肤）",
            "天使（天界守护者神话皮肤）",
            "黑百合（Noire皮肤）",
            "黑百合（伯爵夫人皮肤）",
            "黑百合（缚法女巫神话皮肤）",
            "猎空（朋克皮肤）",
            "猎空（时光探险家神话皮肤）",
            "小美",
            "小美（雪狐皮肤）",
            "小美（电竞少女神话皮肤）",
            "雾子",
            "雾子（猫咖女仆皮肤）",
            "法老之鹰",
            "索杰恩",
            "朱诺",
            "D.Va（学院皮肤）"
        ],
        "最终幻想7": [
            "蒂法",
            "艾瑞丝",
            "尤菲"
        ],
        "魔兽世界": [
            "吉安娜",
            "希尔瓦娜斯",
            "泰兰德",
            "玛维",
            "阿莱克丝塔萨",
            "伊瑟拉",
            "怀特迈恩",
            "茉艾拉·索瑞森",
            "温蕾萨·风行者",
            "奥妮克希亚",
            "瓦莉拉·萨古纳尔",
            "莉亚德琳",
            "萨拉塔斯"
        ],
        "仙境传说": [
            "牧师",
            "巫师",
            "猎人",
            "刺客",
            "骑士",
            "舞者"
        ],
        "奇迹": [
            "魔导师",
            "弓箭手",
            "剑士",
            "魔法师"
        ],
        "古墓丽影": [
            "劳拉"
        ],
        "最终幻想": [
            "尤娜",
            "莉诺雅",
            "蒂娜"
        ],
        "女神异闻录5": [
            "新岛真",
            "高卷杏",
            "佐仓双叶"
        ],
        "赛马娘": [
            "特别周",
            "无声铃鹿",
            "东海帝皇"
        ],
        "碧蓝航线": [
            "企业",
            "俾斯麦",
            "欧根亲王",
            "爱宕",
            "独角兽",
            "拉菲"
        ],
        "公主连结": [
            "佩可莉姆",
            "凯露",
            "可可萝"
        ],
        "宝可梦": [
            "小遥",
            "小霞",
            "莉莉艾",
            "竹兰"
        ],
        "LoveLive!": [
            "高坂穗乃果",
            "绚濑绘里",
            "南小鸟"
        ],
        "少女前线": [
            "M4A1",
            "HK416"
        ],
        "永劫无间": [
            "宁红夜"
        ],
        "无畏契约": [
            "捷风"
        ],
        "赛博朋克2077": [
            "朱迪"
        ],
        "街头霸王": [
            "春丽",
            "韩蛛俐"
        ],
        "碧蓝档案": [
            "阿罗娜"
        ],
        "FGO": [
            "玛修",
            "贞德",
            "斯卡哈"
        ],
        "NIKKE": [
            "阿妮斯",
            "玛丽安",
            "拉毗"
        ]
    },
    "动画": {
        "鬼灭之刃": [
            "祢豆子",
            "蝴蝶忍",
            "甘露寺蜜璃",
            "栗花落香奈乎",
            "珠世",
            "时透无一郎",
            "神崎葵"
        ],
        "间谍过家家": [
            "约尔",
            "阿尼亚",
            "菲奥娜"
        ],
        "电锯人": [
            "玛奇玛",
            "帕瓦",
            "蕾塞",
            "东山小红"
        ],
        "更衣人偶坠入爱河": [
            "喜多川海梦",
            "乾纱寿叶"
        ],
        "莉可丽丝": [
            "锦木千束",
            "井上泷奈"
        ],
        "Re:从零开始的异世界生活": [
            "爱蜜莉雅",
            "雷姆",
            "拉姆",
            "艾姬多娜"
        ],
        "孤独摇滚": [
            "后藤一里",
            "伊地知虹夏",
            "山田凉",
            "喜多郁代"
        ],
        "我推的孩子": [
            "星野爱",
            "露比",
            "有马加奈",
            "MEM啾"
        ],
        "辉夜大小姐想让我告白": [
            "四宫辉夜",
            "藤原千花",
            "早坂爱"
        ],
        "魔法少女小圆": [
            "鹿目圆",
            "晓美焰",
            "巴麻美",
            "美树沙耶香",
            "佐仓杏子"
        ],
        "Fate/stay night": [
            "Saber",
            "远坂凛",
            "间桐樱",
            "Rider"
        ],
        "新世纪福音战士": [
            "绫波丽",
            "明日香",
            "真希波"
        ],
        "刀剑神域": [
            "亚丝娜",
            "诗乃",
            "爱丽丝",
            "莉法",
            "西莉卡",
            "莉兹贝特",
            "优纪"
        ],
        "进击的巨人": [
            "三笠·阿克曼",
            "阿尼·利昂纳德",
            "希斯特利亚·雷斯",
            "萨莎·布劳斯",
            "韩吉·佐耶",
            "皮克·芬格"
        ],
        "咒术回战": [
            "钉崎野蔷薇",
            "禅院真希",
            "家入硝子"
        ],
        "约会大作战": [
            "时崎狂三",
            "夜刀神十香",
            "鸢一折纸",
            "五河琴里"
        ],
        "魔法禁书目录": [
            "御坂美琴",
            "茵蒂克丝",
            "食蜂操祈"
        ],
        "某科学的超电磁炮": [
            "佐天泪子",
            "初春饰利"
        ],
        "路人女主的养成方法": [
            "加藤惠",
            "霞之丘诗羽",
            "泽村·斯宾塞·英梨梨"
        ],
        "春物": [
            "雪之下雪乃",
            "由比滨结衣",
            "一色伊吕波"
        ],
        "紫罗兰永恒花园": [
            "薇尔莉特·伊芙加登"
        ],
        "你的名字。": [
            "宫水三叶"
        ],
        "天气之子": [
            "天野阳菜"
        ],
        "声之形": [
            "西宫硝子"
        ],
        "凉宫春日的忧郁": [
            "凉宫春日",
            "长门有希",
            "朝比奈实玖瑠",
            "鹤屋美香"
        ],
        "命运石之门": [
            "牧濑红莉栖"
        ],
        "小林家的龙女仆": [
            "托尔",
            "康娜卡姆依"
        ],
        "反叛的鲁路修": [
            "C.C."
        ],
        "葬送的芙莉莲": [
            "芙莉莲",
            "菲伦"
        ],
        "无职转生": [
            "洛琪希·米格路迪亚",
            "艾莉丝·伯雷亚斯"
        ],
        "药屋少女的呢喃": [
            "猫猫"
        ],
        "冰雪奇缘": [
            "艾莎",
            "安娜"
        ],
        "千与千寻": [
            "荻野千寻"
        ],
        "幽灵公主": [
            "珊"
        ],
        "魔女宅急便": [
            "琪琪"
        ],
        "犬夜叉": [
            "日暮戈薇",
            "桔梗"
        ],
        "偶像大师 灰姑娘女孩": [
            "岛村卯月",
            "涩谷凛",
            "本田未央"
        ],
        "秀逗魔导士": [
            "莉娜·因巴斯"
        ],
        "东京猫猫": [
            "桃宫莓"
        ],
        "小魔女DoReMi": [
            "春风DoReMi"
        ],
        "少女革命": [
            "天上欧蒂娜"
        ],
        "魔法天使小甜甜": [
            "森泽优"
        ],
        "萩萩公主": [
            "雅喜儿"
        ],
        "不思议游戏": [
            "夕城美朱"
        ],
        "人鱼的旋律": [
            "七海露西亚"
        ],
        "CLANNAD": [
            "古河渚",
            "坂上智代",
            "藤林杏",
            "伊吹风子",
            "一之濑琴美"
        ],
        "K-On！轻音少女": [
            "平泽唯",
            "秋山澪",
            "琴吹紬",
            "中野梓",
            "田井中律"
        ],
        "幸运星": [
            "泉此方",
            "柊镜",
            "柊司",
            "高良美幸"
        ],
        "玉子市场": [
            "北白川玉子",
            "牧野神奈"
        ],
        "冰菓": [
            "千反田爱瑠",
            "伊原摩耶花"
        ],
        "日常": [
            "相生祐子",
            "长野原美绪",
            "水上麻衣",
            "东云名乃"
        ],
        "雪之少女": [
            "月宫亚由",
            "水濑名雪",
            "川澄舞",
            "美坂栞"
        ],
        "青空": [
            "神尾观铃",
            "雾岛佳乃",
            "远野美凪"
        ],
        "中二病也要谈恋爱": [
            "小鸟游六花",
            "丹生谷森夏",
            "五月七日茴香"
        ],
        "境界的彼方": [
            "栗山未来",
            "名濑美月"
        ],
        "吹响吧！上低音号": [
            "黄前久美子",
            "高坂丽奈",
            "田中明日香"
        ]
    },
    "漫画": {
        "海贼王": [
            "娜美",
            "罗宾",
            "女帝",
            "佩罗娜",
            "加洛特",
            "蕾贝卡",
            "大和",
            "白星公主",
            "乔艾莉·波妮"
        ],
        "火影忍者": [
            "小樱",
            "雏田",
            "纲手",
            "照美冥",
            "小南",
            "山中井野",
            "天天",
            "手鞠",
            "香磷",
            "日向花火"
        ],
        "名侦探柯南": [
            "毛利兰",
            "灰原哀",
            "贝尔摩德",
            "世良真纯",
            "远山和叶",
            "妃英理"
        ],
        "一拳超人": [
            "地狱的吹雪",
            "战栗的龙卷",
            "弩S"
        ],
        "我的英雄学院": [
            "丽日御茶子",
            "蛙吹梅雨",
            "八百万百",
            "耳郎响香",
            "芦户三奈"
        ],
        "死神": [
            "朽木露琪亚",
            "井上织姬",
            "四枫院夜一",
            "松本乱菊",
            "卯之花烈",
            "妮露",
            "蒂雅·赫丽贝尔",
            "碎蜂"
        ],
        "美少女战士": [
            "月野兔",
            "水野亚美",
            "火野丽",
            "木野真琴",
            "爱野美奈子"
        ],
        "魔卡少女樱": [
            "木之本樱",
            "大道寺知世",
            "李莓铃"
        ],
        "五等分的新娘": [
            "中野一花",
            "中野二乃",
            "中野三玖",
            "中野四叶",
            "中野五月"
        ],
        "租借女友": [
            "水原千鹤",
            "七海麻美",
            "更科瑠夏",
            "樱泽墨"
        ],
        "银魂": [
            "神乐",
            "志村妙",
            "月咏"
        ],
        "东京喰种": [
            "雾岛董香"
        ],
        "食戟之灵": [
            "薙切绘里奈",
            "田所惠"
        ],
        "妖精的尾巴": [
            "露西·哈特菲利亚",
            "艾露莎·舒卡勒托",
            "米拉杰"
        ],
        "钢之炼金术师": [
            "莉莎·霍克爱",
            "温莉·洛克贝尔"
        ],
        "出包王女": [
            "菈菈·萨塔琳·戴比路克",
            "结城美柑"
        ]
    },
    "影视": {
        "哈利·波特": [
            "赫敏·格兰杰",
            "金妮·韦斯莱"
        ],
        "复仇者联盟": [
            "黑寡妇",
            "绯红女巫",
            "惊奇队长"
        ],
        "星球大战": [
            "莱娅公主",
            "帕德梅·阿米达拉"
        ],
        "神奇女侠": [
            "戴安娜·普林斯"
        ],
        "权力的游戏": [
            "丹妮莉丝·坦格利安",
            "珊莎·史塔克",
            "玛格丽·提利尔"
        ],
        "指环王": [
            "阿尔玟",
            "伊奥温"
        ],
        "生化危机": [
            "艾达·王",
            "吉尔·瓦伦蒂安"
        ],
        "加勒比海盗": [
            "伊丽莎白·斯旺"
        ]
    },
    "迪士尼": {
        "白雪公主与七个小矮人": [
            "白雪公主"
        ],
        "灰姑娘": [
            "仙度瑞拉"
        ],
        "睡美人": [
            "爱洛公主"
        ],
        "小美人鱼": [
            "爱丽儿"
        ],
        "美女与野兽": [
            "贝儿"
        ],
        "阿拉丁": [
            "茉莉公主"
        ],
        "花木兰": [
            "花木兰"
        ],
        "风中奇缘": [
            "宝嘉康蒂"
        ],
        "公主与青蛙": [
            "蒂安娜"
        ],
        "勇敢传说": [
            "梅莉达"
        ],
        "魔发奇缘": [
            "乐佩"
        ],
        "海洋奇缘": [
            "莫阿娜"
        ],
        "无敌破坏王": [
            "云妮洛普"
        ],
        "小飞侠": [
            "小叮当"
        ],
        "狮子王": [
            "娜娜"
        ],
        "疯狂动物城": [
            "朱迪·霍普斯"
        ]
    },
    "国产经典": {
        "红楼梦": [
            "林黛玉",
            "薛宝钗",
            "王熙凤",
            "史湘云"
        ],
        "西游记": [
            "女儿国国王",
            "白骨精",
            "嫦娥",
            "铁扇公主"
        ],
        "新白娘子传奇": [
            "白素贞",
            "小青"
        ],
        "还珠格格": [
            "小燕子",
            "紫薇",
            "金锁"
        ],
        "射雕英雄传": [
            "黄蓉",
            "穆念慈"
        ],
        "神雕侠侣": [
            "小龙女",
            "郭芙",
            "李莫愁"
        ],
        "倚天屠龙记": [
            "赵敏",
            "周芷若",
            "小昭"
        ],
        "笑傲江湖": [
            "任盈盈",
            "岳灵珊",
            "东方不败"
        ],
        "天龙八部": [
            "王语嫣",
            "阿朱",
            "木婉清"
        ],
        "倩女幽魂": [
            "聂小倩"
        ],
        "甄嬛传": [
            "甄嬛",
            "华妃",
            "沈眉庄"
        ],
        "仙剑奇侠传": [
            "赵灵儿",
            "林月如",
            "阿奴"
        ],
        "步步惊心": [
            "马尔泰·若曦",
            "马尔泰·若兰"
        ],
        "三生三世十里桃花": [
            "白浅",
            "素锦"
        ],
        "花千骨": [
            "花千骨",
            "霓漫天"
        ],
        "延禧攻略": [
            "魏璎珞",
            "富察皇后"
        ],
        "大话西游": [
            "紫霞仙子"
        ]
    }
};

const CAT_NAMES = ["category", "分类"];
const WORK_NAMES = ["work", "作品"];
const CHAR_NAMES = ["character", "角色"];
const CUSTOM_NAMES = ["custom_data", "自定义角色数据"];

function findWidget(node, names) {
    for (const n of names) {
        const w = node.widgets.find(x => x.name === n);
        if (w) return w;
    }
    return null;
}

function parseCustomDB(text) {
    if (!text || !text.trim()) return {};
    try {
        const obj = JSON.parse(text);
        const result = {};
        for (const cat in obj) {
            result[cat] = {};
            for (const work in obj[cat]) {
                result[cat][work] = Object.keys(obj[cat][work]);
            }
        }
        return result;
    } catch(e) {
        return {};
    }
}

function mergeDB(builtin, custom) {
    const merged = {};
    for (const cat in builtin) {
        merged[cat] = {};
        for (const work in builtin[cat]) {
            merged[cat][work] = [...builtin[cat][work]];
        }
    }
    for (const cat in custom) {
        if (!(cat in merged)) merged[cat] = {};
        for (const work in custom[cat]) {
            if (!(work in merged[cat])) merged[cat][work] = [];
            for (const char of custom[cat][work]) {
                if (!merged[cat][work].includes(char)) {
                    merged[cat][work].push(char);
                }
            }
        }
    }
    return merged;
}

function setComboOptions(widget, options, currentValue) {
    if (!widget) return;
    widget.options.values = [...options];
    if (currentValue && !options.includes(currentValue)) {
        widget.value = options[0] || "";
    } else if (!currentValue && options.length > 0) {
        widget.value = options[0];
    }
}

function refreshFromCustom(node) {
    const catW = findWidget(node, CAT_NAMES);
    const workW = findWidget(node, WORK_NAMES);
    const charW = findWidget(node, CHAR_NAMES);
    const customW = findWidget(node, CUSTOM_NAMES);
    if (!catW || !workW || !charW) return;

    const customDB = customW ? parseCustomDB(customW.value) : {};
    const merged = mergeDB(DB, customDB);

    const categories = Object.keys(merged);
    setComboOptions(catW, categories, catW.value);

    const works = Object.keys(merged[catW.value] || {});
    setComboOptions(workW, works, workW.value);

    const chars = merged[catW.value]?.[workW.value] || [];
    setComboOptions(charW, chars, charW.value);
}

app.registerExtension({
    name: "Character.TagBuilder.Filter",
    nodeCreated(node) {
        if (node.comfyClass !== "CharacterTagBuilder") return;

        const catW = findWidget(node, CAT_NAMES);
        const workW = findWidget(node, WORK_NAMES);
        const charW = findWidget(node, CHAR_NAMES);
        const customW = findWidget(node, CUSTOM_NAMES);
        if (!catW || !workW || !charW) return;

        const origCatCb = catW.callback;
        catW.callback = function(v) {
            if (origCatCb) origCatCb.call(this, v);
            refreshFromCustom(node);
            app.graph.setDirtyCanvas(true, true);
        };

        const origWorkCb = workW.callback;
        workW.callback = function(v) {
            if (origWorkCb) origWorkCb.call(this, v);
            const merged = mergeDB(DB, customW ? parseCustomDB(customW.value) : {});
            const chars = merged[catW.value]?.[v] || [];
            setComboOptions(charW, chars, charW.value);
            app.graph.setDirtyCanvas(true, true);
        };

        if (customW) {
            const origCustomCb = customW.callback;
            customW.callback = function(v) {
                if (origCustomCb) origCustomCb.call(this, v);
                refreshFromCustom(node);
                app.graph.setDirtyCanvas(true, true);
            };
        }

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                refreshFromCustom(node);
                app.graph.setDirtyCanvas(true, true);
            });
        });
    },
});
