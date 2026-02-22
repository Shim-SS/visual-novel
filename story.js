// ===== ストーリーデータ =====
// BLビジュアルノベル「蒼穹のキスマーク ～禁断の恋～」

const STORY = {
    // ===== プロローグ =====
    prologue_1: {
        bg: 'classroom',
        characters: [],
        speaker: null,
        text: '四月——。桜が舞い散る季節。俺、蒼井海斗は、この学園の生徒会長として新学期を迎えていた。',
        next: 'prologue_2'
    },
    prologue_2: {
        bg: 'classroom',
        characters: [],
        speaker: null,
        text: '完璧であること。それが俺に課せられた使命だと、ずっと思っていた。',
        next: 'prologue_3'
    },
    prologue_3: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: 'kaito',
        text: '「今日も予定通り……か」',
        next: 'prologue_4'
    },
    prologue_4: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: null,
        text: 'スケジュール帳を確認しながら、教室の窓から外を見た。散りゆく桜の花びらが、春風に踊っている。',
        next: 'prologue_5'
    },
    prologue_5: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'takumi',
        text: '「おはよう、海斗。今日も朝から真面目だな」',
        next: 'prologue_6'
    },
    prologue_6: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'kaito',
        text: '「ああ、拓海。おはよう。今日は転校生が来るらしいからな」',
        next: 'prologue_7'
    },
    prologue_7: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'takumi',
        text: '「へえ、この時期に転校生か。珍しいな」',
        next: 'prologue_8'
    },
    prologue_8: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'right', expression: 'normal' }],
        speaker: null,
        text: '神崎拓海——俺の幼馴染で、唯一素の自分を見せられる相手。いつも穏やかな笑顔を浮かべている、クラスの太陽みたいな奴だ。',
        next: 'prologue_9'
    },
    prologue_9: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }],
        speaker: null,
        text: 'その時、教室のドアが勢いよく開いた。',
        next: 'prologue_10'
    },
    prologue_10: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'ren',
        text: '「は、初めまして！　緋色蓮です！　よ、よろしくお願いします……！」',
        next: 'prologue_11'
    },
    prologue_11: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '柔らかそうな茶色い髪。琥珀色の大きな瞳。\n緊張しているのか、頬が薄く赤く染まっている。',
        next: 'prologue_12'
    },
    prologue_12: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '——目が合った、その瞬間。\n胸の奥で、何かが小さく跳ねた気がした。',
        next: 'prologue_13'
    },
    prologue_13: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'kaito',
        text: '「……っ」',
        next: 'prologue_14'
    },
    prologue_14: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: null,
        text: '何を動揺しているんだ、俺は。ただの転校生じゃないか。\nそう自分に言い聞かせて、感情を押し殺す。',
        next: 'chapter1_1'
    },

    // ===== 第一章：邂逅 =====
    chapter1_1: {
        bg: 'classroom',
        chapter: '第一章　邂逅',
        characters: [],
        speaker: null,
        text: '——放課後。生徒会室にて。',
        next: 'chapter1_2'
    },
    chapter1_2: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: 'kaito',
        text: '「新入生の歓迎会の準備、進めなければ……」',
        next: 'chapter1_3'
    },
    chapter1_3: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'surprised' }],
        speaker: 'ren',
        text: '「あ、あの……すみません！　ここ、生徒会室ですよね？」',
        next: 'chapter1_4'
    },
    chapter1_4: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: 'ren',
        text: '「先生に、学校案内をしてもらえるって言われて……」',
        next: 'chapter1_5'
    },
    chapter1_5: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: 'kaito',
        text: '「……聞いていないが」',
        next: 'chapter1_6'
    },
    chapter1_6: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'sad' }],
        speaker: 'ren',
        text: '「そ、そうですか……ごめんなさい、邪魔しちゃいましたね……」',
        next: 'choice_1'
    },

    // ===== 最初の選択肢 =====
    choice_1: {
        type: 'choice',
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'sad' }],
        choices: [
            { text: '「待て。俺が案内してやる」', next: 'route_ren_1', affection: { ren: 3 } },
            { text: '「忙しいから、他を当たってくれ」', next: 'route_cold_1', affection: { ren: -1 } },
            { text: '「拓海に頼んでみたらどうだ」', next: 'route_takumi_1', affection: { takumi: 2 } }
        ]
    },

    // ===== 蓮ルート =====
    route_ren_1: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'surprised' }],
        speaker: 'ren',
        text: '「え……いいんですか？」',
        next: 'route_ren_2'
    },
    route_ren_2: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'kaito',
        text: '「生徒会長の務めだ。……それだけだ」',
        next: 'route_ren_3'
    },
    route_ren_3: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'ren',
        text: '「ありがとうございます……！　蒼井先輩！」',
        next: 'route_ren_4'
    },
    route_ren_4: {
        bg: 'park',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: null,
        text: '学校中を歩きながら、蓮はあちこちに目を輝かせていた。\nまるで子犬のような純粋さに、思わず胸が温かくなる。',
        next: 'route_ren_5'
    },
    route_ren_5: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'ren',
        text: '「わあ……屋上、こんなに綺麗な景色が見えるんですね！」',
        next: 'route_ren_6'
    },
    route_ren_6: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'kaito',
        text: '「ああ……ここは俺のお気に入りの場所だ」',
        next: 'route_ren_7'
    },
    route_ren_7: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: 'ren',
        text: '「お気に入りの場所を教えてくれたんですか？　嬉しい……」',
        next: 'route_ren_8'
    },
    route_ren_8: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '夕日に照らされた蓮の横顔を見つめてしまう。\n風に揺れる柔らかな髪、薄く色づいた頬——',
        next: 'route_ren_9'
    },
    route_ren_9: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'normal' }],
        speaker: 'kaito',
        text: '（……だめだ。こんな感情、認めるわけにはいかない）',
        next: 'choice_2_ren'
    },

    // ===== 蓮ルート 選択肢2 =====
    choice_2_ren: {
        type: 'choice',
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'smile' }],
        choices: [
            { text: '蓮の髪に付いた花びらを取ってやる', next: 'ren_intimate_1', affection: { ren: 5 } },
            { text: '距離を保ったまま話を続ける', next: 'ren_normal_1', affection: { ren: 1 } }
        ]
    },

    ren_intimate_1: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'ren', position: 'right', expression: 'surprised' }],
        speaker: 'kaito',
        text: '「……動くな」',
        next: 'ren_intimate_2'
    },
    ren_intimate_2: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '手を伸ばし、蓮の髪に付いた桜の花びらをそっと取る。\n指先が、柔らかな髪に触れた。',
        next: 'ren_intimate_3'
    },
    ren_intimate_3: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: 'ren',
        text: '「せ、先輩……近い、です……」',
        next: 'ren_intimate_4'
    },
    ren_intimate_4: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '至近距離で見つめ合う。\n蓮の琥珀色の瞳が、夕日を映して金色に輝いている。',
        next: 'ren_intimate_5'
    },
    ren_intimate_5: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: 'kaito',
        text: '「……すまない」',
        next: 'ren_intimate_6'
    },
    ren_intimate_6: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '慌てて手を引っ込めた。心臓がうるさいほど鳴っている。\nこいつの前だと、いつもの冷静さが保てない——',
        next: 'chapter2_start'
    },

    ren_normal_1: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'kaito',
        text: '「前の学校はどんなところだったんだ？」',
        next: 'ren_normal_2'
    },
    ren_normal_2: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'sad' }],
        speaker: 'ren',
        text: '「……あまり、いい思い出はないんです」',
        next: 'ren_normal_3'
    },
    ren_normal_3: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'ren',
        text: '「でも、ここは……先輩がいるから、きっと大丈夫です」',
        next: 'chapter2_start'
    },

    // ===== 冷たいルート =====
    route_cold_1: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'sad' }],
        speaker: 'ren',
        text: '「あ……はい、すみませんでした……」',
        next: 'route_cold_2'
    },
    route_cold_2: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: null,
        text: '蓮が悲しそうな顔で去っていく背中を見て、\n胸の奥がチクリと痛んだ。',
        next: 'route_cold_3'
    },
    route_cold_3: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: 'kaito',
        text: '（……なぜ、こんなに後ろめたい気持ちになるんだ）',
        next: 'chapter2_start'
    },

    // ===== 拓海ルート =====
    route_takumi_1: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'takumi',
        text: '「お？　俺でよければ喜んで案内するよ！」',
        next: 'route_takumi_2'
    },
    route_takumi_2: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'takumi',
        text: '「海斗はいつも忙しいからな。俺に任せろ」',
        next: 'route_takumi_3'
    },
    route_takumi_3: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'center', expression: 'normal' }],
        speaker: null,
        text: '拓海が蓮を連れて出ていった。\n……なぜか、胸の奥にもやもやとした感情が渦巻く。',
        next: 'route_takumi_4'
    },
    route_takumi_4: {
        bg: 'classroom',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: 'kaito',
        text: '（拓海と蓮……か。別に、気になるわけじゃない）',
        next: 'chapter2_start'
    },

    // ===== 第二章 =====
    chapter2_start: {
        bg: 'sakura',
        chapter: '第二章　揺れる想い',
        characters: [],
        speaker: null,
        text: 'それから数週間が過ぎた。蓮は自然とクラスに溶け込み、\nいつの間にか、俺の日常の一部になっていた。',
        next: 'chapter2_1'
    },
    chapter2_1: {
        bg: 'cafe',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'ren',
        text: '「先輩！　この前教えてもらったカフェ、すごく良かったです！」',
        next: 'chapter2_2'
    },
    chapter2_2: {
        bg: 'cafe',
        characters: [{ id: 'kaito', position: 'left', expression: 'smile' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'kaito',
        text: '「そうか。それは良かった」',
        next: 'chapter2_3'
    },
    chapter2_3: {
        bg: 'cafe',
        characters: [{ id: 'kaito', position: 'left', expression: 'smile' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: null,
        text: '自分でも驚くほど自然に笑っていることに気づく。\n蓮といると、「完璧な生徒会長」の仮面を外せる気がした。',
        next: 'chapter2_4'
    },
    chapter2_4: {
        bg: 'cafe',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'ren', position: 'right', expression: 'smile' }, { id: 'takumi', position: 'center', expression: 'normal' }],
        speaker: 'takumi',
        text: '「お、二人ともこんなところにいたのか」',
        next: 'chapter2_5'
    },
    chapter2_5: {
        bg: 'cafe',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'center', expression: 'jealous' }],
        speaker: null,
        text: '拓海は笑顔だったが、その目の奥に微かな陰りが見えた気がした。',
        next: 'chapter2_6'
    },
    chapter2_6: {
        bg: 'cafe',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'center', expression: 'smile' }],
        speaker: 'takumi',
        text: '「最近、海斗と蓮、仲良いよな。なんか嫉妬しちゃうよ」',
        next: 'chapter2_7'
    },
    chapter2_7: {
        bg: 'cafe',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'takumi', position: 'center', expression: 'smile' }],
        speaker: 'kaito',
        text: '「べ、別に仲良くなんか……」',
        next: 'chapter2_8'
    },
    chapter2_8: {
        bg: 'cafe',
        characters: [{ id: 'takumi', position: 'center', expression: 'hurt' }],
        speaker: 'takumi',
        text: '「……冗談だよ。気にするなって」',
        next: 'chapter2_9'
    },
    chapter2_9: {
        bg: 'cafe',
        characters: [{ id: 'takumi', position: 'center', expression: 'hurt' }],
        speaker: null,
        text: '拓海は笑っていたが、その笑顔がどこか痛々しく見えた。\n幼馴染として長い時間を過ごしてきたからこそ、気づいてしまう——',
        next: 'chapter2_10'
    },
    chapter2_10: {
        bg: 'cafe',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: null,
        text: '拓海が、俺に特別な感情を抱いていること。\nそして、その感情に応えられない自分の罪深さを。',
        next: 'choice_3'
    },

    // ===== 重要な選択肢 =====
    choice_3: {
        type: 'choice',
        bg: 'night-room',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        choices: [
            { text: '蓮への気持ちを認める', next: 'ren_route_ch3', affection: { ren: 5 } },
            { text: '拓海の想いに向き合う', next: 'takumi_route_ch3', affection: { takumi: 5 } },
            { text: 'どちらの気持ちにも蓋をする', next: 'alone_route', affection: {} }
        ]
    },

    // ===== 蓮ルート第三章 =====
    ren_route_ch3: {
        bg: 'night-room',
        chapter: '第三章　告白',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: null,
        text: '——俺は、蓮のことが好きだ。\n男として。同性として。この気持ちは、もう止められない。',
        next: 'ren_ch3_1'
    },
    ren_ch3_1: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'normal' }],
        speaker: 'kaito',
        text: '「蓮、話がある」',
        next: 'ren_ch3_2'
    },
    ren_ch3_2: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'ren', position: 'right', expression: 'surprised' }],
        speaker: 'ren',
        text: '「は、はい……？　先輩、なんだか怖い顔してますよ……」',
        next: 'ren_ch3_3'
    },
    ren_ch3_3: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'surprised' }],
        speaker: 'kaito',
        text: '「俺は……お前のことが好きだ。男として、お前を——」',
        next: 'ren_ch3_4'
    },
    ren_ch3_4: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '沈黙が流れる。夕暮れの風が、二人の間を吹き抜けた。',
        next: 'ren_ch3_5'
    },
    ren_ch3_5: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: 'ren',
        text: '「先輩……わたしも、ずっと……ずっと好きでした……」',
        next: 'ren_ch3_6'
    },
    ren_ch3_6: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '蓮の目から涙がこぼれた。それは嬉し涙だった。',
        next: 'ren_ch3_cg'
    },
    ren_ch3_cg: {
        bg: 'rooftop',
        cg: 'rooftop_kiss',
        characters: [],
        speaker: null,
        text: '夕焼けに染まる屋上で、二人の影が重なった。\n初めてのキスは、桜の花びらの味がした——',
        next: 'ren_ending'
    },

    // ===== 蓮エンディング =====
    ren_ending: {
        bg: 'sakura',
        chapter: 'エンディング A ～蒼穹に咲く恋～',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: null,
        text: '「禁断」だと思っていた恋は、最も美しい形で花開いた。',
        next: 'ren_ending_2'
    },
    ren_ending_2: {
        bg: 'sakura',
        characters: [{ id: 'kaito', position: 'left', expression: 'smile' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'ren',
        text: '「先輩……もう、名前で呼んでくださいよ」',
        next: 'ren_ending_3'
    },
    ren_ending_3: {
        bg: 'sakura',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'ren', position: 'right', expression: 'blush' }],
        speaker: 'kaito',
        text: '「……蓮」',
        next: 'ren_ending_4'
    },
    ren_ending_4: {
        bg: 'sakura',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'ren', position: 'right', expression: 'smile' }],
        speaker: 'ren',
        text: '「海斗さん……えへへ」',
        next: 'ren_ending_5'
    },
    ren_ending_5: {
        bg: 'sakura',
        cg: 'sakura_confession',
        characters: [],
        speaker: null,
        text: '桜の木の下で繋いだ手。\nこの温もりを、二度と離さない。\n\n——Fin.——\n\n【蓮ルートクリア】',
        next: null,
        ending: 'ren_ending'
    },

    // ===== 拓海ルート第三章 =====
    takumi_route_ch3: {
        bg: 'night-room',
        chapter: '第三章　幼馴染の秘密',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: null,
        text: '拓海の気持ちに、ちゃんと向き合わなければ。\n長い間、見て見ぬふりをしてきた——あいつの想いに。',
        next: 'takumi_ch3_1'
    },
    takumi_ch3_1: {
        bg: 'park',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'kaito',
        text: '「拓海、少し歩かないか」',
        next: 'takumi_ch3_2'
    },
    takumi_ch3_2: {
        bg: 'park',
        characters: [{ id: 'kaito', position: 'left', expression: 'normal' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'takumi',
        text: '「おっ、珍しいな。海斗から誘ってくれるなんて」',
        next: 'takumi_ch3_3'
    },
    takumi_ch3_3: {
        bg: 'park',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'takumi', position: 'right', expression: 'normal' }],
        speaker: 'kaito',
        text: '「拓海……お前、俺のことが好きだろう」',
        next: 'takumi_ch3_4'
    },
    takumi_ch3_4: {
        bg: 'park',
        characters: [{ id: 'kaito', position: 'left', expression: 'serious' }, { id: 'takumi', position: 'right', expression: 'blush' }],
        speaker: 'takumi',
        text: '「……っ！　なん、で……」',
        next: 'takumi_ch3_5'
    },
    takumi_ch3_5: {
        bg: 'park',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'takumi', position: 'right', expression: 'hurt' }],
        speaker: 'takumi',
        text: '「バレてた……か。ずっと、隠してたつもりだったんだけどな……」',
        next: 'takumi_ch3_6'
    },
    takumi_ch3_6: {
        bg: 'park',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'takumi', position: 'right', expression: 'hurt' }],
        speaker: 'takumi',
        text: '「小学校の時からずっと……お前のことが好きだった。でも、友達でいられるだけで十分だって——」',
        next: 'takumi_ch3_7'
    },
    takumi_ch3_7: {
        bg: 'park',
        characters: [{ id: 'kaito', position: 'left', expression: 'blush' }, { id: 'takumi', position: 'right', expression: 'blush' }],
        speaker: 'kaito',
        text: '「俺も……お前の気持ちに応えたい。拓海じゃなきゃ、だめなんだ」',
        next: 'takumi_ch3_cg'
    },
    takumi_ch3_cg: {
        bg: 'night-room',
        cg: 'night_embrace',
        characters: [],
        speaker: null,
        text: '月明かりの中、二人は固く抱き合った。\n長い年月の想いが、やっと一つになった瞬間だった——',
        next: 'takumi_ending'
    },

    // ===== 拓海エンディング =====
    takumi_ending: {
        bg: 'sakura',
        chapter: 'エンディング B ～月下の約束～',
        characters: [{ id: 'kaito', position: 'left', expression: 'smile' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'takumi',
        text: '「海斗、来年も一緒に桜を見ような」',
        next: 'takumi_ending_2'
    },
    takumi_ending_2: {
        bg: 'sakura',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'takumi', position: 'right', expression: 'smile' }],
        speaker: 'kaito',
        text: '「ああ……来年も、再来年も、ずっと」',
        next: 'takumi_ending_3'
    },
    takumi_ending_3: {
        bg: 'sakura',
        characters: [{ id: 'kaito', position: 'left', expression: 'tender' }, { id: 'takumi', position: 'right', expression: 'blush' }],
        speaker: null,
        text: '幼馴染から恋人へ。\n長い年月をかけて育んだ想いは、\n何よりも深く、何よりも温かかった。\n\n——Fin.——\n\n【拓海ルートクリア】',
        next: null,
        ending: 'takumi_ending'
    },

    // ===== 孤独ルート =====
    alone_route: {
        bg: 'night-room',
        chapter: '第三章　仮面の裏側',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: null,
        text: '誰も傷つけたくない。だから、この想いは胸の奥に閉じ込める。\nそれが、完璧な生徒会長・蒼井海斗のあるべき姿だ。',
        next: 'alone_2'
    },
    alone_2: {
        bg: 'night-room',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: 'kaito',
        text: '（一人でいい。一人で……いいんだ）',
        next: 'alone_3'
    },
    alone_3: {
        bg: 'rooftop',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: null,
        text: '一人きりの屋上で、沈む夕日を眺める。\n隣にいるべき温もりの不在が、胸を締め付けた。',
        next: 'alone_ending'
    },
    alone_ending: {
        bg: 'rooftop',
        chapter: 'エンディング C ～独りの空～',
        characters: [{ id: 'kaito', position: 'center', expression: 'serious' }],
        speaker: null,
        text: '完璧であること——その仮面の裏で、\n蒼井海斗は今日も一人、空を見上げていた。\n\nいつか、この仮面を外せる日が来るのだろうか。\n\n——Fin.——\n\n【孤独ルートクリア】\n※他の選択肢で別のエンディングが見られます',
        next: null,
        ending: 'alone_ending'
    }
};
