// 視頻數據庫
const videoDatabase = {
    videos: [
            {
                "id": "ab146d13-f7c2-466d-8904-f3f7d1ca48bc",
                "title": "STAND BY ME: 多啦A夢",
                "author": "藤子·F·不二雄",
                "year": 2014,
                "duration": "1:33:57",
                "thumbnail": "https://ptoho-cache.hkanime.com/img/https://upload.cc/i1/2021/04/07/EKyzlC.png?v1",
                "category": "哆啦A夢系列",
                "description": "大雄為了阻止奶奶去世而展開的感人故事。"
            },
            {
                "id": "ab146d13-f7c1-466d-8904-f3f7d1ca48bc",
                "title": "STAND BY ME: 多啦A夢 2",
                "author": "藤子·F·不二雄",
                "year": 2020,
                "duration": "1:30:13",
                "thumbnail": "https://chinesedora.com/news/wp-content/uploads/2020/12/STAND-BY-ME-%E5%93%86%E5%95%A6A%E5%A4%A22-%E6%AD%A3%E5%BC%8F%E6%B5%B7%E5%A0%B1_2%E6%9C%8810%E6%97%A5.jpg",
                "category": "哆啦A夢系列",
                "description": "大雄和靜香的婚禮故事。"
            },
            {
                "id": "DBFDBD-f7c1-466d-8904-f3f7d1ca48bc",
                "title": "你的名字",
                "author": "新海誠",
                "year": 2016,
                "duration": "1:46:35",
                "thumbnail": "https://cdn.hk01.com/di/media/images/283773/org/6da32b263e534c5943f748d194adff95.png/H24CXCYv6qFWVjYxlnsXxaVYK-45Qjvh51lmwedZZsE?v=w800",
                "category": "動畫",
                "description": "兩個青少年在夢中互換身體的浪漫故事。"
            },
            {
                "id": "DBFDBD-123D-466d-8904-f3f7d1ca48bc",
                "title": "天氣之子",
                "author": "新海誠",
                "year": 2019,
                "duration": "1:52:09",
                "thumbnail": "https://cdn.hk01.com/di/media/images/3137038/org/31eca1f4d6d7241fc824e93e6223346e.jpg/C3TRBgRqkkqYwmAWlFuS7xJk5IiDNBhVRS-O6UUvjuk?v=w1920",
                "category": "動畫",
                "description": "一個少年與一位可以操控天氣的少女的愛情故事。"
            },
            {
                "id": "DBFDBD-123D-123F-8904-f3f7d1ca48bc",
                "title": "鈴芽之旅",
                "author": "新海誠",
                "year": 2022,
                "duration": "2:01:28",
                "thumbnail": "https://cdn.hk01.com/di/media/images/dw/20230228/707220027236945920027381.jpeg/O9WEP4B2dZgwajEdsjYMFr_Xjo34GvFDRyrt4Ucq7eE?v=w1920r16_9",
                "category": "動畫",
                "description": "一段關於成長與冒險的故事，探索自我與世界的關係。"
            },
            {
                "id": "bc247e24-h8d3-577e-9015-g4f8e2db59cd",
                "title": "哆啦A夢：大雄的宇宙小戰爭",
                "author": "藤子·F·不二雄",
                "year": 2024,
                "duration": "1:48:41",
                "thumbnail": "https://ptoho-cache.hkanime.com/img/https://upload.cc/i1/2024/05/29/DuS2aq.png?v1",
                "category": "哆啦A夢系列",
                "description": "大雄與哆啦A夢展開的宇宙冒險。"
            },
            {
                "id": "gh792j79-m3h8-0c23-e560-l9k3j7hi8nm5",
                "title": "哆啦A夢：大雄的宇宙開拓史",
                "author": "藤子·F·不二雄",
                "year": 2009,
                "duration": "1:38:58",
                "thumbnail": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZp138KtLE7JlAweKx187-4wp2CtMTO6WcHw&s",
                "category": "哆啦A夢系列",
                "description": "大雄與哆啦A夢的宇宙探索故事。"
            },
            {
                "id": "ABCD-h8d3-577e-9015-g4f8e2db59cd",
                "title": "龍貓",
                "author": "宮崎駿",
                "year": 1988,
                "duration": "1:26:25",
                "thumbnail": "https://occ-0-8407-1723.1.nflxso.net/dnm/api/v6/E8vDc_W8CLv7-yMQu8KMEC7Rrr8/AAAABQSGPq9p2dCuOIL7P2LfRVk7j1idBqHmm4dFdVL2zIEZEgVLvQXseVRuxcwyxvILIWrdRNgzjiXblfivUnE_o7bN_r7Rj9PSK99m.jpg?r=254",
                "category": "動畫",
                "description": "講述一對姐妹與神秘生物龍貓的奇妙冒險。"
            },
            {
                "id": "cd358f35-i9e4-688f-a126-h5g9f3ec6ae1",
                "title": "哆啦A夢：大雄的月球探測記",
                "author": "藤子·F·不二雄",
                "year": 2019,
                "duration": "1:35:45",
                "thumbnail": "https://ptoho-cache.hkanime.com/img/https://upload.cc/i1/2024/03/26/zPQw4R.jpg",
                "category": "哆啦A夢系列",
                "description": "大雄與朋友們的月球探險故事。"
            },
            {
                "id": "de469g46-j0f5-7990-b237-i6h0g4fd7bf2",
                "title": "哆啦A夢：大雄的新恐龍",
                "author": "藤子·F·不二雄",
                "year": 2020,
                "duration": "1:50:15",
                "thumbnail": "https://ptoho-cache.hkanime.com/img/https://upload.cc/i1/2024/03/26/vNxT9M.jpg",
                "category": "哆啦A夢系列",
                "description": "大雄與恐龍的奇幻冒險。"
            },
            {
                "id": "ef570h57-k1g6-8a01-c348-j7i1h5ge8cg3",
                "title": "哆啦A夢：大雄的宇宙英雄記",
                "author": "藤子·F·不二雄",
                "year": 2015,
                "duration": "1:48:33",
                "thumbnail": "https://ptoho-cache.hkanime.com/img/https://upload.cc/i1/2024/03/26/bKcV5H.jpg",
                "category": "哆啦A夢系列",
                "description": "大雄與哆啦A夢的英雄冒險故事。"
            },
            {
                "id": "fg681i68-l2h7-9b12-d459-k8j2i6hf9dh4",
                "title": "哆啦A夢：大雄的金銀島",
                "author": "藤子·F·不二雄",
                "year": 2018,
                "duration": "1:49:27",
                "thumbnail": "https://ptoho-cache.hkanime.com/img/https://upload.cc/i1/2024/03/26/qWsX7J.jpg",
                "category": "哆啦A夢系列",
                "description": "大雄與朋友們的尋寶冒險。"
            },
            {
                "id": "EFGH-i9e4-688f-a126-h5g9f3ec6ae1",
                "title": "千與千尋",
                "author": "宮崎駿",
                "year": 2001,
                "duration": "2:04:32",
                "thumbnail": "https://hips.hearstapps.com/hmg-prod/images/03-254672-h-1618226784.jpg",
                "category": "動畫",
                "description": "關於一個小女孩在神靈世界的成長故事。"
            },
            {
                "id": "IJKL-j0f5-7990-b237-i6h0g4fd7bf2",
                "title": "魔女宅急便",
                "author": "宮崎駿",
                "year": 1989,
                "duration": "1:43:02",
                "thumbnail": "https://cdn.hk01.com/di/media/images/dw/20201124/407894089766670336158320.jpeg/tOb-_uArGyHOEsYu096GzmrG2P6HWW5rJA3PMiQNzzI?v=w1920",
                "category": "動畫",
                "description": "一位年輕女巫在新城市的冒險。"
            },
            {
                "id": "STUV-u8v2-4h67-j015-q9s8r1pq5ln0",
                "title": "霍爾的移動城堡",
                "author": "宮崎駿",
                "year": 2004,
                "duration": "1:59:09",
                "thumbnail": "https://cdn.hk01.com/di/media/images/dw/20201019/394834556513816576845193.jpeg/tG4R3oQip2-BIwVHfQfx5f-0M2kIHrmqsavUgrGr1II?v=w1920",
                "category": "動畫",
                "description": "一位少女與霍爾的奇幻冒險。"
            },
            {
                "id": "PQRS-v9w3-5i78-k126-r0t9s2qr6mp1",
                "title": "風之谷",
                "author": "宮崎駿",
                "year": 1984,
                "duration": "1:57:02",
                "thumbnail": "https://cdn.hk01.com/di/media/images/dw/20201221/417656576796528640735928.jpeg/3wEnYoSJ8_oR-cBbMEgTPDrTg--JIALJORrkGDka5Bg?v=w1920",
                "category": "動畫",
                "description": "在未來的世界中，少女與邪惡勢力的鬥爭。"
            },
            {
                "id": "7d82ac2b-d577-4ef4-90cf-936cffac9c38",
                "title": "再見螢火蟲",
                "author": "宮崎駿",
                "year": 1988,
                "duration": "1:28:21",
                "thumbnail": "https://image-cdn.hypb.st/https%3A%2F%2Fpopbee.com%2Fimage%2F2018%2F04%2Fgrave-of-the-fireflies-poster-teaser.jpg?q=75&w=800&cbr=1&fit=max",
                "category": "動畫",
                "description": "講述二戰期間兄妹的悲劇故事。"
            },
            {
                "id": "YZAB-n4j9-1d34-f671-m0k4l8jh1fj6",
                "title": "貓之報恩",
                "author": "宮崎駿",
                "year": 2002,
                "duration": "1:15:04",
                "thumbnail": "https://im.marieclaire.com.tw/m800c533h100b0/assets/mc/202405/6642B6947C9071715648148.jpeg",
                "category": "動畫",
                "description": "女孩幫助貓咪的奇幻冒險。"
            },
            {
                "id": "eb18b042-569d-402e-a80a-9e5e8a03b901",
                "title": "借物少女艾莉緹",
                "author": "宮崎駿",
                "year": 2010,
                "duration": "1:34:07",
                "thumbnail": "https://images.now-tv.com/shares/vod_images/vi_vodproduct_desc_t/202011/en_us/original_horizontal2/202011181217403_1440_810",
                "category": "動畫",
                "description": "小女孩與小精靈的友情故事。"
            },
            {
                "id": "MNOP-k1g6-8a01-c348-j7i1h5ge8cg3",
                "title": "天空之城",
                "author": "宮崎駿",
                "year": 1986,
                "duration": "2:04:33",
                "thumbnail": "https://cdn.hk01.com/di/media/images/dw/20201221/417667075189772288958721.jpeg/RDHgbmPRTFliKnLcGQLSXzJ6wLaJn-_LihX2uIoV9rg?v=w1920",
                "category": "動畫",
                "description": "兩個孩子在空中城堡的冒險故事。"
            },
            {
                "id": "UVWX-q3r8-0c23-e560-p9n4m7lk3hi8",
                "title": "百變狸貓",
                "author": "宮崎駿",
                "year": 1994,
                "duration": "1:59:11",
                "thumbnail": "https://image.enjoymovie.net/vMkba3rEDL_Yr2cwtW5zWa3z2w4=/800x468/smart/core/p/bKNV3XYNXj.jpg",
                "category": "動畫",
                "description": "狸貓的變身冒險故事。"
            },
            {
                "id": "WXYZ-r5s9-1e34-g782-n6p5o8mn2ik7",
                "title": "紅豬 - 飛天紅豬俠",
                "author": "宮崎駿",
                "year": 1992,
                "duration": "1:33:19",
                "thumbnail": "https://raw.githubusercontent.com/AAGNGT/RobloxGUI/42323b40c2bed2fe8fa83c94a97e9da209da332f/Picture%20library/145.jpg",
                "category": "動畫",
                "description": "一位飛行豬的冒險故事。"
            },
            {
                "id": "VWXY-s6t0-2f45-h893-o7q6p9no3jl8",
                "title": "側耳傾聽",
                "author": "宮崎駿",
                "year": 1995,
                "duration": "1:50:50",
                "thumbnail": "https://meet.eslite.com/Content/Images/Article/WhisperoftheHeart-m_20210623013457.jpg",
                "category": "動畫",
                "description": "關於追尋夢想與愛情的成長故事。"
            },
            {
                "id": "UVWX-t7u1-3g56-i904-p8r7q0op4km9",
                "title": "幽靈公主",
                "author": "宮崎駿",
                "year": 1997,
                "duration": "2:14:00",
                "thumbnail": "",
                "category": "動畫",
                "description": "少女與鬼魂的戰鬥故事。"
            },
            {
                "id": "hi792j79-n3h8-0c23-e560-l9k3j7hi8nm5",
                "title": "哆啦A夢：大雄的恐龍",
                "author": "藤子·F·不二雄",
                "year": 2006,
                "duration": "1:46:47",
                "thumbnail": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuNG-xSR9k7dnwgCiBWy_LXVmpIaGbzDiTZw&s",
                "category": "哆啦A夢系列",
                "description": "大雄的恐龍冒險故事。"
            },
            {
                "id": "doraemon-museum-2024",
                "title": "哆啦A夢：大雄的秘密道具博物館",
                "author": "藤子·F·不二雄",
                "year": 2013,
                "duration": "1:39:29",
                "thumbnail": "https://chinesedora.com/database/wp-content/uploads/2013/03/cut-1.jpg",
                "category": "哆啦A夢系列",
                "description": "講述大雄與哆啦A夢的冒險之旅。"
            },
            {
                "id": "guruguru-series",
                "title": "咕嚕咕嚕魔法陣",
                "author": "衛藤ヒロユキ",
                "year": 2017,
                "duration": "全24集",
                "thumbnail": "https://static.acgsecrets.hk/img/84/842282a69b1ca0025cf03aee8b49498c/f01d50db29a801e9934ae47b72d0e82cd85f6057ec7beb6420080cdc349b13e8.png",
                "category": "動畫",
                "description": "一個關於魔法與冒險的故事。"
            },
            {
                "id": "doraemon-wonderland-2024",
                "title": "哆啦A夢：新大雄的大魔境",
                "author": "藤子·F·不二雄",
                "year": 2014,
                "duration": "1:44:42",
                "thumbnail": "https://img.tvb.com/mytvs/poster/1399/h_139888_v2_o.jpg",
                "category": "哆啦A夢系列",
                "description": "大雄和朋友們的夢幻冒險。"
            },
            {
                "id": "assassination-classroom-s1",
                "title": "暗殺教室 第一季",
                "author": "松井優征",
                "year": 2015,
                "duration": "全22集",
                "thumbnail": "https://images.now-tv.com/shares/vod_images/vi_voddrama_series_desc_t/202407/zh_tw/original_horizontal_2/s202407110180825",
                "category": "動畫",
                "description": "關於一名外星人老師與學生的暗殺故事。"
            },
            {
                "id": "assassination-classroom-s2",
                "title": "暗殺教室 第二季",
                "author": "松井優征",
                "year": 2016,
                "duration": "全25集",
                "thumbnail": "https://megapx-assets.dcard.tw/images/261410a4-61a2-4d97-9eca-44b5336772b7/full.jpeg",
                "category": "動畫",
                "description": "延續第一季的故事，學生們的成長與挑戰。"
            },
            {
                "id": "Haruka Chisuga",
                "title": "殺戮的天使",
                "author": "束くだん",
                "year": 2018,
                "duration": "全16集",
                "thumbnail": "https://github.com/AAGNGT/RobloxGUI/blob/main/Picture%20library/Haruka%20Chisuga.png?raw=true",
                "category": "動畫",
                "description": "一名少女與殺戮天使的生死鬥爭。"
            },
            {
                "id": "Guilty Crown",
                "title": "罪惡王冠",
                "author": "束くだん",
                "year": 2011,
                "duration": "全16集",
                "thumbnail": "https://img-baofun.zhhainiao.com/fs/d0a03ce35b939d5ee9c6f3b3c8a422d4.jpg",
                "category": "動畫",
                "description": "一個關於反抗與選擇的故事。"
            }
    ],

    // 獲取所有視頻
    getAllVideos() {
        return this.videos;
    },

    // 根據ID獲取視頻
    getVideoById(id) {
        return this.videos.find(video => video.id === id);
    },

    // 根據類別獲取視頻
    getVideosByCategory(category) {
        return this.videos.filter(video => video.category === category);
    },

    // 根據作者獲取視頻
    getVideosByAuthor(author) {
        return this.videos.filter(video => video.author === author);
    },

    // 搜索視頻
    searchVideos(query) {
        query = query.toLowerCase();
        return {
            titles: this.videos.filter(v => v.title.toLowerCase().includes(query)),
            authors: this.videos.filter(v => v.author.toLowerCase().includes(query)),
            years: this.videos.filter(v => v.year.toString().includes(query)),
            categories: this.videos.filter(v => v.category.toLowerCase().includes(query)),
            descriptions: this.videos.filter(v => v.description.toLowerCase().includes(query))
        };
    }
};
