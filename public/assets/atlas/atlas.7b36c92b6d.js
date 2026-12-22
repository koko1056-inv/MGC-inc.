(() => {
const DATA = {"projects":[{"id":"mansion","status":"open","kind":"open","rarity":"legendary","rank":0,"ic":[0,0],"hero":"media/mansion.jpg","heroS":"media/mansion-s.jpg","card":"media/mansion-s.jpg","open":{"url":"https://mgc-mansion-build.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"マンション施工シミュレーター","tagline":"工程表を入れると、建物が立ち上がっていく","description":"工程表を読み込むと、鉄筋コンクリートのマンションが着工から竣工まで3Dで組み上がります。揚重の重なり、休工日、業者の手配もれを、着工前に見つけられます。","howItWorks":["サンプルの工程表を選びます","再生して、日ごとの現場を3Dで見ます","問題の印を押すと、理由と直し方が出ます"]},"en":{"title":"Apartment build simulator","tagline":"Load a schedule and watch the building go up","description":"Load a construction schedule and a concrete apartment block rises in 3D from groundbreaking to handover. Crane clashes, non-working days and unassigned trades show up before work starts.","howItWorks":["Pick a sample schedule","Play it and watch the site day by day","Select a problem marker to see why and how to fix it"]},"title2":{"ja":"マンション施工シミュレーター","en":"Apartment build simulator"},"tagline2":{"ja":"工程表を入れると、建物が立ち上がっていく","en":"Load a schedule and watch the building go up"}},{"id":"timber","status":"open","kind":"open","rarity":"epic","rank":1,"ic":[0,1],"hero":"media/timber.jpg","heroS":"media/timber-s.jpg","card":"media/timber-s.jpg","open":{"url":"https://mgc-timber-build.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"木造3階建ての建方","tagline":"パネルの搬入から据付までを1日ずつ","description":"木造の共同住宅が、足場、壁パネル、屋根の順に組み上がります。トラック、クレーン、職人の動きまで再生します。","howItWorks":["工程表を選びます","日付を送って、組み上がりを見ます"]},"en":{"title":"Three-storey timber build","tagline":"From panel delivery to placement, day by day","description":"A timber housing block goes up in order: scaffolding, wall panels, roof. Trucks, cranes and crews all move.","howItWorks":["Pick a schedule","Step through the days"]},"title2":{"ja":"木造3階建ての建方","en":"Three-storey timber build"},"tagline2":{"ja":"パネルの搬入から据付までを1日ずつ","en":"From panel delivery to placement, day by day"}},{"id":"store-plan","status":"open","kind":"open","rarity":"epic","rank":2,"ic":[0,2],"hero":"media/store-plan.jpg","heroS":"media/store-plan-s.jpg","card":"media/store-plan-s.jpg","open":{"url":"https://mgc-ramen-zumen-studio.mgcinc-taiga.chatgpt.site","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"店舗の図面スタジオ","tagline":"広さと席数から、平面図と3Dができる","description":"広さと希望の席数を入れると、飲食店の平面図の候補が並びます。壁や席を動かすと寸法と席数が変わり、3Dでも確認できます。","howItWorks":["広さと席数を入れます","候補を選び、席や壁を動かします","3Dに切り替えて確認します"]},"en":{"title":"Shop floor plan studio","tagline":"A plan and 3D view from size and seat count","description":"Enter the floor area and seats you want and compare restaurant layouts. Move walls or seats and the dimensions update, in plan and in 3D.","howItWorks":["Enter area and seats","Choose a layout and move things around","Switch to 3D"]},"title2":{"ja":"店舗の図面スタジオ","en":"Shop floor plan studio"},"tagline2":{"ja":"広さと席数から、平面図と3Dができる","en":"A plan and 3D view from size and seat count"}},{"id":"floorplan-3d","status":"open","kind":"open","rarity":"rare","rank":3,"ic":[0,3],"hero":"media/floorplan-3d.jpg","heroS":"media/floorplan-3d-s.jpg","card":"media/floorplan-3d-s.jpg","open":{"url":"https://mgc-plan-3d.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"平面図から3Dの住まい","tagline":"1枚の図面が、歩ける家になる","description":"平面図の画像から壁、ドア、階段を読み取り、3Dの住まいに起こします。階ごとの表示や骨組みの確認もできます。","howItWorks":["サンプルの平面図を選びます","3Dになった家を、階ごとに見ます"]},"en":{"title":"Floor plan to 3D home","tagline":"One drawing becomes a house you can walk","description":"Walls, doors and stairs are read from a plan image and turned into a 3D home, floor by floor.","howItWorks":["Pick a sample plan","Look around the 3D home"]},"title2":{"ja":"平面図から3Dの住まい","en":"Floor plan to 3D home"},"tagline2":{"ja":"1枚の図面が、歩ける家になる","en":"One drawing becomes a house you can walk"}},{"id":"airflow","status":"open","kind":"open","rarity":"legendary","rank":4,"ic":[0,4],"hero":"media/airflow.jpg","heroS":"media/airflow-s.jpg","card":"media/airflow-s.jpg","open":{"url":"https://airflow-sim-demo.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"空気の行方","tagline":"ビル風も、部屋の換気も、目で見える","description":"超高層ビルの足元の風から、部屋の換気まで、空気の流れを立体で見られます。風速と風向きを変えると、流れがその場で変わります。建物は公開データを使っています。","howItWorks":["建物を選びます","風速と風向きを動かします","断面や圧力に切り替えます"]},"en":{"title":"Where the air goes","tagline":"See the wind between towers and inside rooms","description":"Air flow in 3D, from gusts at the foot of skyscrapers to ventilation in a room. Change wind speed or direction and the flow responds. Buildings come from open data.","howItWorks":["Choose a building","Change wind speed and direction","Switch to section or pressure view"]},"title2":{"ja":"空気の行方","en":"Where the air goes"},"tagline2":{"ja":"ビル風も、部屋の換気も、目で見える","en":"See the wind between towers and inside rooms"}},{"id":"moshitel","status":"open","kind":"open","rarity":"legendary","rank":5,"ic":[0,5],"hero":"media/moshitel.jpg","heroS":"media/moshitel-s.jpg","card":"media/moshitel-s.jpg","open":{"url":"https://moshitel.mgc-global01.com/5","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"MOSHITEL AI電話受付","tagline":"出られない電話に、AIが出る","description":"営業時間外や接客中の電話にAIが出て、用件を聞き取り、要約して知らせます。登録なしで、そのまま試せます。","howItWorks":["お店の種類を選びます","AIと話します","要約が届きます"]},"en":{"title":"MOSHITEL AI phone reception","tagline":"AI answers the calls you cannot","description":"AI picks up after hours or while you are with a customer, takes the message and sends a summary. Try it without signing up.","howItWorks":["Choose a type of shop","Talk to the AI","Get the summary"]},"title2":{"ja":"MOSHITEL AI電話受付","en":"MOSHITEL AI phone reception"},"tagline2":{"ja":"出られない電話に、AIが出る","en":"AI answers the calls you cannot"}},{"id":"field-voice","status":"open","kind":"open","rarity":"legendary","rank":6,"ic":[0,6],"hero":"media/field-voice.jpg","heroS":"media/field-voice-s.jpg","card":"media/field-voice-s.jpg","open":{"url":"https://mgc-field-voice.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"農業機械の整備アシスタント","tagline":"手がふさがっていても、声で聞ける","description":"整備で困ったことを声で伝えると、声で答えながら、説明書の手順と図を画面に出します。文字でも聞けます。機械も説明書も、公開用に作った架空のものです。","howItWorks":["「話す」を押して、困っていることを話します","答えと一緒に、手順と図が出ます"]},"en":{"title":"Farm machine service assistant","tagline":"Ask by voice when your hands are full","description":"Say what is wrong and it answers aloud while opening the right steps and figure in the manual. You can also type. The machine and manual are fictional, made for this demo.","howItWorks":["Press talk and say what is wrong","Get the answer with the steps and figure"]},"title2":{"ja":"農業機械の整備アシスタント","en":"Farm machine service assistant"},"tagline2":{"ja":"手がふさがっていても、声で聞ける","en":"Ask by voice when your hands are full"}},{"id":"interpreter","status":"open","kind":"open","rarity":"rare","rank":7,"ic":[0,7],"hero":"media/interpreter.jpg","heroS":"media/interpreter-s.jpg","card":"media/interpreter-s.jpg","open":{"url":"https://mgc-interpreter.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"同時通訳","tagline":"相手が話している間に、訳が進む","description":"会議や通話の声を聞きながら、話し終わりを待たずに訳します。文字と音声の両方で出ます。1回5分まで使えます。","howItWorks":["自分と相手の言語を選びます","開始を押して話します"]},"en":{"title":"Simultaneous interpreter","tagline":"Translates while the other person is talking","description":"Listens to a meeting or call and translates without waiting for the end of the sentence, as text and voice. Five minutes at a time.","howItWorks":["Choose both languages","Press start and talk"]},"title2":{"ja":"同時通訳","en":"Simultaneous interpreter"},"tagline2":{"ja":"相手が話している間に、訳が進む","en":"Translates while the other person is talking"}},{"id":"warehouse","status":"open","kind":"open","rarity":"epic","rank":8,"ic":[0,8],"hero":"media/warehouse.jpg","heroS":"media/warehouse-s.jpg","card":"media/warehouse-s.jpg","open":{"url":"https://mgc-warehouse.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"全国の倉庫を見渡す","tagline":"地図から倉庫の中まで、つながって見える","description":"全国の地図から一つの倉庫へ入り、設備や車両の記録を、文字で質問して呼び出せます。数字はすべて架空です。","howItWorks":["地図から倉庫を選びます","設備を押すか、文字で質問します"]},"en":{"title":"Every warehouse at a glance","tagline":"From the map straight into the building","description":"Go from a national map into one warehouse and ask for equipment and vehicle records by typing. All figures are fictional.","howItWorks":["Choose a warehouse on the map","Select equipment or ask aloud"]},"title2":{"ja":"全国の倉庫を見渡す","en":"Every warehouse at a glance"},"tagline2":{"ja":"地図から倉庫の中まで、つながって見える","en":"From the map straight into the building"}},{"id":"handling-robot","status":"open","kind":"open","rarity":"rare","rank":9,"ic":[0,9],"hero":"media/handling-robot.jpg","heroS":"media/handling-robot-s.jpg","card":"media/handling-robot-s.jpg","open":{"url":"https://mgc-handling-robot.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"荷さばきロボット","tagline":"箱をつかみ、開け、片づけるまで","description":"人型ロボットが箱を受け取り、開梱し、段ボールを片づけるまでを、動きのつながったシミュレーションで見られます。","howItWorks":["再生して、作業を通しで見ます","視点を動かします"]},"en":{"title":"Handling robot","tagline":"Picks up, opens and clears the boxes","description":"A humanoid robot receives boxes, unpacks them and clears the cardboard in one continuous simulation.","howItWorks":["Play the full cycle","Move the camera"]},"title2":{"ja":"荷さばきロボット","en":"Handling robot"},"tagline2":{"ja":"箱をつかみ、開け、片づけるまで","en":"Picks up, opens and clears the boxes"}},{"id":"supply-map","status":"open","kind":"open","rarity":"epic","rank":10,"ic":[0,10],"hero":"media/supply-map.jpg","heroS":"media/supply-map-s.jpg","card":"media/supply-map-s.jpg","open":{"url":"https://mgc-supply-map.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"資源が届くまでの世界地図","tagline":"鉱山から工場まで、止まった場所がわかる","description":"鉱山、港、倉庫、工場を世界地図でつなぎ、一か所が止まったときに、どの注文が遅れるかをたどれます。数量はすべて架空です。","howItWorks":["止まった拠点を選びます","影響する注文と、別の経路を比べます"]},"en":{"title":"World map of supply","tagline":"See where it stopped, from mine to factory","description":"Mines, ports, warehouses and factories linked on a world map. When one stops, trace which orders slip. All quantities are fictional.","howItWorks":["Select a stopped site","Compare affected orders and other routes"]},"title2":{"ja":"資源が届くまでの世界地図","en":"World map of supply"},"tagline2":{"ja":"鉱山から工場まで、止まった場所がわかる","en":"See where it stopped, from mine to factory"}},{"id":"joint-lab","status":"open","kind":"open","rarity":"rare","rank":11,"ic":[0,11],"hero":"media/joint-lab.jpg","heroS":"media/joint-lab-s.jpg","card":"media/joint-lab-s.jpg","open":{"url":"https://mgc-joint-lab.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"レール継目の3Dラボ","tagline":"ボルト1本の働きを、分解して見る","description":"レールの継目を回し、分解し、列車が通るときの動きを見られます。","howItWorks":["部品を選びます","分解して、働きを見ます"]},"en":{"title":"Rail joint 3D lab","tagline":"Take it apart and see what one bolt does","description":"Turn a rail joint around, take it apart and watch it as a train passes.","howItWorks":["Select a part","Explode the view"]},"title2":{"ja":"レール継目の3Dラボ","en":"Rail joint 3D lab"},"tagline2":{"ja":"ボルト1本の働きを、分解して見る","en":"Take it apart and see what one bolt does"}},{"id":"product-globe","status":"show","kind":"show","rarity":"epic","rank":12,"ic":[0,12],"hero":"media/product-globe.jpg","heroS":"media/product-globe-s.jpg","card":"media/product-globe-s.jpg","open":null,"ja":{"title":"世界の新商品を見つける地球儀","tagline":"25万件を超える商品を、地図から探す","description":"世界中の新しい商品を集め、国や分野で絞り込める社内用の地球儀です。日本で売れそうな商品を探すために使っています。画面だけを公開しています。","howItWorks":["世界の商品情報を毎日集めます","国や分野で絞り込みます","合いそうな作り手に連絡します"]},"en":{"title":"Globe of new products","tagline":"Search over 250,000 products from a map","description":"An in-house globe that gathers new products worldwide, filtered by country and category. We use it to find products for Japan. Screens only.","howItWorks":["Collects product data daily","Filters by country and category","We contact the makers that fit"]},"title2":{"ja":"世界の新商品を見つける地球儀","en":"Globe of new products"},"tagline2":{"ja":"25万件を超える商品を、地図から探す","en":"Search over 250,000 products from a map"}},{"id":"outreach","status":"show","kind":"show","rarity":"epic","rank":13,"ic":[0,13],"hero":"media/outreach.jpg","heroS":"media/outreach-s.jpg","card":"media/outreach-s.jpg","open":null,"ja":{"title":"営業メールの自動運転","tagline":"選ぶ、書く、確かめる、送る、返信を受ける","description":"送り先を選び、一社ずつ文面を書き、送信前に全件を確かめ、返信と配信停止を記録します。社内で毎日動いています。画面だけを公開しています。","howItWorks":["送り先を選びます","一社ずつ文面を作り、送信前に確かめます","返信を担当者に届けます"]},"en":{"title":"Sales email on autopilot","tagline":"Choose, write, check, send, handle replies","description":"Chooses recipients, writes to each one, checks everything before sending and records replies and opt-outs. It runs in-house every day. Screens only.","howItWorks":["Choose recipients","Write and check each message","Pass replies to a person"]},"title2":{"ja":"営業メールの自動運転","en":"Sales email on autopilot"},"tagline2":{"ja":"選ぶ、書く、確かめる、送る、返信を受ける","en":"Choose, write, check, send, handle replies"}},{"id":"mail-evolution","status":"show","kind":"show","rarity":"rare","rank":14,"ic":[0,14],"hero":"media/mail-evolution.jpg","heroS":"media/mail-evolution-s.jpg","card":"media/mail-evolution-s.jpg","open":null,"ja":{"title":"進化するメール","tagline":"反応の良い文面だけが、次の世代に残る","description":"営業メールを何世代も書き直し、読み手役のAIに点数をつけさせて、良い文面を残す実験です。画面だけを公開しています。","howItWorks":["文面をいくつも作ります","読み手役のAIが採点します","良いものを残して書き直します"]},"en":{"title":"Evolving emails","tagline":"Only the better ones make the next generation","description":"An experiment that rewrites emails over generations, scored by AI readers, keeping what works. Screens only.","howItWorks":["Write many versions","AI readers score them","Keep the best and rewrite"]},"title2":{"ja":"進化するメール","en":"Evolving emails"},"tagline2":{"ja":"反応の良い文面だけが、次の世代に残る","en":"Only the better ones make the next generation"}},{"id":"home-energy-site","status":"open","kind":"open","rarity":"rare","rank":15,"ic":[0,15],"hero":"media/home-energy-site.jpg","heroS":"media/home-energy-site-s.jpg","card":"media/home-energy-site-s.jpg","open":{"url":"https://mgc-home-energy.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"家の電気の一日","tagline":"時間を動かすと、家の明かりと電気の流れが変わる","description":"住宅設備の会社を想定した見本サイトです。太陽光、蓄電池、人数、天気を選ぶと、一日の電気の動きを計算して、家の写真とグラフで見せます。会社は架空で、数字は仮の条件で計算しています。","howItWorks":["時間を動かすか、「再生」を押します","太陽光や蓄電池を選んで、買う電気の量を比べます"]},"en":{"title":"A day of electricity at home","tagline":"Move the hour and watch light and power change","description":"A sample site for a home equipment company. Choose solar, battery, people and weather, and it works out the whole day, shown on the house and in a chart. The company is fictional and the numbers use assumed conditions.","howItWorks":["Move the hour or press play","Choose solar and battery and compare how much power is bought"]},"title2":{"ja":"家の電気の一日","en":"A day of electricity at home"},"tagline2":{"ja":"時間を動かすと、家の明かりと電気の流れが変わる","en":"Move the hour and watch light and power change"}},{"id":"webcams","status":"open","kind":"open","rarity":"epic","rank":16,"ic":[0,16],"hero":"media/webcams.jpg","heroS":"media/webcams-s.jpg","card":"media/webcams-s.jpg","open":{"url":"https://mgc-webcams.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"世界のライブカメラ","tagline":"公開カメラが、地球の上に並ぶ","description":"世界中で公開されているカメラを、一つの地球儀に集めました。場所を選ぶと、いまの景色が見られます。","howItWorks":["地球を回します","点を選んで、景色を見ます"]},"en":{"title":"Live cameras of the world","tagline":"Public cameras on one globe","description":"Public cameras from around the world on a single globe. Pick a place and see it now.","howItWorks":["Spin the globe","Select a point"]},"title2":{"ja":"世界のライブカメラ","en":"Live cameras of the world"},"tagline2":{"ja":"公開カメラが、地球の上に並ぶ","en":"Public cameras on one globe"}},{"id":"ocean","status":"open","kind":"open","rarity":"rare","rank":17,"ic":[0,17],"hero":"media/ocean.jpg","heroS":"media/ocean-s.jpg","card":"media/ocean-s.jpg","open":{"url":"https://mgc-ocean.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"水温計から描いた海の深さ","tagline":"236万本の記録から、海の底を推定する","description":"船が落とした使い捨て水温計の公開記録、約236万本から、世界の海の深さを推定しました。海を押すと、深さと根拠、近くで測った記録が出ます。","howItWorks":["海のどこかを押します","深さ、塩分、かき混ぜ層に切り替えて見ます"]},"en":{"title":"Ocean depth from thermometers","tagline":"The seafloor, estimated from 2.36 million drops","description":"Estimates how deep the world ocean is from about 2.36 million public records of throwaway thermometers dropped by ships. Click the sea for its depth, the evidence and nearby records.","howItWorks":["Click anywhere on the sea","Switch between depth, salinity and mixed layer"]},"title2":{"ja":"水温計から描いた海の深さ","en":"Ocean depth from thermometers"},"tagline2":{"ja":"236万本の記録から、海の底を推定する","en":"The seafloor, estimated from 2.36 million drops"}},{"id":"disaster-monitor","status":"open","kind":"open","rarity":"epic","rank":18,"ic":[0,18],"hero":"media/disaster-monitor.jpg","heroS":"media/disaster-monitor-s.jpg","card":"media/disaster-monitor-s.jpg","open":{"url":"https://mgc-disaster-monitor.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"広域災害モニター","tagline":"地震と噴火のあと、町ぜんたいを一つの画面で追う","description":"大きな地震と噴火を想定した演習デモです。状況の把握から、急行ルート、救助の計画、搬送までを、地図の上で順に追えます。地名、部隊、数字はすべて架空です。","howItWorks":["発災のボタンを押します","段階を進めて、地図と指示の動きを見ます"]},"en":{"title":"Regional disaster monitor","tagline":"Follow a whole region after a quake and eruption","description":"A training demo for a major earthquake and eruption: situation, routes, rescue planning and transport, step by step on a map. Place names, units and figures are fictional.","howItWorks":["Start the event","Step through the stages on the map"]},"title2":{"ja":"広域災害モニター","en":"Regional disaster monitor"},"tagline2":{"ja":"地震と噴火のあと、町ぜんたいを一つの画面で追う","en":"Follow a whole region after a quake and eruption"}},{"id":"manzai","status":"open","kind":"open","rarity":"legendary","rank":19,"ic":[0,19],"hero":"media/manzai.jpg","heroS":"media/manzai-s.jpg","card":"media/manzai-s.jpg","open":{"url":"https://manzai-denwa.pages.dev","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"漫才でんわ","tagline":"AIの相方から電話がかかってくる","description":"ツッコミかボケを選び、ネタのお題と芸風を決めると、AIの相方と漫才ができます。話している間、画面の舞台で二人が演じ、最後に審査員が点数をつけます。1日の回数には上限があります。","howItWorks":["役と芸風を選びます","お題を書いて、開演を押します","電話かマイクで掛け合います"]},"en":{"title":"Manzai by phone","tagline":"Your AI comedy partner calls you","description":"Pick the straight man or the fool, choose a topic and style, and perform Japanese stand-up with an AI partner. Two characters act it out on stage and judges score you. There is a daily limit.","howItWorks":["Choose a role and style","Write a topic and start","Perform by phone or microphone"]},"title2":{"ja":"漫才でんわ","en":"Manzai by phone"},"tagline2":{"ja":"AIの相方から電話がかかってくる","en":"Your AI comedy partner calls you"}},{"id":"still-water","status":"open","kind":"open","rarity":"legendary","rank":20,"ic":[0,20],"hero":"media/still-water.jpg","heroS":"media/still-water-s.jpg","card":"media/still-water-s.jpg","open":{"url":"https://mgc-still-water.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"水を読む釣りゲーム","tagline":"速さではなく、川の見方で上手になる","description":"流れや深さ、季節を見て、魚のいる場所を自分の地図に書き足していく3Dの釣りゲームです。早押しはありません。ブラウザだけで遊べます。","howItWorks":["水辺を歩いて、流れを見ます","場所と深さを選んで、仕掛けを入れます","釣れた場所が地図に残ります"]},"en":{"title":"A fishing game about reading water","tagline":"You improve by watching the river, not by speed","description":"A 3D fishing game where you read current, depth and season, and chart where the fish are. No quick-time buttons. Runs in the browser.","howItWorks":["Walk the bank and watch the current","Choose a spot and depth","Your catches build the map"]},"title2":{"ja":"水を読む釣りゲーム","en":"A fishing game about reading water"},"tagline2":{"ja":"速さではなく、川の見方で上手になる","en":"You improve by watching the river, not by speed"}},{"id":"forest-robot","status":"open","kind":"open","rarity":"legendary","rank":21,"ic":[0,21],"hero":"media/forest-robot.jpg","heroS":"media/forest-robot-s.jpg","card":"media/forest-robot-s.jpg","open":{"url":"https://mgc-forest-robot.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"山守 ― 森のロボット","tagline":"急な山で、木を伐り、運び、灯りをともす","description":"四本足のロボットを動かして、杉の森で一日はたらく3Dゲームです。間伐、丸太の運び出し、苗木の手入れ、薪割りまであります。スマートフォンでも遊べます。","howItWorks":["ロボットを歩かせて、印のついた木を探します","伐って、引いて、運びます","日が暮れたら灯籠をともします"]},"en":{"title":"Yamamori, the forest robot","tagline":"Fell, haul and light the lanterns on a steep mountain","description":"Spend a day in a cedar forest as a four-legged robot: thinning, hauling logs, tending seedlings and splitting firewood in 3D. Also plays on phones.","howItWorks":["Walk the robot to the marked trees","Fell, winch and haul","Light the lanterns at dusk"]},"title2":{"ja":"山守 ― 森のロボット","en":"Yamamori, the forest robot"},"tagline2":{"ja":"急な山で、木を伐り、運び、灯りをともす","en":"Fell, haul and light the lanterns on a steep mountain"}},{"id":"starfall","status":"open","kind":"open","rarity":"rare","rank":22,"ic":[0,22],"hero":"media/starfall.jpg","heroS":"media/starfall-s.jpg","card":"media/starfall-s.jpg","open":{"url":"https://mgc-starfall.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"STARFALL","tagline":"流れ星をよけて、星を集める","description":"ドット絵の宇宙を飛ぶアーケードゲームです。指でもマウスでもキーボードでも遊べます。","howItWorks":["スタートを押します","隕石を撃ち、星を集めます"]},"en":{"title":"STARFALL","tagline":"Dodge meteors, catch stars","description":"A pixel-art space arcade game for touch, mouse or keyboard.","howItWorks":["Press start","Shoot meteors and catch stars"]},"title2":{"ja":"STARFALL","en":"STARFALL"},"tagline2":{"ja":"流れ星をよけて、星を集める","en":"Dodge meteors, catch stars"}},{"id":"story-voice","status":"open","kind":"open","rarity":"epic","rank":23,"ic":[0,23],"hero":"media/story-voice.jpg","heroS":"media/story-voice-s.jpg","card":"media/story-voice-s.jpg","open":{"url":"https://zeroey.pages.dev","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"ゼロアイ","tagline":"あなただけの物語を、声で聴く","description":"お題を書くと短い物語ができ、好きな声で朗読してくれます。名作の朗読は無料で聴けます。使うにはメールアドレスの登録が必要です。","howItWorks":["メールアドレスで登録します","お題を書くか、名作を選びます","声を選んで聴きます"]},"en":{"title":"Zeroey","tagline":"A story of your own, read aloud","description":"Write a prompt, get a short story and hear it read in the voice you like. Classic stories are free to listen to. Needs an email sign-up.","howItWorks":["Sign up with an email address","Write a prompt or pick a classic","Choose a voice and listen"]},"title2":{"ja":"ゼロアイ","en":"Zeroey"},"tagline2":{"ja":"あなただけの物語を、声で聴く","en":"A story of your own, read aloud"}},{"id":"phone-site","status":"open","kind":"open","rarity":"epic","rank":24,"ic":[0,24],"hero":"media/phone-site.jpg","heroS":"media/phone-site-s.jpg","card":"media/phone-site-s.jpg","open":{"url":"https://moshitel-3d.pages.dev","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"電話機が動くサイト","tagline":"読み進めると、3Dの電話機が向きを変える","description":"AI電話受付の紹介サイトです。スクロールに合わせて3Dの電話機が動き、話の内容に合う向きを見せます。","howItWorks":["ページを下へ読み進めます","電話機の動きを見ます"]},"en":{"title":"A website with a moving phone","tagline":"A 3D phone turns as you read","description":"A product site for AI phone reception. The 3D phone moves with the scroll to match each section.","howItWorks":["Scroll down the page","Watch the phone move"]},"title2":{"ja":"電話機が動くサイト","en":"A website with a moving phone"},"tagline2":{"ja":"読み進めると、3Dの電話機が向きを変える","en":"A 3D phone turns as you read"}},{"id":"ship-site","status":"open","kind":"open","rarity":"legendary","rank":25,"ic":[0,25],"hero":"media/ship-site.jpg","heroS":"media/ship-site-s.jpg","card":"media/ship-site-s.jpg","open":{"url":"https://mgc-ship-site.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"船が進むサイト","tagline":"スクロールで、貨物船が海を渡る","description":"船を扱う会社を想定した見本サイトです。波の上の3Dの船を、横から、上から、近くから見せます。会社名も連絡先も架空です。","howItWorks":["ページを下へ読み進めます","船とカメラの動きを見ます"]},"en":{"title":"A website with a ship under way","tagline":"Scroll and a cargo ship crosses the sea","description":"A sample site for a shipping business. A 3D ship on moving water, seen from the side, above and close up. Company and contacts are fictional.","howItWorks":["Scroll down the page","Watch the ship and camera move"]},"title2":{"ja":"船が進むサイト","en":"A website with a ship under way"},"tagline2":{"ja":"スクロールで、貨物船が海を渡る","en":"Scroll and a cargo ship crosses the sea"}},{"id":"robot-site","status":"open","kind":"open","rarity":"epic","rank":26,"ic":[0,26],"hero":"media/robot-site.jpg","heroS":"media/robot-site-s.jpg","card":"media/robot-site-s.jpg","open":{"url":"https://mgc-robot-site.pages.dev/","label":{"ja":"使ってみる","en":"Try it"}},"ja":{"title":"入力作業のロボットを見せるサイト","tagline":"紙の山が片づくまでを、3Dで","description":"申込みの入力を代わりに行うロボットの紹介サイトです。会社名、連絡先、数字は架空の見本です。","howItWorks":["ページを下へ読み進めます","件数を入れて、減る時間を試算します"]},"en":{"title":"A website for a form-filling robot","tagline":"Watch the paper pile disappear in 3D","description":"A site introducing a robot that fills in application forms. Company, contacts and figures are fictional.","howItWorks":["Scroll down the page","Enter a volume to estimate time saved"]},"title2":{"ja":"入力作業のロボットを見せるサイト","en":"A website for a form-filling robot"},"tagline2":{"ja":"紙の山が片づくまでを、3Dで","en":"Watch the paper pile disappear in 3D"}}],"countries":[{"ja":"建築・まち","en":"Buildings & cities","type":"sim","emoji":"crane","provinces":[{"ja":"施工","en":"Construction","emoji":"crane","ids":["mansion","timber"]},{"ja":"設計","en":"Design","emoji":"plan","ids":["store-plan","floorplan-3d"]},{"ja":"空気","en":"Air","emoji":"wind","ids":["airflow"]},{"ja":"防災","en":"Disaster response","emoji":"shield","ids":["disaster-monitor"]}]},{"ja":"ロボット・物流","en":"Robots & logistics","type":"client","emoji":"robot","provinces":[{"ja":"ロボット","en":"Robots","emoji":"robot","ids":["handling-robot"]},{"ja":"倉庫","en":"Warehouses","emoji":"shelves","ids":["warehouse"]},{"ja":"供給網","en":"Supply chain","emoji":"ship","ids":["supply-map"]},{"ja":"部品","en":"Parts","emoji":"bolt","ids":["joint-lab"]}]},{"ja":"話すAI","en":"AI that talks","type":"voice","emoji":"mic","provinces":[{"ja":"電話","en":"Phone","emoji":"phone","ids":["moshitel","manzai"]},{"ja":"現場","en":"On site","emoji":"wrench","ids":["field-voice"]},{"ja":"通訳","en":"Interpreting","emoji":"bubbles","ids":["interpreter"]}]},{"ja":"ゲーム・物語","en":"Games & stories","type":"lab","emoji":"gamepad","provinces":[{"ja":"3Dゲーム","en":"3D games","emoji":"fishing","ids":["still-water","forest-robot"]},{"ja":"アーケード","en":"Arcade","emoji":"gamepad","ids":["starfall"]},{"ja":"物語","en":"Stories","emoji":"book","ids":["story-voice"]},{"ja":"地球","en":"Earth","emoji":"planet","ids":["webcams","ocean"]}]},{"ja":"3Dサイト","en":"3D websites","type":"web","emoji":"cube","provinces":[{"ja":"商品が動くサイト","en":"Moving products","emoji":"cube","ids":["phone-site","ship-site","robot-site"]},{"ja":"暮らしのサイト","en":"Home sites","emoji":"plan","ids":["home-energy-site"]}]},{"ja":"営業・集客","en":"Sales & marketing","type":"sales","emoji":"plane","provinces":[{"ja":"見つける","en":"Finding","emoji":"magnifier","ids":["product-globe"]},{"ja":"届ける","en":"Reaching","emoji":"envelope","ids":["outreach","mail-evolution"]}]}],"emoji":{"size":160,"cols":5,"byName":{"crane":0,"phone":1,"robot":2,"shelves":3,"gamepad":4,"planet":5,"plane":6,"cube":7,"fishing":8,"mic":9,"plan":10,"wind":11,"shield":12,"wrench":13,"bubbles":14,"ship":15,"bolt":16,"magnifier":17,"envelope":18,"book":19}},"media":{"icon":{"size":128,"cols":8}}};
// ---------- Data & language ----------
// DATA (inlined by build.mjs): projects from the MGC 制作実績 showcase, the domain taxonomy (countries → provinces),
// emoji emblems and the project-thumbnail sprite. The globe engine expects "apps" grouped by niche, so each project
// becomes one app: t = [country label], sb = province index, rc = weight (drives the height of its peak).
const LANG = (() => { try { const q = new URLSearchParams(location.search).get('l'); if (q === 'ja' || q === 'en') return q; return 'ja'; } catch { return 'ja'; } })();
document.documentElement.lang = LANG;
const HERO = new URLSearchParams(location.search).has('hero'); if (HERO) document.documentElement.classList.add('hero');
const TX = {
  ja: {
    brand: 'MGC つくったもの', brandSub: '', unit: '件', world: '世界全体',
    tiers: ['代表作', '注目作', 'その他', '—'], rarity: {legendary: '代表作', epic: '注目作', rare: '良作', uncommon: '', common: ''},
    kind: {open: '使えます', show: '画面のみ', soon: '準備中'}, kindShort: {all: 'すべて', open: '使えます', show: '画面のみ', soon: '準備中'},
    nProj: n => `${n}件`, flag: '代表作', flagMeta: () => '',
    globeFail: '地球を表示できません。再読み込みしてください。', noGL: 'この端末では3D表示が使えません。「一覧」からご覧ください。',
    globeAria: 'MGCがつくったものの地球。ドラッグで回転、ピンチ・ホイール・＋−で拡大、矢印キーで回転。', clickZoom: 'クリックで拡大', dblMove: 'ダブルクリックで移動',
    search: '名前や分野で探す', listTitle: '分野一覧', sortN: '件数順', sortName: '名前順', results: n => `「検索」の結果 ${n}件`, noHit: '見つかりませんでした。',
    legend: {comm: '音声AI', tool: '自動化', habit: '基盤・社内', content: 'Web・ラボ', ent: '3D'}, ends: ['小品', '注目作', '代表作'], caption: '面積＝実績の数 · 高さ＝注目度',
    viewGlobe: '地球', viewList: '一覧', reset: '世界へ戻る', fit: '全体を見る', fbHint: 'ドラッグで分野内を移動 · ズームアウトで戻る', crumbWorld: '世界',
    introTitle: 'つくったもの', introBody: '大陸が分野、山がひとつひとつの作品です。気になる場所を押すと近づきます。「使えます」の作品は、その場で触れます。',
    stats: ['作品', 'その場で使える'], flagships: 'まず触ってほしいもの', domains: '分野', open: '詳しく見る', projects: '作品',
    how: 'しくみ', gallery: '画面', stack: '使った技術', client: '', period: '期間', by: '制作', kindL: '種類',
    explain: n => `解説動画（約${n}秒・ナレーション付き）`, clip: '実際の動き', openLink: '開く ↗', nolink: '',
    prev: '← 前', next: '次 →', close: '閉じる', all: 'すべて', inDomain: (d) => d, loading: '地形と国境を作成中…',
    langBtn: 'EN', theme: 'テーマ', settings: '表示設定（種類・言語・テーマ）', search2: '探す', classic: '従来の一覧ページ', sound: '音を出す', listAll: 'すべての作品',
  },
  en: {
    brand: 'MGC Works', brandSub: '', unit: 'works', world: 'Whole world',
    tiers: ['Flagship', 'Highlight', 'Other', '—'], rarity: {legendary: 'Flagship', epic: 'Highlight', rare: 'Solid', uncommon: '', common: ''},
    kind: {open: 'Try it', show: 'Screens only', soon: 'Coming'}, kindShort: {all: 'All', open: 'Try it', show: 'Screens only', soon: 'Coming'},
    nProj: n => `${n} work${n === 1 ? '' : 's'}`, flag: 'Flagship', flagMeta: () => '',
    globeFail: 'The globe could not load. Please reload.', noGL: 'This device cannot show 3D. Use the List view instead.',
    globeAria: 'Globe of MGC projects. Drag to rotate, pinch, wheel or +/− to zoom, arrow keys to rotate.', clickZoom: 'Click to zoom', dblMove: 'Double-click to move here',
    search: 'Search by name or field', listTitle: 'Fields', sortN: 'Most works', sortName: 'Name', results: n => `${n} matching project${n === 1 ? '' : 's'}`, noHit: 'Nothing found.',
    legend: {comm: 'Voice AI', tool: 'Automation', habit: 'Platform & in-house', content: 'Web & labs', ent: '3D'}, ends: ['Smaller', 'Highlight', 'Flagship'], caption: 'Area = number of projects · Height = prominence',
    viewGlobe: 'Globe', viewList: 'List', reset: 'Back to world', fit: 'Fit domain', fbHint: 'Drag to move inside the domain · zoom out to leave', crumbWorld: 'World',
    introTitle: 'Things we made', introBody: 'Each continent is a field and each peak is one piece of work. Select a place to move closer. Anything marked “Try it” works right here.',
    stats: ['Works', 'Ready to try'], flagships: 'Start with these', domains: 'Domains', open: 'Open', projects: 'Projects',
    how: 'How it works', gallery: 'Screens', stack: 'Stack', client: '', period: 'Period', by: 'Made by', kindL: 'Type',
    explain: n => `Explainer video (about ${n} s, narration in Japanese)`, clip: 'Real motion', openLink: 'Open ↗', nolink: '',
    prev: '← Previous', next: 'Next →', close: 'Close', all: 'All', inDomain: (d) => `Projects in ${d}`, loading: 'Building terrain and borders…',
    langBtn: '日本語', theme: 'Theme', settings: 'Display (type, language, theme)', search2: 'Search', classic: 'Classic list page', sound: 'Sound on', listAll: 'All projects',
  },
}[LANG];
const tx = TX;
const L = o => (o && (o[LANG] ?? o.ja)) || '';
const PROJECTS = DATA.projects;
const P_BY_ID = new Map(PROJECTS.map(p => [p.id, p]));
const COUNTRIES = DATA.countries.map(c => ({...c, key: L(c), provinces: c.provinces.map(v => ({...v, key: L(v)}))}));
const C_BY_KEY = new Map(COUNTRIES.map(c => [c.key, c]));
const NICHES = COUNTRIES.map(c => c.key);
const UNTAGGED = LANG === 'ja' ? 'その他' : 'Other';
const NA = Object.fromEntries(COUNTRIES.map(c => [c.key, [[c.type]]]));
DATA.subs = Object.fromEntries(COUNTRIES.map(c => [c.key, c.provinces.map(v => ({n: v.key}))]));
const SUBS = DATA.subs;
// emoji emblem indexes keyed by the label in the current language
if (DATA.emoji) { const E = DATA.emoji; E.niches = {}; E.subs = {}; COUNTRIES.forEach(c => { E.niches[c.key] = E.byName[c.emoji]; c.provinces.forEach((v, i) => E.subs[c.key + '|' + i] = E.byName[v.emoji]); }); }
const WEIGHT = {legendary: 3e6, epic: 5e5, rare: 1.2e5, uncommon: 3e4, common: 1.5e4};
const APPS = [];
COUNTRIES.forEach(c => c.provinces.forEach((v, i) => v.ids.forEach(id => { const p = P_BY_ID.get(id); if (!p) return;
  p.country = c; p.prov = v; p.provIdx = i;
  APPS.push({k: id, n: L(p.title2), tag: L(p.tagline2), t: [c.key], sb: i, rc: WEIGHT[p.rarity] ?? 1.5e4, rev: 0, ic: p.ic, p}); })));
const A_BY_ID = new Map(APPS.map(a => [a.k, a]));
// a project's page lives in the modal; the globe calls openApp(a)
function openApp(a) { openProject(a.p.id); }

// ---------- Static labels ----------
document.title = tx.brand;
const txPath = k => k.split('.').reduce((o, x) => o?.[x], tx);
document.querySelectorAll('[data-t]').forEach(e => { const v = txPath(e.dataset.t); if (typeof v === 'string') e.textContent = v; });
document.querySelectorAll('[data-ph]').forEach(e => { const v = txPath(e.dataset.ph); e.placeholder = v; e.setAttribute('aria-label', v); });
document.querySelectorAll('[data-title]').forEach(e => { const v = txPath(e.dataset.title); e.title = v; e.setAttribute('aria-label', v); });

// ---------- Formatting ----------
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => n == null ? '–' : Math.round(n).toLocaleString(LANG === 'ja' ? 'ja-JP' : 'en-US');
const yen = () => '';
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const MEDIA = DATA.media;
const subName = (niche, i) => DATA.subs[niche]?.[i]?.n ?? UNTAGGED;

// ---------- Globe ----------
// Engine from App Market Scout. Here: countries = MGC work domains (area ∝ project count), provinces = sub-areas,
// one peak per project whose height follows its weight (代表作 > 注目作 > 良作 > その他). Original notes:
// Terrain = real vertex displacement from rating counts: each app contributes a smooth radial kernel whose height
// follows log10(ratings) (10k → 0.012R, 100k → 0.035R, 1m → 0.055R), merged with a smooth maximum so many small apps
// never fake a big peak; nearby 大手 in the same province are linked by ridges. Borders and labels are drawn in
// screen space on top, so they stay crisp at every zoom.
const TYPE_KEYS = ['voice','client','sales','agent','office','web','lab','sim'];
const TYPE_COL = Object.fromEntries([...TYPE_KEYS, 'none'].map(k => [k, '--t-' + k]));
const DOT_COL = Object.fromEntries([...TYPE_KEYS, 'none'].map(k => [k, '--dot-' + k]));
const TIERS = tx.tiers;
const tierOf = a => a.rc == null ? 3 : a.rc >= 1e5 ? 0 : a.rc >= 1e4 ? 1 : 2;
const globe = (() => {
  const host = document.getElementById('globeBox'), tip = document.getElementById('tip');
  const noop = { setApps(){}, setMatch(){}, setScores(){}, setLens(){}, draw(){}, focus(){}, select(){}, reset(){}, layout(){} };
  const fail = msg => { host.insertAdjacentHTML('beforeend', `<p class="globe-fail">${msg}</p>`); return noop; };
  if (!window.d3?.geoVoronoi || !window.THREE) return fail(tx.globeFail);
  const mobile = matchMedia('(pointer: coarse)').matches || innerWidth < 760;
  const HW = mobile ? 1024 : 2048, HH = HW / 2, TW = mobile ? 2048 : 4096, TH = TW / 2;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, IDLE_MS = HERO ? 0 : 6000;
  let renderer; try { renderer = new THREE.WebGLRenderer({antialias: true, alpha: true}); } catch { return fail(tx.noGL); }
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const glc = renderer.domElement; glc.className = 'globe-gl';
  const ov = document.createElement('canvas'); ov.className = 'globe-ov'; ov.tabIndex = 0; ov.setAttribute('aria-label', tx.globeAria);
  host.prepend(ov); host.prepend(glc);
  const octx = ov.getContext('2d');
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, 0.01, 20), world = new THREE.Group(); scene.add(world);
  const hemi = new THREE.HemisphereLight(0xFFFFFF, 0xA9BCE0, 0.82); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xFFF2D8, 1.0); key.position.set(-0.6, 0.8, 1.0); scene.add(key);
  const colorCanvas = document.createElement('canvas'); colorCanvas.width = TW; colorCanvas.height = TH;
  const colorTex = new THREE.CanvasTexture(colorCanvas); colorTex.encoding = THREE.sRGBEncoding; colorTex.anisotropy = Math.min(mobile ? 4 : 8, renderer.capabilities.getMaxAnisotropy()); colorTex.minFilter = THREE.LinearMipmapLinearFilter;
  const geo = new THREE.SphereGeometry(1, mobile ? 384 : 720, mobile ? 192 : 360), basePos = geo.attributes.position.array.slice(), uvs = geo.attributes.uv.array;
  // ---- terrain material (design/astra-judge/plan.md §1–4, 11–12) ----
  // Macro relief = data (vertex displacement). Fine relief = GPU ridged noise in object space, used for
  // per-pixel normal perturbation, rock on slopes, pale summits and ±3% grain; it never moves geometry, so it adds
  // no fake data peaks, and it stays crisp at every zoom because it is evaluated per fragment.
  const NOISE_GLSL = `
    vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;} vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
    vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);} vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
    float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
      vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
      vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
      vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
      float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
      vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
      vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
      vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
      vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
      vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
    float ridge(vec3 q){float n=1.-abs(snoise(q));return n*n;}
    vec3 myPerturb(vec3 sp, vec3 sn, vec2 dH, float fd){vec3 sx=dFdx(sp), sy=dFdy(sp); vec3 r1=cross(sy,sn), r2=cross(sn,sx); float det=dot(sx,r1)*fd; vec3 g=sign(det)*(dH.x*r1+dH.y*r2); return normalize(abs(det)*sn-g);}
  `;
  const terrainUniforms = {uNM: {value: new THREE.Matrix3()}, uOctF: {value: 3}, uFine: {value: 0}, uBump: {value: 1}, uRock: {value: new THREE.Color('#C7BDA2')}, uSnow: {value: new THREE.Color('#F0EDE2')}, uHaze: {value: new THREE.Color('#DCECEF')}, uOct: {value: mobile ? 4 : 6}};
  function terrainMaterial() {
    const m = new THREE.MeshStandardMaterial({map: colorTex, roughness: .9, metalness: 0});
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, terrainUniforms);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObjP; varying vec3 vObjN; varying float vHgt;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP = normalize(position); vObjN = normal; vHgt = length(position) - 1.0;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vObjP; varying vec3 vObjN; varying float vHgt;
        uniform float uFine; uniform float uBump; uniform vec3 uRock; uniform vec3 uSnow; uniform vec3 uHaze; uniform int uOct; uniform mat3 uNM; uniform float uOctF;
        ${NOISE_GLSL}
        float detailD(vec3 q){ float D = 0.0, amp = .55, fr = 24.0, wsum = 0.0; for (int o = 0; o < 7; o++) { if (o >= uOct) break; float fo = float(o); float w = amp*clamp(uOctF - fo, 0.0, 1.0); D += w*ridge(q*fr); wsum += w; amp *= .5; fr *= 2.03; } return D/max(wsum, .001); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        // detail relief: ridged fBm, stronger where the data already makes mountains; gradient by finite differences in
        // object space (no screen-space derivatives, so no 2x2 blockiness)
        float land = step(0.0015, vHgt);
        float mtn = smoothstep(0.006, 0.04, vHgt);
        vec3 tA = normalize(cross(abs(vObjP.y) < .95 ? vec3(0.,1.,0.) : vec3(1.,0.,0.), vObjP)); vec3 tB = cross(vObjP, tA);
        float eps = .0012;
        float D = detailD(vObjP), Da = detailD(normalize(vObjP + tA*eps)), Db = detailD(normalize(vObjP + tB*eps));
        float gentle = snoise(vObjP*36.0)*.5 + snoise(vObjP*90.0)*.25;
        float kAmp = land*(0.016*mtn + 0.003*(1.0 - mtn))*uBump;
        vec3 gObj = (tA*(Da - D) + tB*(Db - D))/eps*kAmp;
        float slope = 1.0 - clamp(dot(normalize(vObjN), vObjP), 0.0, 1.0);
        vec3 lin = diffuseColor.rgb;
        lin *= 1.0 + land*(0.07*(D - .5) + 0.03*gentle);
        float rock = land*smoothstep(.6, 1.0, mtn*.6 + slope*2.5 + (D - .5)*.5)*.25;
        lin = mix(lin, uRock, rock);
        float snow = land*smoothstep(.054, .066, vHgt + .01*(D - .5))*(1.0 - smoothstep(.06, .16, slope))*.5;
        lin = mix(lin, uSnow, snow);
        diffuseColor.rgb = lin;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = normalize(normal - uNM*gObj);`)
      .replace('#include <tonemapping_fragment>', `float rim = 1.0 - max(dot(normalize(normal), normalize(vViewPosition)), 0.0);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, .08*smoothstep(.2, .95, rim));
        #include <tonemapping_fragment>`);
    };
    return m;
  }

  const mesh = new THREE.Mesh(geo, terrainMaterial()); world.add(mesh);
  // atmosphere: thin blue limb, normal blending (no white additive ring); faded out as the camera gets close
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.09, 96, 48), new THREE.ShaderMaterial({transparent: true, side: THREE.BackSide, depthWrite: false,
    uniforms: {glow: {value: new THREE.Color('#B8DDE8')}, amt: {value: .12}},
    vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vP = mv.xyz; gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 glow; uniform float amt; varying vec3 vN; varying vec3 vP; void main(){ float d = abs(dot(vN, normalize(-vP))); float f = pow(1. - d, 3.) * smoothstep(0., .25, d); gl_FragColor = vec4(glow, f*amt*4.); }'}));
  scene.add(atmo);

  // ---- coordinates ----
  const D2R = Math.PI/180;
  const llToV = (lon, lat, r = 1) => { const p = (lon + 180)*D2R, c = Math.cos(lat*D2R); return new THREE.Vector3(-Math.cos(p)*c*r, Math.sin(lat*D2R)*r, Math.sin(p)*c*r); };
  const vToLL = v => { const n = v.clone().normalize(); let lon = Math.atan2(n.z, -n.x)/D2R - 180; if (lon < -180) lon += 360; return [lon, Math.asin(Math.max(-1, Math.min(1, n.y)))/D2R]; };
  const hash = s => { let h = 2166136261; for (let i=0;i<s.length;i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h>>>16; h = Math.imul(h, 0x85ebca6b); h ^= h>>>13; h = Math.imul(h, 0xc2b2ae35); h ^= h>>>16; return (h>>>0)/4294967296; };

  // ---- static mesh of cells (jittered Fibonacci sites → organic borders) ----
  const N = mobile ? 5000 : 8000, sites = [];
  for (let i=0;i<N;i++) { const y = 1-2*(i+.5)/N, r = Math.sqrt(1-y*y), t = i*Math.PI*(3-Math.sqrt(5)), j = 0.45*Math.sqrt(4*Math.PI/N)/D2R;
    sites.push([Math.atan2(Math.sin(t)*r, Math.cos(t)*r)/D2R + (hash('a'+i)-.5)*j/Math.max(.3, r), Math.asin(y)/D2R + (hash('b'+i)-.5)*j]); }
  const vor = d3.geoVoronoi(sites), cells = vor.polygons().features.map(f => f.geometry.coordinates), del = vor.delaunay, nbr = del.neighbors;
  const edgeTris = new Map();
  del.triangles.forEach((tri, t) => { for (let k=0;k<3;k++) { const a = tri[k], b = tri[(k+1)%3], kk = a < b ? a*N+b : b*N+a; (edgeTris.get(kk) || edgeTris.set(kk, []).get(kk)).push(t); } });
  const sv = ([lo, la]) => { const l = lo*D2R, p = la*D2R; return [Math.cos(p)*Math.cos(l), Math.cos(p)*Math.sin(l), Math.sin(p)]; };
  const vl = v => { const n = Math.hypot(...v); return [Math.atan2(v[1], v[0])/D2R, Math.asin(v[2]/n)/D2R]; };
  const siteVec = sites.map(sv), centroidLL = cs => vl(cs.reduce((s,c)=>s.map((v,j)=>v+siteVec[c][j]), [0,0,0])), nearestCell = ll => vor.find(ll[0], ll[1]);
  // 8 domains → two staggered rings of continents (north / south) so oceans separate them
  const seeds = {}; NICHES.forEach((n, i) => { seeds[n] = {type: NA[n][0][0], ll: [-180 + (360/NICHES.length)*(i + .5), (i % 2 ? -1 : 1)*24 + (hash('lat'+n) - .5)*10]}; });
  seeds[UNTAGGED] = {type:'none', ll:[0, 56]};
  const temperate = c => Math.abs(sites[c][1]) < 64;
  function grow(allowed, sources, quotas) {
    const owner = new Map(), count = {}, heap = [];
    const push = e => { heap.push(e); let i = heap.length-1; while (i) { const p = (i-1)>>1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2*i+1, r = l+1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
    sources.forEach(([k, c]) => { count[k] = 0; push([0, c, k]); });
    while (heap.length) { const [d, c, k] = pop(); if (owner.has(c) || !allowed(c) || count[k] >= quotas[k]) continue; owner.set(c, k); count[k]++;
      for (const n of nbr[c]) if (!owner.has(n) && allowed(n)) push([d + 1 + 1.3*hash(c+':'+n+k), n, k]); }
    return owner;
  }
  const fillRest = (cs, owner) => { const set = new Set(cs); let rest = cs.filter(c => !owner.has(c)), g = 0; while (rest.length && g++ < 80) rest = rest.filter(c => { const n = nbr[c].find(n => owner.has(n) && set.has(n)); if (n == null) return true; owner.set(c, owner.get(n)); return false; }); };

  // ---- world build ----
  let glowA = .12;
  let T = null, apps = [], dots = [], filtering = false, scores = {}, oppSet = new Set(), colors = {}, selected = null, selSub = null, HF = null, LAND = null, dotHit = new Set();
  function build() {
    const byNiche = {}; apps.forEach(a => (byNiche[a.t[0] || UNTAGGED] ??= []).push(a));
    const keys = Object.keys(byNiche).filter(k => seeds[k]);
    const sizeOf = k => k === UNTAGGED ? Math.min(byNiche[k].length, apps.length*.05) : byNiche[k].length;
    const tot = keys.reduce((s,k)=>s+sizeOf(k), 0) || 1, quotas = {}; keys.forEach(k => quotas[k] = Math.max(Math.round(N*.006), Math.round(N*.5*(.35/keys.length + .65*sizeOf(k)/tot))));
    const nicheOwner = grow(temperate, keys.map(k => [k, nearestCell(seeds[k].ll)]), quotas);
    const nicheCells = {}; nicheOwner.forEach((k, c) => (nicheCells[k] ??= []).push(c));
    const cent = {}; keys.forEach(k => { if (nicheCells[k]) cent[k] = centroidLL(nicheCells[k]); });
    const region = new Map(), regionInfo = {};
    for (const k of keys) {
      const cs = nicheCells[k] || []; if (!cs.length) continue;
      const nSub = SUBS[k]?.length || 1, of = a => Math.min(a.sb ?? 0, nSub - 1), groups = Array.from({length:nSub}, () => []); byNiche[k].forEach(a => groups[of(a)].push(a));
      const present = groups.map((g,i)=>[i,g.length]).filter(([,n])=>n);
      if (present.length < 2) cs.forEach(c => region.set(c, k+'|'+(present[0]?.[0] ?? 0)));
      else { const set = new Set(cs), cen = cent[k], cv = sv(cen), E = [-Math.sin(cen[0]*D2R), Math.cos(cen[0]*D2R), 0], E2 = [cv[1]*E[2]-cv[2]*E[1], cv[2]*E[0]-cv[0]*E[2], cv[0]*E[1]-cv[1]*E[0]];
        const ang = c => { const v = siteVec[c]; return Math.atan2(v[0]*E2[0]+v[1]*E2[1]+v[2]*E2[2], v[0]*E[0]+v[1]*E[1]+v[2]*E[2]); };
        const q = {}; let left = cs.length; present.forEach(([i,n], j) => { q[i] = j === present.length-1 ? left : Math.max(1, Math.round(cs.length*n/byNiche[k].length)); left -= q[i]; });
        const srcs = present.map(([i], j) => { const target = -Math.PI + 2*Math.PI*(j+.5)/present.length; let best = cs[0], bd = 9; for (const c of cs) { const d = Math.abs(((ang(c)-target+3*Math.PI)%(2*Math.PI))-Math.PI) + .3*d3.geoDistance(sites[c], cen); if (d < bd) { bd = d; best = c; } } return [i, best]; });
        const po = grow(c => set.has(c), srcs, q); fillRest(cs, po); po.forEach((i, c) => region.set(c, k+'|'+i)); }
      present.forEach(([i]) => regionInfo[k+'|'+i] = {niche:k, idx:i, label: SUBS[k]?.[i]?.n ?? k, apps: groups[i]});
    }
    // app anchors: evenly spread over their province cells with stable jitter; bigger apps toward the province core
    const provCells = {}; region.forEach((rk, c) => (provCells[rk] ??= []).push(c));
    dots = [];
    for (const [rk, info] of Object.entries(regionInfo)) {
      const cs = provCells[rk] || []; if (!cs.length) continue; const pc = centroidLL(cs);
      cs.sort((a,b) => d3.geoDistance(sites[a], pc) - d3.geoDistance(sites[b], pc));
      const list = [...info.apps].sort((a,b) => (b.rc ?? -1) - (a.rc ?? -1) || (a.k < b.k ? -1 : 1));
      list.forEach((a, i) => { const c = cs[Math.min(cs.length-1, Math.floor(Math.pow(i/list.length, 1.1)*cs.length*.5))], s = sites[c], j = .7*Math.sqrt(4*Math.PI/N)/D2R;
        dots.push({a, ll:[s[0] + (hash(a.k+'x')-.5)*j/Math.max(.3, Math.cos(s[1]*D2R)), s[1] + (hash(a.k+'y')-.5)*j], niche: info.niche, region: rk, tier: tierOf(a), type: NA[info.niche]?.[0][0] || 'none', hit: true}); });
    }
    // border segments (shared Voronoi edges) by kind
    const nb = [], rb = [], coast = [], edgesOf = {}, provEdges = {};
    edgeTris.forEach((ts, kk) => { if (ts.length !== 2) return; const a = Math.floor(kk/N), b = kk % N, na = nicheOwner.get(a), nbb = nicheOwner.get(b); if (na == null && nbb == null) return;
      const seg = [del.centers[ts[0]], del.centers[ts[1]]];
      const ra = region.get(a), rbb = region.get(b); if (ra !== rbb) { if (ra) (provEdges[ra] ??= []).push(seg); if (rbb) (provEdges[rbb] ??= []).push(seg); }
      if (na != null && na !== nbb) (edgesOf[na] ??= []).push(seg); if (nbb != null && nbb !== na) (edgesOf[nbb] ??= []).push(seg);
      if (na == null || nbb == null) coast.push(seg); else if (na !== nbb) nb.push(seg); else if (region.get(a) !== region.get(b)) rb.push({seg, niche: na}); });
    const provCent = {}; for (const rk of Object.keys(regionInfo)) if (provCells[rk]) provCent[rk] = centroidLL(provCells[rk]);
    const anchorsOf = (cs, c0) => { if (!cs?.length) return []; const cv = sv(c0); let first = cs[0], bd = -2; for (const c of cs) { const d = siteVec[c][0]*cv[0] + siteVec[c][1]*cv[1] + siteVec[c][2]*cv[2]; if (d > bd) { bd = d; first = c; } }
      const pick = [first], md = new Float32Array(cs.length).fill(9), n = Math.min(cs.length, 14);
      while (pick.length < n) { const last = siteVec[pick[pick.length - 1]]; let bi = -1, bv = -1; cs.forEach((c, i) => { const v = siteVec[c], d = 1 - (v[0]*last[0] + v[1]*last[1] + v[2]*last[2]); if (d < md[i]) md[i] = d; if (md[i] > bv) { bv = md[i]; bi = i; } }); if (bi < 0 || bv < 1e-6) break; pick.push(cs[bi]); }
      return [c0, ...pick.map(c => sites[c])]; };
    const anchors = {}; keys.forEach(k => { if (nicheCells[k]) anchors['n:'+k] = anchorsOf(nicheCells[k], cent[k]); });
    Object.keys(provCent).forEach(rk => anchors['p:'+rk] = anchorsOf(provCells[rk], provCent[rk]));
    T = {anchors, nicheOwner, region, regionInfo, nicheCells, cent, provCent, byNiche, nb, rb, coast, edgesOf, provEdges, keys};
    bakeHeight(); bakeColor();
    if (!build.done) { build.done = true; const big = keys.filter(k => k !== UNTAGGED).sort((a,b)=>byNiche[b].length-byNiche[a].length)[0]; if (big) lookAt(cent[big], 0); }
  }

  // ---- terrain ----
  const ampOf = rc => { const x = Math.log10(1 + (rc || 0)), pts = [[0,.001],[4,.012],[5,.035],[6,.055],[7,.065]];
    if (x <= 0) return .001; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0,y0] = pts[i-1], [x1,y1] = pts[i]; return y0 + (y1-y0)*(x-x0)/(x1-x0); } return .065; };
  const eq = (w, h) => d3.geoEquirectangular().scale(w/(2*Math.PI)).translate([w/2, h/2]).precision(.2);
  function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x-xi, yf = y-yi, r = (a, b) => hash(a+','+b);
    const u = xf*xf*(3-2*xf), v = yf*yf*(3-2*yf); return (r(xi,yi)*(1-u) + r(xi+1,yi)*u)*(1-v) + (r(xi,yi+1)*(1-u) + r(xi+1,yi+1)*u)*v; }
  function bakeHeight() {
    const W = HW, H = HH, pr = eq(W, H), BETA = 90, acc = new Float32Array(W*H);
    const lc = Object.assign(document.createElement('canvas'), {width: W, height: H}).getContext('2d', {willReadFrequently: true}), lp = d3.geoPath(pr, lc);
    lc.fillStyle = '#fff'; lc.beginPath(); T.nicheOwner.forEach((k, ci) => lp({type:'Polygon', coordinates: cells[ci]})); lc.fill();
    const landPx = lc.getImageData(0, 0, W, H).data; LAND = new Uint8Array(W*H); for (let i = 0; i < W*H; i++) LAND[i] = landPx[i*4] > 0 ? 1 : 0;
    // smooth-maximum of radial kernels: acc += exp(β·amp·k(d)); height = log(acc)/β
    const splat = (ll, amp, rR) => { const [cx, cy] = pr(ll), ry = rR/D2R/180*H, rx = ry/Math.max(.25, Math.cos(ll[1]*D2R)), yy0 = Math.max(0, Math.floor(cy-ry)), yy1 = Math.min(H-1, Math.ceil(cy+ry));
      for (let y = yy0; y <= yy1; y++) { const dy = (y-cy)/ry; if (dy*dy >= 1) continue;
        for (let x = Math.floor(cx-rx); x <= Math.ceil(cx+rx); x++) { const dx = (x-cx)/rx, q = dx*dx + dy*dy; if (q >= 1) continue; const k = (1-q)*(1-q)*(1-q); acc[y*W + ((x%W)+W)%W] += Math.exp(BETA*amp*k) - 1; } } };
    const big = [];
    for (const d of dots) { if (!(d.a.rc >= 1e4)) continue; const amp = ampOf(d.a.rc); splat(d.ll, amp*.4, .26); splat(d.ll, amp, d.tier === 0 ? .14 : .1); if (d.tier === 0) big.push(d); }
    // ridges between nearby 大手 in the same province (up to 3 nearest, ≤0.12R apart)
    const byProv = {}; big.forEach(d => (byProv[d.region] ??= []).push(d));
    for (const list of Object.values(byProv)) list.forEach(d => { list.filter(o => o !== d).map(o => [o, d3.geoDistance(d.ll, o.ll)]).filter(([,g]) => g <= .3).sort((a,b)=>a[1]-b[1]).slice(0,3).forEach(([o, g]) => {
      if (d.a.k > o.a.k) return; const f = d3.geoInterpolate(d.ll, o.ll), n = Math.max(2, Math.ceil(g/.012)), amp = Math.min(ampOf(d.a.rc), ampOf(o.a.rc))*.72; for (let i = 1; i < n; i++) splat(f(i/n), amp, .07); }); });
    HF = new Float32Array(W*H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y*W + x; if (!LAND[i]) continue; let h = acc[i] > 0 ? Math.log(1 + acc[i])/BETA : 0;
      if (h > .012) h += (Math.abs(vnoise(x/7, y/7) - .5)*2 - .5)*.0015*Math.min(1, (h-.012)/.02); HF[i] = Math.min(.07, Math.max(0, h)); }
    // shoreline taper: land height ramps up over ~0.006R from the coast
    const coastDist = new Float32Array(W*H).fill(99), R6 = Math.max(2, Math.round(.006/D2R/180*H*57.3/57.3));
    for (let pass = 0; pass < 2; pass++) for (let y = 1; y < H-1; y++) for (let x = 1; x < W-1; x++) { const i = y*W+x; if (!LAND[i]) { coastDist[i] = 0; continue; }
      coastDist[i] = Math.min(coastDist[i], coastDist[i-1]+1, coastDist[i-W]+1, coastDist[i-W-1]+1.4, coastDist[i-W+1]+1.4); }
    for (let y = H-2; y > 0; y--) for (let x = W-2; x > 0; x--) { const i = y*W+x; coastDist[i] = Math.min(coastDist[i], coastDist[i+1]+1, coastDist[i+W]+1, coastDist[i+W+1]+1.4, coastDist[i+W-1]+1.4); }
    for (let i = 0; i < W*H; i++) if (LAND[i]) { const t = Math.min(1, coastDist[i]/Math.max(2, R6)); HF[i] = (.004 + HF[i])*t; }
    // displace sphere vertices and recompute normals
    const pos = geo.attributes.position.array;
    for (let v = 0, n = pos.length/3; v < n; v++) { const r = 1 + sampleUV(uvs[v*2], uvs[v*2+1]); pos[v*3] = basePos[v*3]*r; pos[v*3+1] = basePos[v*3+1]*r; pos[v*3+2] = basePos[v*3+2]*r; }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
  }
  function sampleUV(u, w) { const fx = u*(HW-1), fy = (1-w)*(HH-1), x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(HW-1, x0+1), y1 = Math.min(HH-1, y0+1), ax = fx-x0, ay = fy-y0;
    return (HF[y0*HW+x0]*(1-ax) + HF[y0*HW+x1]*ax)*(1-ay) + (HF[y1*HW+x0]*(1-ax) + HF[y1*HW+x1]*ax)*ay; }
  const heightAt = ll => HF ? sampleUV((ll[0]+180)/360, (ll[1]+90)/180) : 0;

  // ---- colours ----
  const hex = h => { h = (h||'#888').trim().replace('#',''); if (h.length===3) h = h.split('').map(x=>x+x).join(''); return [0,2,4].map(i => parseInt(h.slice(i,i+2),16)); };
  const mixA = (a, b, t) => a.map((v,i)=>v*(1-t)+b[i]*t), rgb = a => `rgb(${a.map(v=>Math.round(Math.max(0,Math.min(255,v)))).join(',')})`;
  function readColors() {
    colors = Object.fromEntries(Object.entries(TYPE_COL).map(([k,v]) => [k, css(v)]));
    Object.entries(DOT_COL).forEach(([k,v]) => colors['dot-'+k] = css(v));
    ['g-prov-strong','g-ocean','g-ocean-deep','g-shallow','g-low','g-foot','g-rock','g-snow','g-border','g-casing','g-prov','g-glow','g-key','g-coast','g-nb','g-sel','g-sel-under','opp','ink','ink-2','muted','card','panel-solid','line'].forEach(k => colors[k] = css('--'+k));
    atmo.material.uniforms.glow.value.set(colors['g-glow']); glowA = +css('--g-glow-a') || .12; colors.halo = css('--g-halo'); colors.labelInk = css('--g-label'); colors.pill = css('--g-pill') || 'rgba(255,255,255,.92)'; colors.pillInk = css('--g-pill-ink') || '#16323A'; key.color.set(colors['g-key']); terrainUniforms.uRock.value.set(colors['g-rock']); terrainUniforms.uSnow.value.set(colors['g-snow']); terrainUniforms.uHaze.value.set(css('--g-haze') || '#DCECEF');
  }
  function bakeColor() {
    if (!T) return;
    const c = colorCanvas.getContext('2d', {willReadFrequently: true}), W = TW, H = TH, pr = eq(W, H), p = d3.geoPath(pr, c);
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, colors['g-ocean-deep']); g.addColorStop(.5, colors['g-ocean']); g.addColorStop(1, colors['g-ocean-deep']); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // coastal shallows: a soft lighter band hugging every coast
    c.save(); c.fillStyle = colors['g-shallow']; c.shadowColor = colors['g-shallow']; c.shadowBlur = 26*W/4096; c.beginPath(); T.nicheOwner.forEach((k, ci) => p({type:'Polygon', coordinates: cells[ci]})); c.fill(); c.shadowBlur = 10*W/4096; c.fill(); c.restore();
    const live = filtering ? new Set(dots.filter(d => d.hit).map(d => d.niche)) : null, oc = hex(colors['g-ocean']);
    T.keys.forEach((k, ni) => { const cs = T.nicheCells[k]; if (!cs) return; let col = hex(colors[seeds[k]?.type || 'none']); { const g = col[0]*.3 + col[1]*.59 + col[2]*.11; col = col.map(v => g + (v - g)*1.18); } col = mixA(col, ni % 2 ? [255,255,255] : [0,0,0], .04);
      if (live && !live.has(k)) col = mixA(col, oc, .55);
      const desat = (c, sat, lum) => { const g = c[0]*.3 + c[1]*.59 + c[2]*.11; return c.map(v => (g + (v - g)*sat)*lum); };
      if (focus && k !== focus.niche) col = mixA(desat(col, .35, .72), oc, .12);
      // provinces: ±2% so they read as parts of one country
      const byR = {}; cs.forEach(ci => (byR[T.region.get(ci) ?? k] ??= []).push(ci));
      const inScope = focus ? k === focus.niche : k === selected, TINT = [0, .16, -.1, .26, -.18, .08, .2], tint = t => t >= 0 ? mixA(col, [255,255,255], t) : mixA(col, [0,0,0], -t);
      Object.entries(byR).forEach(([rk, list], j) => { let pc = inScope ? tint(TINT[j % TINT.length]) : mixA(col, j % 2 ? [255,255,255] : [0,0,0], .02); if (focus && focus.sub != null && k === focus.niche && rk !== k+'|'+focus.sub) pc = desat(pc, .75, .88); c.fillStyle = rgb(pc); c.beginPath(); list.forEach(ci => p({type:'Polygon', coordinates: cells[ci]})); c.fill(); }); });
    colorTex.needsUpdate = true; dirty = true;
  }

  // ---- camera ----
  let W = 0, H = 0, dpr = 1, dist = 3.25, fitDist = 3.25, userZoomed = false, Q = new THREE.Quaternion(), dirty = true, lastTouch = 0, anim = null, hover = null, hoverNiche = null, hits = [], reserved = [], center = [0, 0], goal = [0, 0], corridor = {w: 400, h: 400}, elastic = {x: 0, y: 0};
  const DMIN = 1.12, DMAX = 6;
  function resize() { const r = host.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); ov.width = W*dpr; ov.height = H*dpr; octx.setTransform(dpr,0,0,dpr,0,0); layout(); }
  // Usable corridor = the map area not covered by floating panels / bottom sheets; the camera is offset to its centre.
  function layout() {
    const rect = el => { const e = document.querySelector(el); if (!e || e.hidden || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width && r.height ? {x: r.left, y: r.top, w: r.width, h: r.height} : null; };
    reserved = ['#discover', '#panel', '.legend', '.mctl', '.brand', '.vswitch', '.zstack', '#chanceOv', '#tableOv', '#filterPop', '#focusBar', '#mSearch', '#countPill', '#spot'].map(rect).filter(Boolean);
    const L = rect('#discover'), R = rect('#panel'), F = rect('#focusBar'), S = rect('#spot');
    let x0, x1, y0, y1;
    if (W >= 761) { x0 = (L ? L.x + L.w : 0) + 24; x1 = (R ? R.x : W) - 24; y0 = (F ? F.y + F.h : 72) + 12; y1 = S ? S.y - 12 : H - 84; }
    else { const tops = [L, R, S].filter(r => r && r.y > H*.15).map(r => r.y); x0 = 12; x1 = W - 12; y0 = 64; y1 = Math.max(y0 + 120, (tops.length ? Math.min(...tops) : H) - 12); }
    if (HERO) { x0 = y0 = 26; x1 = W - 26; y1 = H - 62; }
    corridor = {w: Math.max(160, x1 - x0), h: Math.max(120, y1 - y0)}; const cx = (x0 + x1)/2, cy = (y0 + y1)/2;
    const vf = 36*D2R/2, fpx = H/(2*Math.tan(vf)), beta = Math.atan(Math.min(corridor.w, corridor.h)*.5/fpx);
    fitDist = Math.min(DMAX, Math.max(mobile ? 1.9 : 2.4, mobile ? 1/Math.sin(beta*1.06) : 1.1/Math.sin(beta))); if (!userZoomed && !focus) dist = fitDist;
    nicheFitCache = {}; if (focus) { focusLimits(focus); if (focus.sub != null) capToParent(focus); }
    goal = [cx, cy]; if (!focus && !userZoomed) center = goal.slice(); applyView(); }
  function applyView() { camera.aspect = W/Math.max(1, H); camera.setViewOffset(W, H, W/2 - center[0] - elastic.x, H/2 - center[1] - elastic.y, W, H); camera.updateProjectionMatrix(); dirty = true; }
  // Free trackball orientation in the world view: the world is a quaternion, so it can turn any way (no upright axis).
  const Z = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
  const turnToward = (ll, base = Q) => { const v = llToV(ll[0], ll[1]).applyQuaternion(base); return new THREE.Quaternion().setFromUnitVectors(v.normalize(), Z).multiply(base); };
  function lookAt(ll, ms = 700, d) { const tq = turnToward(ll);
    if (d) userZoomed = true; if (!ms || reduce) { Q.copy(tq); if (d) dist = d; dirty = true; return; } anim = {t0: performance.now(), ms, fq: Q.clone(), tq, fD: dist, tD: d ?? dist}; }
  const rotateBy = (axis, ang) => { Q.premultiply(new THREE.Quaternion().setFromAxisAngle(axis, ang)); dirty = true; };
  const touch = () => { lastTouch = performance.now(); };

  // ---- focus lock (design/astra-focus/focus.md) ----
  // Zooming into a niche locks navigation to it; zooming further into a sub-niche nests a second lock inside.
  // While locked, drag pans a surface target t (unit vector in globe space) and the pose is derived from t with a
  // parallel-transported "up" vector, so the view stays upright and never slides into a neighbouring niche.
  let focus = null, hooks = {}, fling = null, lastLoc = '', locT = 0;
  const fpx = () => H/(2*Math.tan(18*D2R));
  const V = ll => llToV(ll[0], ll[1]);
  const expMap = (t, s) => { const th = s.length(); if (th < 1e-9) return t.clone(); return t.clone().multiplyScalar(Math.cos(th)).add(s.clone().multiplyScalar(Math.sin(th)/th)).normalize(); };
  const cellOfV = v => nearestCell(vToLL(v));
  const domainOf = (niche, sub) => { const set = new Set(); (T.nicheCells[niche] || []).forEach(c => { if (sub == null || T.region.get(c) === niche+'|'+sub) set.add(c); }); return set; };
  function frameAt(F, t) { const q = new THREE.Quaternion().setFromUnitVectors(F.t0, t); const u = F.U0.clone().applyQuaternion(q); u.sub(t.clone().multiplyScalar(u.dot(t))).normalize(); return {u, r: u.clone().cross(t).normalize()}; }
  function poseQ(F, t) { const {u, r} = frameAt(F, t), m = new THREE.Matrix4().makeBasis(r, u, t).transpose(); return new THREE.Quaternion().setFromRotationMatrix(m); }
  function focusLimits(F) {
    const sites3 = [...F.domain].map(c => new THREE.Vector3(...[0,0,0]).copy(V(sites[c])));
    const cellR = Math.sqrt(4*Math.PI/N)*.6, ang = sites3.map(v => Math.acos(Math.min(1, v.dot(F.c0 || F.t0)))).sort((a, b) => a - b); let alpha = (ang[Math.floor(ang.length*.85)] ?? 0) + cellR;
    alpha = Math.min(alpha, 80*D2R); const beta = Math.atan(Math.min(corridor.w, corridor.h)*.5/fpx()), rho = 1.07, g = Math.min(alpha, Math.PI/2 - beta);
    const Dfit = Math.max(DMIN + .04, rho*(Math.cos(g) + Math.sin(g)/Math.tan(beta)), rho/Math.cos(alpha) + .01);
    F.lim = {fit: Dfit, min: Math.max(DMIN, 1 + .5*(Dfit - 1)), max: 1 + 1.15*(Dfit - 1), exit: 1 + 1.35*(Dfit - 1)}; return F.lim; }
  function makeFocus(niche, sub, opts = {}) {
    const domain = domainOf(niche, sub); if (!domain.size) return null;
    let t0 = V(sub != null ? T.provCent[niche+'|'+sub] : T.cent[niche]);
    if (!domain.has(cellOfV(t0))) { let best = null, bd = -2; domain.forEach(c => { const v = V(sites[c]), d = v.dot(t0); if (d > bd) { bd = d; best = v; } }); t0 = best; }
    const c0 = t0.clone(); if (opts.t) t0 = opts.t.clone();
    let U0 = opts.u ? opts.u.clone() : Y.clone(); U0.sub(t0.clone().multiplyScalar(U0.dot(t0)));
    if (U0.length() < .15) { U0 = Y.clone().applyQuaternion(Q.clone().invert()); U0.sub(t0.clone().multiplyScalar(U0.dot(t0))); }
    U0.normalize(); const F = {niche, sub, domain, t0, U0, c0, t: t0.clone()}; focusLimits(F); if (sub != null) capToParent(F); return F; }
  // a sub-niche lock always sits clearly inside its niche's zoom range, so entering/leaving it is a distinct step
  function capToParent(F) { const P = {niche: F.niche, domain: domainOf(F.niche, null), t0: V(T.cent[F.niche])}; focusLimits(P);
    const pf = P.lim.fit, fit = Math.min(F.lim.fit, 1 + .52*(pf - 1)); F.lim = {fit, min: DMIN, max: 1 + .8*(pf - 1), exit: 1 + .92*(pf - 1)}; }
  const curUp = () => { const inv = Q.clone().invert(); return Y.clone().applyQuaternion(inv); };
  const curCenterV = () => Z.clone().applyQuaternion(Q.clone().invert()).normalize();
  function setFocus(F, how = 'fly', ms = 420) {
    const prevNiche = focus?.niche, prevSub = focus?.sub; focus = F; fling = null; elastic.x = elastic.y = 0; applyView();
    if (F) { userZoomed = true; const tq = poseQ(F, F.t);
      if (how === 'fly' && !reduce) anim = {t0: performance.now(), ms, fq: Q.clone(), tq, fD: dist, tD: F.lim.fit, logd: true};
      else if (how === 'snap') { anim = {t0: performance.now(), ms: 220, fq: Q.clone(), tq, fD: dist, tD: Math.min(Math.max(dist, F.lim.min), F.lim.max), logd: true}; }
      else if (how !== 'hold') { Q.copy(tq); if (how !== 'keep') dist = F.lim.fit; } }
    if ((F?.niche ?? null) !== (prevNiche ?? null) || (F?.sub ?? null) !== (prevSub ?? null)) rebake();
    hooks.focus?.(F ? {niche: F.niche, sub: F.sub} : null); dirty = true; }
  function enterFocus(niche, sub = null, how = 'fly') { if (!T || niche === UNTAGGED) return;
    if (how === 'keep') { const F = makeFocus(niche, null, {t: curCenterV(), u: curUp()}); if (F) setFocus(F, 'keep'); return; }
    const list = dots.filter(d => d.niche === niche && (sub == null || d.region === niche + '|' + sub)); if (sub != null && list.length) return flyToWork(list[0].a);
    const F = makeFocus(niche, null); if (F) setFocus(F, how); }
  // fly to one work: its peak ends in the middle of the free map area, close enough to read its card
  function flyToWork(a, ms = 520) { const d = dots.find(x => x.a === a); if (!d) return; halt(); const t = V(d.ll).normalize();
    if (!focus || focus.niche !== d.niche) { const F = makeFocus(d.niche, null); if (!F) return; F.t = t; setFocus(F, 'hold'); }
    focus.t = t; const D = Math.min(dist, 1 + .6*(focus.lim.fit - 1)); spotNow(a);
    if (reduce) { dist = D; Q.copy(poseQ(focus, t)); dirty = true; return; }
    anim = {t0: performance.now(), ms, fq: Q.clone(), tq: poseQ(focus, t), fD: dist, tD: Math.max(D, focus.lim.min), logd: true}; }
  // a finger stops a running flight: carry on from what is on screen, not from where the flight was going
  function halt() { fling = null; if (!anim) return; anim = null; if (focus) { focus.t0 = curCenterV(); focus.t = focus.t0.clone(); const u = curUp(); u.sub(focus.t0.clone().multiplyScalar(u.dot(focus.t0))); if (u.length() > .05) focus.U0 = u.normalize(); } }
  // how far a view centre is outside the locked field (0 inside)
  function outside(v) { if (focus.domain.has(cellOfV(v))) return 0; let bd = -2; focus.domain.forEach(c => { const d = V(sites[c]).dot(v); if (d > bd) bd = d; }); return Math.acos(Math.min(1, bd)); }
  const SLACK = Math.sqrt(4*Math.PI/N)*1.2;
  function clampToDomain(v, domain, niche, sub) { if (domain.has(cellOfV(v))) return v; let best = null, bd = -2; domain.forEach(c => { const w = V(sites[c]), d = w.dot(v); if (d > bd) { bd = d; best = w; } }); return best || v; }
  function exitFocus(toWorld) { // one level up: sub-niche → niche, niche → world
    if (!focus) return;
    if (focus.sub != null && !toWorld) { const F = makeFocus(focus.niche, null, {t: focus.t, u: frameAt(focus, focus.t).u}); setFocus(F, dist > F.lim.max ? 'snap' : 'keep'); return; }
    focus = null; fling = null; elastic.x = elastic.y = 0; applyView(); rebake(); hooks.focus?.(null);
    anim = {t0: performance.now(), ms: 280, fq: Q.clone(), tq: Q.clone(), fD: dist, tD: fitDist, logd: true}; userZoomed = false; dirty = true; }
  // pan by screen pixels: land follows the pointer; blocked at the domain edge (slides along it), overflow → elastic
  function pan(dx, dy, allowElastic) {
    if (!focus) return {blocked: false};
    const a = Math.max(.02, dist - 1), k = a/fpx(); let rest = Math.hypot(dx, dy); if (!rest) return {blocked: false};
    const n = Math.ceil(rest*k/.008), sx = dx/n, sy = dy/n; let blocked = false, ox = 0, oy = 0; const room = Math.max(SLACK, outside(focus.t) + 1e-4), ok = v => focus.domain.has(cellOfV(v)) || outside(v) <= room;
    for (let i = 0; i < n; i++) { const {u, r} = frameAt(focus, focus.t), step = r.clone().multiplyScalar(-sx*k).add(u.clone().multiplyScalar(sy*k));
      let c = expMap(focus.t, step); if (ok(c)) { focus.t = c; continue; }
      const cx = expMap(focus.t, r.clone().multiplyScalar(-sx*k)), cy = expMap(focus.t, u.clone().multiplyScalar(sy*k));
      if (ok(cx)) { focus.t = cx; oy += sy; } else if (ok(cy)) { focus.t = cy; ox += sx; } else { ox += sx; oy += sy; } blocked = true; }
    if (allowElastic && blocked) { elastic.rawX = (elastic.rawX || 0) + ox; elastic.rawY = (elastic.rawY || 0) + oy; const L = mobile ? 24 : 32, rb = v => Math.sign(v)*L*(1 - Math.exp(-Math.abs(v)/L)); elastic.x = rb(elastic.rawX); elastic.y = rb(elastic.rawY); applyView(); }
    Q.copy(poseQ(focus, focus.t)); dirty = true;
    if (blocked && (ox || oy)) pushEdge(ox, oy); else if (!blocked) push.mag *= .6;
    return {blocked, ox, oy}; }
  // push-through: keep pushing against the lock's edge and, past a threshold, the lock hops to the neighbouring area
  const push = {mag: 0, dir: null, target: null, dx: 0, dy: 0, t: 0};
  const PUSH_N = () => mobile ? 110 : 140;
  function neighborAcross(dir) { // walk from the lock centre along dir until land of another area
    for (let th = .004; th < .6; th += .004) { const p = expMap(focus.t, dir.clone().multiplyScalar(th)), c = cellOfV(p); if (focus.domain.has(c)) continue;
      const owner = T.nicheOwner.get(c); if (owner == null || owner === UNTAGGED) continue;
      if (focus.sub != null) { const ri = T.regionInfo[T.region.get(c)]; if (ri && ri.niche === owner) return {niche: owner, sub: SUBS[owner]?.length > 1 ? ri.idx : null, t: p, label: owner === focus.niche ? ri.label : owner}; }
      if (owner !== focus.niche) return {niche: owner, sub: null, t: p, label: owner}; }
    return null; }
  function pushEdge(ox, oy) {
    const {u, r} = frameAt(focus, focus.t), dir = r.clone().multiplyScalar(-ox).add(u.clone().multiplyScalar(oy)); if (dir.lengthSq() < 1e-12) return; dir.normalize();
    if (!push.dir || push.dir.dot(dir) < .85) { push.dir = dir; push.target = neighborAcross(dir); push.mag = Math.min(push.mag, 20); }
    push.dx = -ox; push.dy = -oy; push.t = performance.now();
    if (!push.target) return; push.mag += Math.hypot(ox, oy); dirty = true;
    if (push.mag >= PUSH_N()) { const tg = push.target, d = domainOf(tg.niche, tg.sub), F = makeFocus(tg.niche, tg.sub, {t: clampToDomain(tg.t, d), u: frameAt(focus, focus.t).u});
      resetPush(); if (!F) return; const keepD = Math.min(Math.max(dist, F.lim.min), F.lim.max); setFocus(F, 'keep'); dist = keepD; Q.copy(poseQ(F, F.t)); spring = null; try { navigator.vibrate?.(12); } catch {} } }
  const resetPush = () => { push.mag = 0; push.dir = null; push.target = null; dirty = true; };
  function drawPushHint() { // a small "next area" chip at the edge being pushed, with progress
    if (!focus || !push.target || push.mag < 12) return; const k = Math.min(1, push.mag/PUSH_N()), L = Math.hypot(push.dx, push.dy) || 1, ux = push.dx/L, uy = push.dy/L;
    const R = Math.min(W - 120, H - 160)/2, x = Math.max(70, Math.min(W - 70, center[0] + ux*R)), y = Math.max(70, Math.min(H - 90, center[1] + uy*R));
    const title = '→ ' + push.target.label; octx.font = `700 13px ${JP}`; const w = Math.min(260, octx.measureText(title).width + 64), h = 40, bx = x - w/2, by = y - h/2;
    octx.save(); octx.globalAlpha = Math.min(1, .35 + k); octx.shadowColor = 'rgba(0,0,0,.3)'; octx.shadowBlur = 10; octx.fillStyle = colors.pill; rr(bx, by, w, h, 20); octx.fill(); octx.shadowColor = 'transparent';
    octx.strokeStyle = colors['g-sel']; octx.lineWidth = 2; octx.beginPath(); octx.roundRect(bx + 1, by + 1, w - 2, h - 2, 19); octx.globalAlpha = 1; octx.setLineDash([(w + h)*2*k, 9999]); octx.stroke(); octx.setLineDash([]);
    const EM = DATA.emoji, j = EM && (push.target.sub != null ? EM.subs[push.target.niche + '|' + push.target.sub] : EM.niches[push.target.niche]) , im = EM && glyphSheet('emoji');
    if (j != null && im?.complete && im.naturalWidth) { const S = EM.size, C = EM.cols; octx.fillStyle = colors.ink; octx.fillRect(bx + 10, by + 8, 24, 24); octx.drawImage(im, (j % C)*S, Math.floor(j/C)*S, S, S, bx + 10, by + 8, 24, 24); }
    octx.fillStyle = colors.pillInk; octx.textAlign = 'left'; octx.textBaseline = 'middle'; let t = title; while (octx.measureText(t).width > w - 52 && t.length > 3) t = t.slice(0, -2) + '…'; octx.fillText(t, bx + 42, by + h/2 + .5);
    octx.restore(); }
  // zoom keeping the land under (px,py) fixed, clamped to the lock's range; zooming out past the range unlocks one level,
  // zooming into a sub-niche nests a lock on it
  let gesture = {id: 0, changed: false}, nicheFitCache = {};
  const newGesture = () => { gesture = {id: gesture.id + 1, changed: false}; };
  function zoomFocus(f, px, py, latch = true) {
    const before = pickLL(px, py), nd = 1 + (dist - 1)*f;
    if (f > 1 && nd > focus.lim.exit) { if (latch && gesture.changed) { dist = focus.lim.exit; Q.copy(poseQ(focus, focus.t)); dirty = true; return; } gesture.changed = true; return exitFocus(); }
    dist = f > 1 ? Math.min(focus.lim.exit, nd) : Math.min(dist, Math.max(focus.lim.min, nd)); syncCam();
    if (before) for (let i = 0; i < 3; i++) { // turn the globe until that land is back under the point, keeping the view upright
      ndc.set(px/W*2 - 1, -(py/H)*2 + 1); ray.setFromCamera(ndc, camera); if (!ray.ray.intersectSphere(sph, hitP)) break;
      const w = hitP.clone().normalize(), aW = V(before).applyQuaternion(Q); if (aW.dot(w) < .2) break;
      const q2 = new THREE.Quaternion().setFromUnitVectors(aW, w).multiply(Q); focus.t = Z.clone().applyQuaternion(q2.invert()).normalize(); Q.copy(poseQ(focus, focus.t)); syncCam(); }
    dirty = true; }
  function syncCam() { world.quaternion.copy(Q); camera.position.set(0, 0, dist); camera.lookAt(0, 0, 0); world.updateMatrixWorld(); camera.updateMatrixWorld(); }
  const level = () => { if (!focus) return dist >= Math.min(2.8, fitDist*.86) ? 'world' : dist >= 1.8 ? 'niche' : dist >= 1.25 ? 'prov' : 'close';
    if (focus.sub == null) return dist >= 1 + .55*(focus.lim.fit - 1) ? 'niche' : dist >= 1.25 ? 'prov' : 'close';
    return dist >= 1.25 ? 'prov' : 'close'; };
  const tmpV = new THREE.Vector3(), camW = new THREE.Vector3();
  function project(ll, lift = .002) { const h = heightAt(ll); tmpV.copy(llToV(ll[0], ll[1], 1 + h + lift)).applyMatrix4(world.matrixWorld);
    const facing = tmpV.clone().normalize().dot(camW.copy(camera.position).sub(tmpV).normalize()); if (facing < .1) return null;
    tmpV.project(camera); if (tmpV.z > 1) return null; return [(tmpV.x+1)/2*W, (1-tmpV.y)/2*H, facing]; }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  // analytic unit-sphere pick (spec §4): cheap and stable, so terrain slopes never shift the zoom anchor
  const sph = new THREE.Sphere(new THREE.Vector3(), 1.004), hitP = new THREE.Vector3();
  function pickLL(mx, my) { ndc.set(mx/W*2-1, -(my/H)*2+1); ray.setFromCamera(ndc, camera); const h = ray.ray.intersectSphere(sph, hitP); return h ? vToLL(world.worldToLocal(hitP.clone())) : null; }
  function nicheAt(mx, my) { const ll = pickLL(mx, my); if (!ll) return null; const c = nearestCell(ll); return T?.nicheOwner.has(c) ? {niche: T.nicheOwner.get(c), info: T.regionInfo[T.region.get(c)]} : null; }

  // ---- overlay: borders, cards, app pins ----
  const sheets = {}; const iconSheet = s => { if (!sheets[s]) { const im = new Image(); im.onload = () => { dirty = true; }; im.src = `media/icons-${s}.webp`; sheets[s] = im; } return sheets[s]; };
  const JP = '"Noto Sans JP","Hiragino Kaku Gothic ProN",sans-serif', NUM = 'Inter,"Noto Sans JP",sans-serif';
  const rr = (x, y, w, h, r) => { octx.beginPath(); octx.roundRect(x, y, w, h, r); };
  function strokeSegs(segs, color, width, alpha = 1, dash) { octx.beginPath(); let n = 0;
    for (const s of segs) { const [a, b] = s.seg || s; const p = project(a, .0008), q = project(b, .0008); if (!p || !q) continue; if (Math.abs(p[0]-q[0]) + Math.abs(p[1]-q[1]) > Math.max(W, H)) continue; octx.moveTo(p[0], p[1]); octx.lineTo(q[0], q[1]); n++; }
    if (!n) return; octx.setLineDash(dash || []); octx.globalAlpha = alpha; octx.strokeStyle = color; octx.lineWidth = width; octx.lineCap = 'round'; octx.lineJoin = 'round'; octx.stroke(); octx.globalAlpha = 1; octx.setLineDash([]); }
  const fmtRev = () => '';
  function measure(title, meta, w0, w1) { octx.font = `600 13px ${JP}`; const a = octx.measureText(title).width; octx.font = `400 11px ${JP}`; const b = octx.measureText(meta).width; return Math.min(w1, Math.max(w0, Math.ceil(Math.max(a, b)) + 34)); }
  function card(c) {
    const isH = hover?.id === c.id, sel = c.niche === selected && (c.kind === 'niche' || c.sub === selSub);
    octx.save(); octx.shadowColor = 'rgba(16,32,48,.18)'; octx.shadowBlur = isH ? 18 : 14; octx.shadowOffsetY = isH ? 5 : 4; octx.fillStyle = colors.card; rr(c.x, c.y - (isH ? 1 : 0), c.w, c.h, 12); octx.fill(); octx.restore();
    octx.lineWidth = 1; octx.strokeStyle = sel || c.opp ? colors.opp : colors.line; rr(c.x+.5, c.y+.5 - (isH ? 1 : 0), c.w-1, c.h-1, 12); octx.stroke();
    const y = c.y - (isH ? 1 : 0); octx.fillStyle = colors['dot-'+(c.type||'none')]; octx.beginPath(); octx.arc(c.x+15, y+19, 3, 0, 2*Math.PI); octx.fill();
    octx.textAlign = 'left'; octx.textBaseline = 'alphabetic'; octx.fillStyle = colors.ink; octx.font = `600 ${c.kind==='niche'?13:12}px ${JP}`;
    let t = c.title; while (octx.measureText(t).width > c.w - 34 - (c.opp ? 46 : 0) && t.length > 2) t = t.slice(0, -2) + '…'; octx.fillText(t, c.x+24, y+23);
    octx.font = `400 11px ${JP}`; octx.fillStyle = colors['ink-2']; octx.fillText(c.meta, c.x+24, y+41);
    if (c.opp) { octx.font = `600 10px ${JP}`; const bw = octx.measureText('チャンス').width + 10; octx.fillStyle = colors.opp; octx.globalAlpha = .14; rr(c.x+c.w-bw-8, y+9, bw, 17, 6); octx.fill(); octx.globalAlpha = 1; octx.textAlign = 'center'; octx.fillText('チャンス', c.x+c.w-8-bw/2, y+21.5); }
  }
  function name(c) { octx.font = `500 13px ${JP}`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineWidth = 2.5; octx.lineJoin = 'round'; octx.strokeStyle = colors.halo; octx.strokeText(c.title, c.ax, c.ay); octx.fillStyle = colors.labelInk; octx.fillText(c.title, c.ax, c.ay); }
  const DIRS = [[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]];
  // ---- region labels: anchored on the visible part of the region, sticky, faded, drawn as readable pills ----
  const labelState = new Map(); // id -> {a: alpha, x, y, w, h, title, seen}
  let lastLabelT = performance.now();
  const inReserved = (x, y) => reserved.some(r => x > r.x - 6 && x < r.x + r.w + 6 && y > r.y - 6 && y < r.y + r.h + 6);
  // A label is pinned to one geographic point (lon/lat) and re-projected every frame, so it moves with the globe.
  // The point is only re-chosen when it leaves the screen; candidates are the region's sample points plus probes of
  // what is under the screen right now (so a region filling the view always gets a label).
  let probeHits = {};
  function probeScreen() { probeHits = {}; const x0 = 40, x1 = W - 40, y0 = 40, y1 = H - 40;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const x = x0 + (x1 - x0)*(i + .5)/6, y = y0 + (y1 - y0)*(j + .5)/6; if (inReserved(x, y)) continue; const ll = pickLL(x, y); if (!ll) continue;
      const c = nearestCell(ll), k = T.nicheOwner.get(c); if (k == null) continue; (probeHits['n:'+k] ??= []).push(ll); const rk = T.region.get(c); if (rk) (probeHits['p:'+rk] ??= []).push(ll); } }
  const okPt = p => p && p[2] > .15 && p[0] > 28 && p[0] < W - 28 && p[1] > 24 && p[1] < H - 24 && !inReserved(p[0], p[1]);
  function anchorFor(id) {
    const st = labelState.get(id);
    if (st?.ll) { const p = project(st.ll, .004); if (okPt(p)) return {x: p[0], y: p[1], ll: st.ll}; }
    const c0 = T.anchors[id]?.[0]; if (c0) { const p = project(c0, .004); if (okPt(p)) return {x: p[0], y: p[1], ll: c0}; } // the region's own centre when on screen
    const cands = [...(T.anchors[id] || []), ...(probeHits[id] || [])]; let best = null, bd = Infinity;
    for (const ll of cands) { const p = project(ll, .004); if (!okPt(p)) continue; const d = Math.hypot(p[0] - center[0], p[1] - center[1]); if (d < bd) { bd = d; best = {x: p[0], y: p[1], ll}; } }
    return best;
  }
  // items: {id, title, prio, kind, niche, sub, size, strong, dot}
  let lens = null; // {score, rank (niche|sub), nicheScore, nicheRank} from the active 探し方
  const lensOf = it => { if (!lens) return it; const r = it.kind === 'prov' ? lens.rank[it.niche + '|' + it.sub] : lens.nicheRank[it.niche], sc = it.kind === 'prov' ? lens.score[it.niche + '|' + it.sub] : lens.nicheScore[it.niche];
    return {...it, lr: r, ls: sc, prio: it.prio + (r ? 1e8/r : -1e6)}; };
  function drawLabels(items, cap) { items = items.map(lensOf);
    const now = performance.now(), dt = Math.min(.1, (now - lastLabelT)/1000); lastLabelT = now;
    const placed = reserved.map(r => ({...r})), shown = new Set(), out = [];
    const free = b => b.x >= 6 && b.y >= 6 && b.x+b.w <= W-6 && b.y+b.h <= H-6 && !placed.some(o => b.x < o.x+o.w+8 && b.x+b.w+8 > o.x && b.y < o.y+o.h+6 && b.y+b.h+6 > o.y);
    const cands = items.map(it => { const a = anchorFor(it.id); if (!a) return null; octx.font = `${it.strong ? 700 : 600} ${it.size}px ${JP}`; const ph = mobile ? 28 : 28, E = emblemSize(), pw = Math.min(mobile ? Math.min(240, W - 32) : 260, Math.ceil(octx.measureText(it.title).width) + 24), w = Math.max(pw, E), h = ph + E + 3;
      return {...it, ax: a.x, ay: a.y - (E + 3)/2, ll: a.ll, w, h, pw, was: (labelState.get(it.id)?.a || 0) > .4}; }).filter(Boolean);
    cands.sort((a, b) => (b.was - a.was) || (b.prio - a.prio));
    for (const c of cands) { if (out.length >= cap) break; const prev = labelState.get(c.id);
      const offs = [[0,0],[0,-(c.h+4)],[0,c.h+4],[-(c.w/2+8),0],[c.w/2+8,0]];
      const order = prev?.off != null ? [prev.off, ...offs.keys()].filter((v, i, a) => a.indexOf(v) === i) : [...offs.keys()];
      let ok = false; for (const oi of order) { const [ox, oy] = offs[oi], b = {x: c.ax + ox - c.w/2, y: c.ay + oy - c.h/2, w: c.w, h: c.h}; if (free(b)) { placed.push(b); out.push({...c, ...b, off: oi}); shown.add(c.id); ok = true; break; } }
      // near the screen edge: slide the label inward rather than dropping it to an icon
      if (!ok) { const b = {x: Math.max(8, Math.min(W - 8 - c.w, c.ax - c.w/2)), y: Math.max(8, Math.min(H - 8 - c.h, c.ay - c.h/2)), w: c.w, h: c.h}; if (Math.abs(b.x - (c.ax - c.w/2)) < c.w*.6 && free(b)) { placed.push(b); out.push({...c, ...b, off: 0}); shown.add(c.id); ok = true; } }
      if (!ok && !c.strong) { const E = emblemSize(), b = {x: c.ax - E/2, y: c.ay - E/2, w: E, h: E}; if (free(b)) { placed.push(b); out.push({...c, ...b, iconOnly: true, off: 0}); shown.add(c.id); } } }
    let animating = false;
    for (const c of out) { const st = labelState.get(c.id) || {a: 0}; st.a = Math.min(1, st.a + dt/.18); Object.assign(st, {x: c.x, y: c.y, w: c.w, h: c.h, c, ll: c.ll, off: c.off}); labelState.set(c.id, st); if (st.a < 1) animating = true; }
    for (const [id, st] of labelState) if (!shown.has(id)) {
      // fading labels keep riding on their geographic point
      const p = st.ll && project(st.ll, .004); if (p && st.c) { const [ox, oy] = st.c.iconOnly ? [0, 0] : [[0,0],[0,-(st.h+4)],[0,st.h+4],[-(st.w/2+8),0],[st.w/2+8,0]][st.off ?? 0]; st.x = p[0] + ox - st.w/2; st.y = p[1] + oy - st.h/2 - (st.c.iconOnly ? 0 : (emblemSize() + 3)/2); }
      st.a -= dt/.25; if (st.a <= 0 || !p) { if (!st.keep) { st.a = 0; } } if (st.a <= 0) { st.a = 0; if (!st.ll || !p) labelState.delete(id); } else animating = true; }
    for (const [id, st] of labelState) { const c = st.c; if (!c || st.a <= 0) continue; pill(c, st.x, st.y, st.w, st.h, st.a); if (shown.has(id)) hits.push({...c, x: st.x, y: st.y, kind: c.kind}); }
    if (animating) dirty = true;
  }
  // Icon sprites loaded on demand from media/<name>.png (here only the emoji emblem sheet).
  const glyphSheets = {}; const glyphSheet = f => { if (!glyphSheets[f]) { const im = new Image(); im.onload = () => { dirty = true; }; im.src = `media/${f}.png`; glyphSheets[f] = im; } return glyphSheets[f]; };
  const TILE_LIGHT = {};
  const hexRgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec(String(h).trim()); if (!m) return [152,167,172]; const n = parseInt(m[1], 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const mix = (c, base, t) => { const a = hexRgb(c), b = hexRgb(base); return `rgb(${a.map((v, i) => Math.round(v*t + b[i]*(1-t))).join(',')})`; };
  const isLight = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'light';
  // Big full-colour emblem (Fluent 3D emoji, media/emoji.png) above a name pill.
  const emblemSize = () => mobile ? 44 : 50;
  function emojiFor(c) { const EM = DATA.emoji; if (!EM) return null;
    if (c.kind === 'prov') { if (c.title === 'その他') return null; const j = EM.subs[c.niche + '|' + c.sub]; if (j != null) return j; }
    return EM.niches[c.niche] ?? null; }
  function pill(c, x, y, w, h, a) {
    const light = isLight(), cat = c.dot || 'none', catCol = colors['dot-' + cat], E = emblemSize(), ph = 28;
    octx.save(); octx.globalAlpha = lens && !c.ls ? a*.5 : a;
    const ex = x + (w - E)/2, ey = y, top3 = lens && c.lr && c.lr <= 3;
    // emblem: rounded plate tinted by category, coloured emoji inside, small pointer down to the name
    octx.shadowColor = light ? 'rgba(24,40,47,.22)' : 'rgba(0,0,0,.38)'; octx.shadowBlur = 10; octx.shadowOffsetY = 3;
    // MGC marker: square black tile with a white shape, like the logo; blue when selected
    octx.fillStyle = '#FFFFFF'; octx.fillRect(ex - 2, ey - 2, E + 4, E + 4); octx.shadowColor = 'transparent';
    octx.fillStyle = c.strong || hover?.id === c.id ? colors['g-sel'] : colors.ink; octx.fillRect(ex, ey, E, E);
    const j = emojiFor(c), im = DATA.emoji && glyphSheet('emoji');
    if (j != null && im?.complete && im.naturalWidth) { const S = DATA.emoji.size, C = DATA.emoji.cols || 1e9; octx.drawImage(im, (j % C)*S, Math.floor(j / C)*S, S, S, ex, ey, E, E); }
    else { octx.fillStyle = '#fff'; for (let k = -1; k <= 1; k++) { octx.beginPath(); octx.arc(ex + E/2 + k*7, ey + E/2, 2.6, 0, 2*Math.PI); octx.fill(); } }
    if (top3) { const bx = ex - 6, by = ey - 6; octx.fillStyle = '#E8BC60'; octx.beginPath(); octx.arc(bx + 9, by + 9, 10, 0, 2*Math.PI); octx.fill(); octx.fillStyle = '#2A2108'; octx.font = `800 12px ${NUM}`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.fillText(c.lr, bx + 9, by + 9.5); }
    if (!c.iconOnly) {
      const pw = c.pw || w, px = x + (w - pw)/2, py = y + E + 3;
      octx.shadowColor = light ? 'rgba(24,40,47,.12)' : 'rgba(0,0,0,.20)'; octx.shadowBlur = 6; octx.shadowOffsetY = 2; octx.fillStyle = colors.pill; rr(px, py, pw, ph, ph/2); octx.fill(); octx.shadowColor = 'transparent';
      octx.lineWidth = 1; octx.strokeStyle = c.strong ? colors['g-sel'] : light ? 'rgba(24,40,47,.16)' : 'rgba(238,244,242,.12)'; rr(px + .5, py + .5, pw - 1, ph - 1, ph/2); octx.stroke();
      octx.font = `${c.strong ? 700 : 600} ${c.size}px ${JP}`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.fillStyle = colors.pillInk;
      let t = c.title; while (octx.measureText(t).width > pw - 22 && t.length > 2) t = t.slice(0, -2) + '…'; octx.fillText(t, px + pw/2, py + ph/2 + .5);
      if (c.ls != null) { octx.font = `700 11px ${NUM}`; const sw = octx.measureText(String(c.ls)).width + 12, sx = px + pw - 2, sy = py - 7; octx.fillStyle = top3 ? '#E8BC60' : colors['panel-solid']; rr(sx - sw/2, sy, sw, 16, 8); octx.fill(); octx.fillStyle = top3 ? '#2A2108' : colors.ink; octx.textAlign = 'center'; octx.fillText(c.ls, sx, sy + 8.5); } }
    octx.restore();
  }
  const cardPrev = new Map();
  function place(items) { // 8 candidates, 12px separation, leader ≤48px; hide what doesn't fit
    const placed = reserved.map(r => ({...r})), out = [];
    const free = b => b.x >= 8 && b.y >= 8 && b.x+b.w <= W-8 && b.y+b.h <= H-8 && !placed.some(o => b.x < o.x+o.w+12 && b.x+b.w+12 > o.x && b.y < o.y+o.h+12 && b.y+b.h+12 > o.y);
    for (const it of items) { const {w, h, ax, ay} = it; let spot = null;
      if (it.kind === 'name') { const b = {x: ax-w/2, y: ay-h/2, w, h}; if (free(b)) spot = b; }
      else { const pv = cardPrev.get(it.id); if (pv) { const [gap, dx, dy] = pv, x = dx > 0 ? ax + gap : dx < 0 ? ax - gap - w : ax - w/2, y = dy > 0 ? ay + gap : dy < 0 ? ay - gap - h : ay - h/2, b = {x, y, w, h}; if (free(b)) spot = {...b, pv}; }
      if (!spot) for (const gap of it.gaps || [12, 30, 48]) { for (const [dx, dy] of DIRS) { const x = dx > 0 ? ax + gap : dx < 0 ? ax - gap - w : ax - w/2, y = dy > 0 ? ay + gap : dy < 0 ? ay - gap - h : ay - h/2, b = {x, y, w, h}; if (free(b)) { spot = {...b, pv: [gap, dx, dy]}; break; } } if (spot) break; } }
      if (spot) { placed.push(spot); out.push({...it, ...spot}); if (spot.pv) cardPrev.set(it.id, spot.pv); } }
    return out;
  }
  function drawOverlay() {
    octx.clearRect(0, 0, W, H); hits = []; if (!T) return; probeScreen();
    const lv = level(), z = lv === 'world' ? .9 : lv === 'niche' ? 1 : 1.15;
    // cartographic hierarchy (plan §5): quiet coast and niche lines, sub-niche lines only inside the scope in view,
    // selection = pale under-stroke + gold line (no black casing, no glow)
    strokeSegs(T.coast, colors['g-coast'], 1.2, .9);
    // sub-niche boundaries: two-tone line (pale under-stroke + dark core) inside the niche in scope, so territories read clearly
    { const scopeN = focus?.niche || selected; if (scopeN || lv !== 'world') { const segs = scopeN ? T.rb.filter(r => r.niche === scopeN) : T.rb, k = scopeN ? 1 : .6;
      strokeSegs(segs, colors['g-sel-under'], 3.6*k, .75); strokeSegs(segs, colors['g-prov-strong'], 1.5*k, .9); } }
    strokeSegs(T.nb, colors['g-nb'], lv === 'world' ? .9 : 1.1, .65);
    if (hoverNiche && hoverNiche !== selected && T.edgesOf[hoverNiche]) { strokeSegs(T.edgesOf[hoverNiche], colors['g-sel-under'], 3.5, .8); strokeSegs(T.edgesOf[hoverNiche], colors['g-nb'], 1.6, .95); }
    if (selected && T.edgesOf[selected]) {
      const subSel = selSub != null && T.provEdges[selected+'|'+selSub];
      strokeSegs(T.edgesOf[selected], colors['g-sel-under'], 3.5, .85); strokeSegs(T.edgesOf[selected], colors['g-sel'], subSel ? 1.4 : 2, subSel ? .75 : 1);
      if (subSel) { strokeSegs(T.provEdges[selected+'|'+selSub], colors['g-sel-under'], 3.5, .85); strokeSegs(T.provEdges[selected+'|'+selSub], colors['g-sel'], 2); } }
    // focus vignette: a soft neutral edge inside the map corridor
    if (focus) { const g = octx.createRadialGradient(center[0], center[1], Math.min(W, H)*.35, center[0], center[1], Math.max(W, H)*.75); g.addColorStop(0, 'rgba(20,40,50,0)'); g.addColorStop(1, 'rgba(20,40,50,.06)'); octx.fillStyle = g; octx.fillRect(0, 0, W, H); }
    // inside a niche lock the sub-niche names sit on the land, large, like region names on a map
    if (focus || lv === 'prov' || lv === 'close') return drawWorks();
    const items = [];
    if (lv === 'world') {
      for (const [k, ll] of Object.entries(T.cent)) { const p = project(ll); if (!p) continue; const list = (T.byNiche[k] || []).filter(a => !filtering || dotHit.has(a.k)); if (!list.length) continue;
        const rev = 0, meta = tx.nProj(list.length) + tx.flagMeta(list);
        items.push({id:'n:'+k, kind:'niche', niche:k, type: seeds[k]?.type, title:k, meta, n:list.length, rev, ax:p[0], ay:p[1], facing:p[2], w: measure(k, meta, 184, 220), h: 64, opp: oppSet.has(k)}); }
      items.sort((a,b) => (b.niche === selected) - (a.niche === selected) || (b.n - a.n) || (a.niche < b.niche ? -1 : 1));
      const cards = []; // every field shows its icon at world view, none turns into a text card
      const used = new Set(cards.map(c => c.niche));
      const saved = reserved; reserved = reserved.concat(cards.map(c => ({x: c.x, y: c.y, w: c.w, h: c.h})));
      drawLabels(T.keys.filter(k => k !== UNTAGGED && !used.has(k) && (!filtering || (T.byNiche[k] || []).some(a => dotHit.has(a.k)))).map(k => ({id: 'n:'+k, kind: 'niche', niche: k, title: k, size: mobile ? 13 : 13, dot: seeds[k]?.type, strong: k === selected, prio: (k === selected ? 1e9 : 0) + (probeHits['n:'+k]?.length || 0)*1e4 + (oppSet.has(k) ? 1e3 : 0) + (T.byNiche[k]?.length || 0)/1e3})), mobile ? 6 : 12);
      reserved = saved;
      for (const c of cards) { leader(c); card(c); hits.push(c); }
    } else {
      const focusN = focus?.niche || selected || hoverNiche;
      for (const [rk, ll] of Object.entries(T.provCent)) { const info = T.regionInfo[rk], p = project(ll); if (!p || !info) continue; if (focusN && info.niche !== focusN) continue;
        const list = info.apps.filter(a => !filtering || dotHit.has(a.k)); if (!list.length) continue; const rev = 0, meta = tx.nProj(list.length) + tx.flagMeta(list);
        items.push({id:'p:'+rk, kind:'prov', niche: info.niche, sub: info.idx, type: seeds[info.niche]?.type, title: info.label, meta, n: list.length, rev, ax:p[0], ay:p[1], w: measure(info.label, meta, 160, 196), h: 58}); }
      items.sort((a,b) => (b.sub === selSub) - (a.sub === selSub) || b.n - a.n);
      const cards = place(items).slice(0, mobile ? 0 : 4);
      const saved = reserved; reserved = reserved.concat(cards.map(c => ({x: c.x, y: c.y, w: c.w, h: c.h})));
      drawLabels(T.keys.filter(k => k !== UNTAGGED && (k !== focusN || mobile)).map(k => ({id: 'n:'+k, kind: 'niche', niche: k, title: k, size: 13, dot: seeds[k]?.type, strong: k === selected, prio: (probeHits['n:'+k]?.length || 0)*1000 + (T.byNiche[k]?.length || 0)})), mobile ? 6 : 10);
      reserved = saved;
      for (const c of cards) { leader(c); card(c); hits.push(c); }
    }
  }
  function leader(c) { const cx = Math.max(c.x, Math.min(c.ax, c.x+c.w)), cy = Math.max(c.y, Math.min(c.ay, c.y+c.h)); if (Math.hypot(cx-c.ax, cy-c.ay) < 4) return;
    octx.beginPath(); octx.moveTo(c.ax, c.ay); octx.lineTo(cx, cy); octx.strokeStyle = colors['ink-2']; octx.globalAlpha = .55; octx.lineWidth = 1; octx.stroke(); octx.globalAlpha = 1;
    octx.fillStyle = colors.card; octx.beginPath(); octx.arc(c.ax, c.ay, 4, 0, 2*Math.PI); octx.fill(); octx.strokeStyle = colors.opp; octx.lineWidth = 2; octx.stroke(); }
  function drawProvinceNames(niche, size, cap) {
    drawLabels(Object.keys(T.provCent).filter(rk => T.regionInfo[rk]?.niche === niche).map(rk => { const info = T.regionInfo[rk];
      return {id: 'p:'+rk, kind: 'prov', niche, sub: info.idx, title: info.label, size: 13, dot: seeds[niche]?.type, strong: info.idx === selSub, prio: (info.idx === selSub ? 1e9 : 0) + (probeHits['p:'+rk]?.length || 0)*1e7 + info.apps.length}; }), cap); }
  // Every work in view is a card: picture, title, what it is. It grows as you come closer. Tap: fly to it and open the popup.
  const pics = {}; const picOf = a => { const u = a.p.heroS || a.p.hero; if (!u) return null; if (!pics[u]) { const im = new Image(); im.onload = () => { dirty = true; }; im.src = u; pics[u] = im; } return pics[u]; };
  function lines(t, max, n) { const out = []; let cur = ''; for (const w of t.match(/[A-Za-z0-9.,'’&-]+\s?|\s|./g) || []) { if (cur && octx.measureText(cur + w).width > max) { out.push(cur.trim()); cur = w; if (out.length === n) break; } else cur += w; }
    if (out.length < n) { if (cur.trim()) out.push(cur.trim()); } else { let l = out[n - 1]; while (l && octx.measureText(l + '…').width > max) l = l.slice(0, -1); out[n - 1] = l + '…'; } return out; }
  // a work outside the view waits as a small card at the edge, on the side where it lies
  function edgeSpot(ll) { const t = V(ll).normalize(), {u, r} = frameAt(focus, focus.t); let x = t.dot(r), y = -t.dot(u); const m = Math.hypot(x, y) || 1; x /= m; y /= m;
    const hw = corridor.w/2 - 62, hh = corridor.h/2 - 42, k = Math.min(hw/Math.max(1e-3, Math.abs(x)), hh/Math.max(1e-3, Math.abs(y))); return [center[0] + x*k, center[1] + y*k, 1]; }
  function drawWorks() {
    const near = focus ? Math.min(1, Math.max(0, (focus.lim.fit - dist)/Math.max(.01, focus.lim.fit - focus.lim.min))) : 1;
    const w = Math.round(mobile ? 132 + 44*near : 172 + 52*near), ih = Math.round(w*.56), fs = mobile ? 13 : 14, items = [];
    const visN = new Set(Object.keys(probeHits).filter(k => k.startsWith('n:')).map(k => k.slice(2)));
    for (const d of dots) { if (filtering && !d.hit) continue; if (focus ? d.niche !== focus.niche : !visN.has(d.niche)) continue; let q = project(d.ll, .001), off = false; if (!q || q[0] < 0 || q[1] < 60 || q[0] > W || q[1] > center[1] + corridor.h/2) { if (!focus) continue; q = edgeSpot(d.ll); off = true; }
      octx.font = `700 ${fs}px ${JP}`; const tl = lines(a_name(d.a), w - 20, 2); octx.font = `400 ${fs - 2}px ${JP}`; const wl = lines(d.a.tag, w - 20, 2);
      items.push({id: 'app:' + d.a.k, kind: 'app', a: d.a, d, off, ax: q[0], ay: q[1], w, h: ih + 14 + tl.length*(fs + 4) + wl.length*(fs + 2) + 6, tl, wl, m: Math.hypot(q[0] - center[0], q[1] - center[1])}); }
    items.sort((x, y) => (y.a === spotA) - (x.a === spotA) || x.m - y.m);
    const shown = place(items.filter(c => !c.off)), ids = new Set(shown.map(c => c.id));
    // no room for the whole card: a small picture with its title, never nothing
    const rest = items.filter(c => !ids.has(c.id)).map(c => { octx.font = `700 12px ${JP}`; const t = lines(a_name(c.a), 104, 1); return {...c, id: c.id + ':s', small: true, tl: t, w: 116, h: 72, gaps: c.off ? [0, 30, 70, 120, 180] : [12, 40, 80, 130, 190]}; });
    const keep = reserved; reserved = reserved.concat(shown.map(c => ({x: c.x, y: c.y, w: c.w, h: c.h}))); const small = place(rest); reserved = keep;
    const all = [...small, ...shown].reverse();
    for (const c of all) { if (c.off) continue; leader({...c, kind: 'app'}); octx.fillStyle = colors['g-sel']; octx.beginPath(); octx.arc(c.ax, c.ay, 5, 0, 2*Math.PI); octx.fill(); octx.strokeStyle = '#fff'; octx.lineWidth = 2; octx.stroke(); }
    for (const c of all) { const on = c.a === spotA || hover?.id === c.id, ph = c.small ? 46 : ih, im = picOf(c.a);
      octx.save(); octx.shadowColor = 'rgba(10,10,15,.20)'; octx.shadowBlur = on ? 20 : 12; octx.shadowOffsetY = 4; octx.fillStyle = '#fff'; rr(c.x, c.y, c.w, c.h, 12); octx.fill(); octx.restore();
      octx.save(); rr(c.x, c.y, c.w, c.h, 12); octx.clip(); octx.fillStyle = '#EEF1F6'; octx.fillRect(c.x, c.y, c.w, ph);
      if (im?.complete && im.naturalWidth) { const k = Math.max(c.w/im.naturalWidth, ph/im.naturalHeight), sw = c.w/k, sh = ph/k; octx.drawImage(im, (im.naturalWidth - sw)/2, (im.naturalHeight - sh)/2, sw, sh, c.x, c.y, c.w, ph); }
      octx.restore(); octx.lineWidth = on ? 2.5 : 1; octx.strokeStyle = on ? colors['g-sel'] : 'rgba(10,10,15,.14)'; rr(c.x + .5, c.y + .5, c.w - 1, c.h - 1, 12); octx.stroke();
      octx.textAlign = 'left'; octx.textBaseline = 'alphabetic'; octx.fillStyle = colors.ink; let y = c.y + ph + (c.small ? 17 : fs + 8); octx.font = `700 ${c.small ? 12 : fs}px ${JP}`;
      for (const l of c.tl) { octx.fillText(l, c.x + (c.small ? 6 : 10), y); y += fs + 4; }
      if (!c.small) { octx.font = `400 ${fs - 2}px ${JP}`; octx.fillStyle = colors['ink-2']; for (const l of c.wl) { octx.fillText(l, c.x + 10, y); y += fs + 2; } }
      hits.push({id: c.id, kind: 'app', a: c.a, x: c.x, y: c.y, w: c.w, h: c.h}); }
  }
  const a_name = a => a.n;
  // the work the popup shows: the one you tapped, otherwise the one nearest the middle of the map
  let spotA = null, spotT = 0;
  function spotNow(a) { if (a === spotA) return; spotA = a; dirty = true; hooks.spot?.(a); }
  function spotNearest() { if (!focus) return spotNow(null); let best = null, bd = 1e9; const t = focus.t;
    for (const d of dots) { if (d.niche !== focus.niche || (filtering && !d.hit)) continue; let m = Math.acos(Math.min(1, V(d.ll).normalize().dot(t))); if (d.a === spotA) m *= .8; if (m < bd) { bd = m; best = d.a; } }
    spotNow(best); }

  // ---- loop & input ----
  let lastNow = 0, spring = null;
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(.05, (now - (lastNow || now))/1000); lastNow = now;
    if (push.mag && !pts.size && now - push.t > 350) resetPush();
    if (anim) { const k = Math.min(1, (now - anim.t0)/anim.ms), e = k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2; Q.slerpQuaternions(anim.fq, anim.tq, e);
      dist = anim.logd ? 1 + Math.exp(Math.log(anim.fD - 1) + (Math.log(anim.tD - 1) - Math.log(anim.fD - 1))*e) : anim.fD + (anim.tD-anim.fD)*e; dirty = true; touch(); if (k >= 1) anim = null; }
    if (fling && !pts.size) { const r = pan(fling.vx*dt, fling.vy*dt, false); push.mag = 0; if (r.blocked) { if (r.ox) fling.vx = 0; if (r.oy) fling.vy = 0; }
      const d = Math.exp(-dt/.18); fling.vx *= d; fling.vy *= d; if (Math.hypot(fling.vx, fling.vy) < 8) fling = null; }
    if (spring) { const w = 22, step = (x, v) => { const j = v + w*x, e = Math.exp(-w*dt); return [(x + j*dt)*e, (v - w*j*dt)*e]; };
      [elastic.x, spring.vx] = step(elastic.x, spring.vx); [elastic.y, spring.vy] = step(elastic.y, spring.vy); applyView();
      if (Math.abs(elastic.x) + Math.abs(elastic.y) < .3) { elastic.x = elastic.y = 0; spring = null; applyView(); } }
    if (onScreen && !reduce && !drag && !anim && !focus && !selected && level() === 'world' && now - lastTouch > IDLE_MS) rotateBy(Y, .0007);
    if (focus && now - locT > 200) { locT = now; const c = nearestCell(vToLL(focus.t)), ri = T.regionInfo[T.region.get(c)], lab = ri && ri.niche === focus.niche ? ri.label : ''; if (lab !== lastLoc) { lastLoc = lab; hooks.location?.(lab); } }
    if (!pts.size && now - spotT > 120 && !anim) { spotT = now; spotNearest(); }
    if (!pts.size && now - lastZoom > 260 && (Math.abs(goal[0] - center[0]) + Math.abs(goal[1] - center[1]) > .4)) { const e = reduce ? 1 : 1 - Math.exp(-dt/.09); center = [center[0] + (goal[0] - center[0])*e, center[1] + (goal[1] - center[1])*e]; applyView(); }
    if (!dirty) return; dirty = false;
    const zf = Math.min(1, Math.max(0, (2.2 - dist)/1.0)); terrainUniforms.uFine.value = 1; terrainUniforms.uBump.value = 1;
    terrainUniforms.uOctF.value = Math.min(mobile ? 4 : 6, 2.5 + Math.log2(Math.max(1, 2.4/Math.max(.05, dist - 1)))*1.4);
    atmo.material.uniforms.amt.value = glowA*Math.min(1, Math.max(0, (dist - 1.6)/1.2));
    syncCam(); mesh.modelViewMatrix.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld); terrainUniforms.uNM.value.getNormalMatrix(mesh.modelViewMatrix);
    renderer.render(scene, camera); drawOverlay(); drawPushHint();
  }
  let onScreen = true; // no turning (and no GPU work) while scrolled out of view
  let drag = null, moved = 0, pinch0 = 0, d0 = dist, pinchMid = null, pinchLL = null, vel = [], lastClick = {t: 0, x: 0, y: 0}; const pts = new Map();
  const pos = e => { const r = ov.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const hitAt = (x, y) => { for (let i = hits.length-1; i >= 0; i--) { const h = hits[i]; if (x >= h.x && x <= h.x+h.w && y >= h.y && y <= h.y+h.h) return h; } return null; };
  const surf = f => Math.max(DMIN, Math.min(DMAX, 1 + (dist - 1)*f));
  // world: entering a niche by zooming in over it locks onto it
  function worldZoom(f, px, py, pinching = false) { userZoomed = true; const before = pickLL(px, py), nd = Math.max(DMIN, Math.min(Math.max(fitDist*1.15, f < 1 ? dist : 0), 1 + (dist - 1)*f));
    // lock onto the niche under the cursor once zooming reaches the distance at which that niche fills the view
    if (f < 1 && before && !gesture.changed) { const c = nearestCell(before), k = T?.nicheOwner.get(c); const lim = k && k !== UNTAGGED ? (nicheFitCache[k] ??= makeFocus(k, null)?.lim) : null; if (lim && nd < Math.min(lim.fit, fitDist*.95)) { gesture.changed = true; dist = nd; hooks.select?.(k, null); enterFocus(k, null, 'keep'); zoomFocus(1, px, py, false); return; } }
    dist = nd; if (!pinching && before) anchorTo(before, px, py); dirty = true; }
  // rotate the globe so the geographic point ll sits exactly under screen point (px,py)
  function anchorTo(ll, px, py) { syncCam(); ndc.set(px/W*2-1, -(py/H)*2+1); ray.setFromCamera(ndc, camera); if (!ray.ray.intersectSphere(sph, hitP)) return;
    const w = hitP.clone().normalize(), aW = V(ll).applyQuaternion(Q); if (aW.dot(w) < .2) return; Q.premultiply(new THREE.Quaternion().setFromUnitVectors(aW, w)); dirty = true; }
  let lastZoom = 0;
  function zoomAtPoint(f, px, py) { touch(); halt(); lastZoom = performance.now(); if (focus) zoomFocus(f, px, py); else worldZoom(f, px, py); }
  ov.addEventListener('pointerdown', e => { touch(); halt(); spring = null; resetPush(); ov.setPointerCapture(e.pointerId); pts.set(e.pointerId, pos(e)); moved = 0; tip.hidden = true; vel = [];
    if (pts.size === 2) { newGesture(); const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a[0]-b[0], a[1]-b[1]); d0 = dist; pinchMid = [(a[0]+b[0])/2, (a[1]+b[1])/2]; pinchLL = pickLL(...pinchMid); moved += 99; fling = null; }
    drag = {x: e.clientX, y: e.clientY}; ov.classList.add('dragging'); });
  ov.addEventListener('pointermove', e => { touch(); const p = pos(e); if (pts.has(e.pointerId)) pts.set(e.pointerId, p);
    if (pts.size === 2) { // pinch: distance follows the finger spread (absolute from the gesture start), the land under the fingers stays under them
      const [a, b] = [...pts.values()], d = Math.max(10, Math.hypot(a[0]-b[0], a[1]-b[1])), mid = [(a[0]+b[0])/2, (a[1]+b[1])/2];
      const target = 1 + (d0 - 1)*pinch0/d, f = (target - 1)/Math.max(.001, dist - 1);
      if (focus) { pan(mid[0] - pinchMid[0], mid[1] - pinchMid[1], false); if (Math.abs(f - 1) > .002) zoomAtPoint(f, mid[0], mid[1]); pinchMid = mid; if (!focus) { d0 = dist; pinch0 = d; pinchLL = pickLL(...mid); } return; }
      touch(); halt(); worldZoom(f, mid[0], mid[1], true); if (focus) { d0 = dist; pinch0 = d; pinchMid = mid; return; }
      if (pinchLL) anchorTo(pinchLL, mid[0], mid[1]); else pinchLL = pickLL(...mid);
      pinchMid = mid; return; }
    if (drag && pts.has(e.pointerId)) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy);
      if (moved < (e.pointerType === 'touch' ? 6 : 4)) return;
      if (focus) { pan(dx, dy, true); const now = performance.now(); vel.push([now, dx, dy]); vel = vel.filter(v => now - v[0] < 80); }
      else { const k = (dist - 1)/(Math.min(W, H)*1.25), len = Math.hypot(dx, dy); if (len) rotateBy(new THREE.Vector3(dy/len, dx/len, 0), len*k); }
      drag = {x: e.clientX, y: e.clientY}; return; }
    if (e.pointerType === 'touch') return;
    const h = hitAt(...p), at = h ? null : nicheAt(...p), hn = h?.niche || at?.niche || null;
    if ((h?.id) !== (hover?.id) || hn !== hoverNiche) dirty = true; hover = h; hoverNiche = hn; showTip(h, at, p); });
  function showTip(h, at, p) {
    if (h?.kind === 'app') tip.innerHTML = `<b>${esc(h.a.n)}</b><br>${esc(h.a.tag)}<br><span style="opacity:.75">${esc(subName(h.a.t[0]||UNTAGGED, h.a.sb))} · ${esc(tx.kind[h.a.p.kind])}</span>`;
    else if (h?.kind === 'group') tip.textContent = tx.clickZoom;
    else if (h) tip.innerHTML = `<b>${esc(h.kind === 'prov' ? h.niche+'｜'+h.title : h.niche)}</b>${h.meta ? '<br>'+esc(h.meta) : ''}`;
    else if (at && focus && at.niche !== focus.niche) tip.innerHTML = `<b>${esc(at.niche)}</b><br>${tx.dblMove}`;
    else if (at) tip.innerHTML = `<b>${esc(at.niche)}</b>${at.info && at.info.label !== at.niche ? '<br>'+esc(at.info.label) : ''}`;
    tip.hidden = !(h || at); if (!tip.hidden) { tip.style.left = Math.min(p[0] + 14, W - 250) + 'px'; tip.style.top = (p[1] + 16) + 'px'; }
    ov.style.cursor = h || at ? 'pointer' : ''; }
  const up = e => { touch(); const wasPinch = pts.size > 1; pts.delete(e.pointerId);
    if (pts.size === 1) { const [q] = [...pts.values()]; drag = {x: q[0] + ov.getBoundingClientRect().left, y: q[1] + ov.getBoundingClientRect().top}; moved += 99; return; }
    if (pts.size) return; ov.classList.remove('dragging');
    if (focus && (elastic.x || elastic.y)) { elastic.rawX = elastic.rawY = 0; spring = {vx: 0, vy: 0}; } resetPush();
    if (focus && !wasPinch && e.type === 'pointerup' && vel.length > 1) { const sx = vel.reduce((s,v)=>s+v[1],0), sy = vel.reduce((s,v)=>s+v[2],0), span = Math.max(16, vel[vel.length-1][0] - vel[0][0]) / 1000;
      let vx = sx/span, vy = sy/span; const sp = Math.hypot(vx, vy); if (sp > 900) { vx *= 900/sp; vy *= 900/sp; } if (sp > 60 && !reduce) fling = {vx, vy}; }
    if (drag && moved < 5 && e.type === 'pointerup') click(...pos(e)); drag = null; };
  ov.addEventListener('pointerup', up); ov.addEventListener('pointercancel', up);
  ov.addEventListener('pointerleave', () => { tip.hidden = true; hover = null; hoverNiche = null; dirty = true; });
  // wheel: mouse wheel zooms at the cursor; inside a lock a trackpad two-finger scroll pans (ctrl/⌘+scroll or pinch zooms)
  let lastWheel = 0;
  if (!HERO) ov.addEventListener('wheel', e => { e.preventDefault(); const nowW = performance.now(); if (nowW - lastWheel > 220) newGesture(); lastWheel = nowW; const p = pos(e), unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1, dx = e.deltaX*unit, dy = Math.max(-120, Math.min(120, e.deltaY*unit));
    const looksLikeWheel = e.deltaMode !== 0 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 40 && Number.isInteger(e.deltaY));
    if (focus && !e.ctrlKey && !e.altKey && !looksLikeWheel) { touch(); halt(); pan(-dx, -dy, false); return; }
    zoomAtPoint(Math.exp(dy*(e.ctrlKey ? .006 : .0018)), p[0], p[1]); }, {passive: false});
  ov.addEventListener('keydown', e => { touch(); const k = {ArrowLeft:[1,0], ArrowRight:[-1,0], ArrowUp:[0,1], ArrowDown:[0,-1]}[e.key];
    if (k) { e.preventDefault(); if (focus) pan(k[0]*(e.shiftKey ? 80 : 40), k[1]*(e.shiftKey ? 80 : 40), false); else rotateBy(new THREE.Vector3(-k[1], -k[0], 0), .12*(dist-1)); }
    if (e.key === '+' || e.key === '=') zoomBtn(.8); if (e.key === '-') zoomBtn(1.25);
    if (e.key === 'Home') { if (focus) setFocus(makeFocus(focus.niche, focus.sub)); else api.reset(); } });
  function zoomBtn(f) { touch(); halt(); newGesture(); if (focus) { const steps = 10; let i = 0; const g = Math.pow(f, 1/steps), tick = () => { if (!focus || i++ >= steps) return; zoomFocus(g, center[0], center[1]); requestAnimationFrame(tick); }; tick(); }
    else { userZoomed = true; anim = {t0: performance.now(), ms: 400, fq: Q.clone(), tq: Q.clone(), fD: dist, tD: surf(f), logd: true}; } }
  const zoomTo = d => { userZoomed = true; touch(); anim = {t0: performance.now(), ms: 400, fq: Q.clone(), tq: Q.clone(), fD: dist, tD: d, logd: true}; };
  function click(x, y) {
    hooks.tap?.();
    const now = performance.now(), dbl = now - lastClick.t < 280 && Math.hypot(x - lastClick.x, y - lastClick.y) < 24; lastClick = {t: dbl ? 0 : now, x, y};
    const h = hitAt(x, y);
    if (h?.kind === 'app') { if (h.a === spotA && dist <= 1 + .66*(focus?.lim.fit - 1)) return openApp(h.a); return flyToWork(h.a); }
    if (h?.kind === 'group') { if (focus) { const st = 8; let i = 0; const tick = () => { if (i++ >= st || !focus) return; zoomFocus(Math.pow(.5, 1/st), h.ax, h.ay); requestAnimationFrame(tick); }; tick(); } else { const ll = pickLL(h.ax, h.ay); if (ll) lookAt(ll, 500, surf(.6)); } return; }
    if (h?.kind === 'niche') { hooks.select?.(h.niche, null); enterFocus(h.niche); return; }
    if (h?.kind === 'prov') { hooks.select?.(h.niche, h.sub); enterFocus(h.niche, h.sub); return; }
    const at = nicheAt(x, y), land = at && at.niche !== UNTAGGED;
    if (!focus) { if (land) { hooks.select?.(at.niche, null); enterFocus(at.niche); } return; }
    if (land && at.niche !== focus.niche) { hooks.select?.(at.niche, null); enterFocus(at.niche); return; }
    if (dist <= focus.lim.min + .004) { let best = null, bd = 1e9; for (const d of dots) { const q = d.niche === focus.niche && project(d.ll); if (q && Math.hypot(q[0] - x, q[1] - y) < bd) { bd = Math.hypot(q[0] - x, q[1] - y); best = d.a; } } if (best) flyToWork(best); return; }
    newGesture(); const g = gesture.id, st = 14; let i = 0; const tick = () => { if (i++ >= st || !focus || gesture.id !== g || pts.size) return; zoomFocus(Math.pow(.6, 1/st), x, y); requestAnimationFrame(tick); }; tick();
  }
  document.getElementById('zoomIn').onclick = () => zoomBtn(.8);
  document.getElementById('zoomOut').onclick = () => zoomBtn(1.25);
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(es => { onScreen = es[es.length - 1].isIntersecting; }).observe(host);
  const theme = () => { readColors(); bakeColor(); };
  
  new MutationObserver(theme).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
  readColors(); resize(); requestAnimationFrame(frame);
  let bakeT = 0; const rebake = () => { clearTimeout(bakeT); bakeT = setTimeout(bakeColor, 80); };
  const api = {
    setApps(list) { apps = list; build(); },
    setMatch(fn) { let n = 0; dotHit = new Set(); dots.forEach(d => { d.hit = fn(d.a); if (d.hit) { n++; dotHit.add(d.a.k); } }); const f = n < dots.length; if (f || filtering) { filtering = f; rebake(); } dirty = true; },
    setLens(L) { lens = L; dirty = true; },
    setScores(s) { scores = s; const vals = Object.entries(s).filter(([k, v]) => k !== UNTAGGED && v > 0).sort((a,b) => b[1]-a[1]); oppSet = new Set(vals.slice(0, Math.max(1, Math.round(vals.length/5))).map(([k]) => k)); dirty = true; },
    draw() { dirty = true; },
    select(k, sub = null) { const ch = k !== selected; selected = k; selSub = sub; if (ch) rebake(); dirty = true; },
    // fly into a lock on niche k (and sub-niche sub, when given)
    focus(k, sub = null) { if (!T) return; if (focus && focus.niche === k && focus.sub === sub) return; enterFocus(k, sub); },
    up() { exitFocus(); },
    world() { if (focus) exitFocus(true); },
    overview() { if (focus) setFocus(makeFocus(focus.niche, focus.sub)); },
    work(a) { flyToWork(a); },
    // for the automatic check: which land is at a screen point, and where that land is now
    probe: {pick: (x, y) => pickLL(x, y), at(ll) { const v = V(ll).applyQuaternion(Q).multiplyScalar(1.004).project(camera); return [(v.x + 1)/2*W, (1 - v.y)/2*H]; }, state: () => ({dist, focus: focus?.niche ?? null, spot: spotA?.k ?? null, hits: hits.filter(h => h.kind === 'app').length})},
    focused() { return focus ? {niche: focus.niche, sub: focus.sub} : null; },
    on(name, fn) { hooks[name] = fn; },
    reset() { if (focus) exitFocus(true); userZoomed = false; touch(); anim = {t0: performance.now(), ms: 700, fq: Q.clone(), tq: Q.clone(), fD: dist, tD: fitDist, logd: true}; },
    layout() { layout(); },
  };
  return api;
})();

// ---------- UI: domain list (left), inspector (right), project page (modal), list view, phone sheets ----------
const $ = s => document.querySelector(s);
const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>';
const state = {kind: 'all', q: '', sel: null, sub: null, view: 'globe', sort: 'n', open: null};
const mq = matchMedia('(max-width:760px)');
const emojiCss = (j, px) => { const C = DATA.emoji.cols; return `background-image:url(media/emoji.png);background-size:${C*px}px auto;background-position:-${(j % C)*px}px -${Math.floor(j / C)*px}px`; };
const emo = (j, tile, col) => j == null ? '' : `<span class="nic emo" style="width:${tile}px;height:${tile}px"><i style="width:${tile}px;height:${tile}px;${emojiCss(j, tile)}"></i></span>`;
const cIcon = (c, tile = 28) => emo(DATA.emoji.niches[c.key], tile, `var(${DOT_COL[c.type]})`);
const pIcon = (c, i, tile = 22) => emo(DATA.emoji.subs[c.key + '|' + i], tile, `var(${DOT_COL[c.type]})`);
const thumbCss = (p, px) => { const [, j] = p.ic, c = MEDIA.icon.cols, k = px / MEDIA.icon.size; return `background-image:url(media/icons-0.webp);background-size:${c*MEDIA.icon.size*k}px auto;background-position:-${(j%c)*px}px -${Math.floor(j/c)*px}px`; };
const T = p => p[LANG] || p.ja;
const kindPill = p => p.status === 'open' ? '' : `<span class="kpill ${p.kind}">${esc(tx.kind[p.kind])}</span>`;
const rarePill = p => tx.rarity[p.rarity] ? `<span class="rpill ${p.rarity}">${esc(tx.rarity[p.rarity])}</span>` : '';
const clientOf = () => '';

// ---- filtering ----
const norm = s => String(s || '').toLowerCase();
function hit(p) {
  if (state.kind !== 'all' && p.kind !== state.kind) return false;
  if (!state.q) return true;
  const q = norm(state.q), t = T(p);
  return [p.ja.title, p.en.title, t.tagline, t.description, p.client, p.country.key, p.prov.key, (p.stack || []).join(' '), p.id].some(x => norm(x).includes(q));
}
const shown = () => APPS.filter(a => hit(a.p));
const inCountry = (c, sub = null) => APPS.filter(a => a.p.country === c && (sub == null || a.p.provIdx === sub) && hit(a.p));
const order = list => [...list].sort((a, b) => (a.p.rank ?? 99) - (b.p.rank ?? 99));

// ---- selection ----
function selectCountry(key, sub = null, fromGlobe = false) {
  const c = C_BY_KEY.get(key); if (!c) return;
  state.sel = key; state.sub = sub; globe.select(key, sub); if (!fromGlobe) globe.focus(key, sub);
  document.body.classList.add('ins-open'); if (mq.matches) { closeSearch(); setDet(det === 'wpeek' ? 'peek' : det); }
  render(); globe.layout();
}
function clearSelection(fromGlobe = false) { if (!fromGlobe) globe.world(); state.sel = null; state.sub = null; globe.select(null); document.body.classList.remove('ins-open'); if (mq.matches) setDet('wpeek'); render(); globe.layout(); }
function goUp() { const f = globe.focused(); if (state.sub != null) { globe.focus(state.sel, null); state.sub = null; globe.select(state.sel, null); render(); } else if (state.sel || f) clearSelection(); }
globe.on('select', (k, sub) => { if (k !== state.sel || sub !== state.sub) selectCountry(k, sub, true); });
globe.on('focus', f => { renderFocus(f); if (!f && state.sel && !mq.matches) { /* zoomed out to the world: keep the inspector, drop the province */ if (state.sub != null) { state.sub = null; globe.select(state.sel, null); render(); } }
  if (f && f.niche !== state.sel) selectCountry(f.niche, f.sub, true); });
globe.on('location', lab => { $('#fbLoc').textContent = lab; });

// ---- top bar: count pill ----
function renderCount() {
  const c = state.sel && C_BY_KEY.get(state.sel), n = c ? inCountry(c, state.sub).length : shown().length;
  $('#cpN').textContent = n; $('#cpU').textContent = LANG === 'ja' ? tx.unit : (n === 1 ? 'work' : 'works');
  $('#cpS').textContent = (c ? (state.sub != null ? c.provinces[state.sub].key : c.key) : tx.world) + (state.q ? ` · 「${state.q}」` : '');
}

// ---- left: domain list or search results ----
function renderList() {
  const el = $('#nicheList');
  if (state.q) { const list = order(shown());
    $('#listHead').textContent = tx.results(list.length);
    el.innerHTML = list.map(a => `<li class="ni pj" data-p="${a.k}" tabindex="0"><span class="thumb" style="${thumbCss(a.p, 36)}"></span><div class="t"><div class="nm">${esc(a.n)}</div><div class="meta">${esc(a.p.country.key)} · ${esc(tx.kind[a.p.kind])}</div></div></li>`).join('') || `<li class="note" style="padding:12px">${tx.noHit}</li>`;
    el.querySelectorAll('[data-p]').forEach(li => { li.onclick = () => openProject(li.dataset.p, true); li.onkeydown = e => { if (e.key === 'Enter') li.click(); }; }); return; }
  $('#listHead').textContent = tx.listTitle;
  const rows = COUNTRIES.map(c => ({c, n: inCountry(c).length})).filter(r => r.n);
  rows.sort((a, b) => state.sort === 'name' ? a.c.key.localeCompare(b.c.key, LANG) : b.n - a.n);
  el.innerHTML = rows.map(({c, n}) => { const flag = inCountry(c).filter(a => a.p.rarity === 'legendary').length;
    return `<li class="ni${state.sel === c.key ? ' sel' : ''}" data-n="${esc(c.key)}" tabindex="0">${cIcon(c)}<div class="t"><div class="nm">${esc(c.key)}</div><div class="meta">${c.provinces.map(v => esc(v.key)).join(' · ')}</div></div><span class="score${flag ? ' hi' : ''}" title="${esc(tx.nProj(n))}">${n}</span></li>`; }).join('');
  el.querySelectorAll('[data-n]').forEach(li => { li.onclick = () => selectCountry(li.dataset.n); li.onkeydown = e => { if (e.key === 'Enter') li.click(); }; });
  $('#meta').textContent = `${COUNTRIES.length} ${LANG === 'ja' ? '分野' : 'fields'} · ${tx.nProj(APPS.length)}`;
}
$('#q').addEventListener('input', e => { state.q = e.target.value.trim(); applyFilter(); });
$('#nSort').onchange = e => { state.sort = e.target.value; renderList(); };

// ---- right: inspector ----
const openBtn = (p, cls = 'pc-open') => p.open?.url ? `<a class="${cls}" href="${esc(p.open.url)}" target="_blank" rel="noopener" title="${esc(L(p.open.label) || tx.openLink)}">${esc(L(p.open.label) || tx.openLink)}${p.open.login ? ' 🔒' : ''} ↗</a>` : '';
const card = a => { const p = a.p; return `<div class="pcard" role="button" tabindex="0" data-p="${p.id}"><span class="pc-img" style="background-image:url(${esc(p.heroS || p.card || p.hero)})">${p.explain || p.clip ? '<i class="play">▶</i>' : ''}</span>
  <span class="pc-t"><b>${esc(a.n)}</b><small>${esc(a.tag)}</small><span class="pc-m">${kindPill(p)}${rarePill(p)}${clientOf(p) ? `<span class="cl">${esc(clientOf(p))}</span>` : ''}</span>${openBtn(p)}</span></div>`; };
function renderPanel() {
  const el = $('#panel'), c = state.sel && C_BY_KEY.get(state.sel);
  el.classList.toggle('empty', !c);
  if (!c) { const all = shown(), n = k => all.filter(a => a.p.kind === k).length, flags = order(all.filter(a => a.p.status === 'open'));
    el.innerHTML = `<button class="grab" aria-label="${tx.listTitle}"></button>${state.q || state.kind !== 'all' ? `<div class="qchip m-only"><span>${state.q ? '🔍 「' + esc(state.q) + '」' : ''}${state.kind !== 'all' ? ' ' + esc(tx.kindShort[state.kind]) : ''}</span><button id="qClear" aria-label="clear">×</button></div>` : ''}<button class="m-wpeek m-only" id="mWorld"><span>${esc(tx.listTitle)} · ${tx.nProj(all.length)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 15 6-6 6 6"/></svg></button>
      <div class="intro"><h2>${esc(tx.introTitle)}</h2><p>${esc(tx.introBody)}</p>
      <div class="stat4">${[all.length, n('open')].map((v, i) => `<div><b class="num">${v}</b><small>${tx.stats[i]}</small></div>`).join('')}</div></div>
      <div class="ins-body">${flags.length ? `<h3 class="sh">${tx.flagships}</h3>${flags.map(card).join('')}` : ''}</div>`;
    wireCards(el); $('#mWorld') && ($('#mWorld').onclick = openSearch); $('#qClear') && ($('#qClear').onclick = clearFilters); return; }
  const list = inCountry(c), subList = state.sub != null ? inCountry(c, state.sub) : null;
  const groups = c.provinces.map((v, i) => ({v, i, items: order(list.filter(a => a.p.provIdx === i))})).filter(g => g.items.length);
  el.innerHTML = `<button class="grab" aria-label="drag"></button>
    <div class="ins-head">${cIcon(c, 44)}<button class="m-back m-only" id="mBack" aria-label="${tx.reset}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 6-6 6 6 6"/></svg></button>
      <div class="ht"><h2>${esc(c.key)}</h2><span class="sub">${tx.nProj(list.length)} · ${c.provinces.length} ${LANG === 'ja' ? '領域' : 'areas'}</span></div>
      <button class="xbtn d-only" id="insX" aria-label="${tx.close}">×</button><button class="m-exp m-only" id="mExp" aria-label="expand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 15 6-6 6 6"/></svg></button></div>
    <div class="provchips"><button data-sub="" aria-pressed="${state.sub == null}">${tx.all}<small>${list.length}</small></button>${groups.map(g => `<button data-sub="${g.i}" aria-pressed="${state.sub === g.i}">${pIcon(c, g.i, 18)}${esc(g.v.key)}<small>${g.items.length}</small></button>`).join('')}</div>
    <div class="ins-body">${subList ? order(subList).map(card).join('') : groups.map(g => `<h3 class="sh">${pIcon(c, g.i, 20)}${esc(g.v.key)}</h3>${g.items.map(card).join('')}`).join('')}</div>`;
  wireCards(el);
  el.querySelectorAll('.provchips [data-sub]').forEach(b => b.onclick = () => { const s = b.dataset.sub === '' ? null : +b.dataset.sub; state.sub = s; globe.select(c.key, s); globe.focus(c.key, s); render(); });
  $('#insX').onclick = () => clearSelection(); $('#mBack').onclick = () => goUp(); $('#mExp').onclick = () => setDet(det === 'full' ? 'peek' : det === 'half' ? 'full' : 'half');
}
const wireCards = el => el.querySelectorAll('.pcard').forEach(b => { b.onclick = e => { if (e.target.closest('a')) return; openProject(b.dataset.p); }; b.onkeydown = e => { if (e.key === 'Enter' && e.target === b) openProject(b.dataset.p); }; });

// ---- focus bar (world › domain › area) ----
function renderFocus(f) {
  const bar = $('#focusBar'); bar.hidden = !f; globe.layout(); if (!f) return; const c = C_BY_KEY.get(f.niche); if (!c) return;
  $('#fbCrumbs').innerHTML = `<button data-c="world">${tx.crumbWorld}</button>${chev}<button data-c="niche" ${f.sub == null ? 'aria-current="true"' : ''}>${esc(c.key)}</button>${f.sub != null ? chev + `<b aria-current="true">${esc(c.provinces[f.sub].key)}</b>` : ''}`;
  $('#fbCrumbs [data-c="world"]').onclick = () => clearSelection(); $('#fbCrumbs [data-c="niche"]').onclick = () => { if (f.sub != null) goUp(); };
  $('#fbChips').innerHTML = c.provinces.map((v, i) => `<button class="chip${f.sub === i ? ' on' : ''}" data-i="${i}">${esc(v.key)}</button>`).join('');
  $('#fbChips').querySelectorAll('[data-i]').forEach(b => b.onclick = () => selectCountry(c.key, +b.dataset.i));
  const step = d => { const n = c.provinces.length, i = f.sub == null ? (d > 0 ? 0 : n - 1) : (f.sub + d + n) % n; selectCountry(c.key, i); };
  $('#fbPrev').onclick = () => step(-1); $('#fbNext').onclick = () => step(1);
}
$('#fbFit').onclick = () => globe.overview();

// ---- popup: the work in front of you, big, with its picture, title and what it is ----
globe.on('spot', a => { const el = $('#spot'); if (!a) { if (!el.hidden) { el.hidden = true; globe.layout(); } return; }
  const p = a.p, img = p.hero || p.heroS, was = el.hidden, list = order(inCountry(p.country)), i = list.findIndex(x => x.k === a.k), n = list.length; el.hidden = false;
  el.innerHTML = `<button class="sp-main" data-more aria-label="${esc(a.n)}">${img ? `<img src="${esc(img)}" alt="">` : ''}</button>
    <div class="sp-t"><small class="sp-k">${esc(p.country.key)}${n > 1 ? ` <span class="num">${i + 1} / ${n}</span>` : ''}</small><h3>${esc(a.n)}</h3><p>${esc(a.tag)}</p>
    <div class="sp-a">${openBtn(p, 'ap-get big')}<button class="sp-more" data-more>${LANG === 'ja' ? 'くわしく' : 'Details'}</button>${n > 1 ? `<span class="sp-nav"><button data-step="-1" aria-label="${LANG === 'ja' ? '前の作品' : 'Previous work'}">‹</button><button data-step="1" aria-label="${LANG === 'ja' ? '次の作品' : 'Next work'}">›</button></span>` : ''}</div></div>`;
  el.querySelectorAll('[data-more]').forEach(b => b.onclick = () => openProject(a.k));
  el.querySelectorAll('[data-step]').forEach(b => b.onclick = () => globe.work(list[(i + +b.dataset.step + n) % n]));
  if (was) globe.layout(); });

// ---- project page (modal) ----
let pjReturn = null, pjList = [];
function openProject(id, fromSearch = false) {
  const a = A_BY_ID.get(id); if (!a) return; const p = a.p, t = T(p);
  if (!$('#apBack').hidden) $('#apBack').querySelectorAll('video').forEach(v => v.pause());
  pjReturn = pjReturn || document.activeElement; state.open = id;
  pjList = order(state.sel && C_BY_KEY.get(state.sel) === p.country ? inCountry(p.country, state.sub) : APPS.filter(x => x.p.country === p.country && hit(x.p)));
  if (!pjList.some(x => x.k === id)) pjList = order(APPS.filter(x => x.p.country === p.country));
  const i = pjList.findIndex(x => x.k === id), prev = pjList[i - 1], next = pjList[i + 1];
  const media = [];
  if (p.explain) media.push({k: 'ex', label: LANG === 'ja' ? '解説' : 'Explain', src: p.explain.src, poster: p.hero, cap: tx.explain(p.explain.sec || 45)});
  if (p.clip) media.push({k: 'clip', label: tx.clip, src: p.clip.src, poster: p.hero, cap: p.clip[LANG] || p.clip.ja || ''});
  (p.shots || []).forEach((s, j) => media.push({k: 'shot', label: String(j + 1), img: s, thumb: p.thumbs?.[j] || s, cap: t.captions?.[j] || ''}));
  if (!media.length && p.hero) media.push({k: 'shot', img: p.hero, thumb: p.heroS || p.hero, cap: ''});
  const meta = [];
  const link = p.open?.url ? openBtn(p, 'ap-get') + (p.open.login ? `<span class="ap-note">${LANG === 'ja' ? 'ログインが必要です' : 'Sign-in required'}</span>` : '') : `<span class="ap-note">${tx.nolink}</span>`;
  const back = $('#apBack'); back.hidden = false; document.body.style.overflow = 'hidden';
  back.innerHTML = `<article class="ap pj" tabindex="-1" role="dialog" aria-modal="true" aria-label="${esc(a.n)}"><button class="ap-x" id="apX" aria-label="${tx.close}">×</button>
    <div class="pj-media"><div class="pj-stage" id="pjStage"></div>${media.length > 1 ? `<div class="pj-thumbs">${media.map((m, j) => `<button data-m="${j}" class="${m.k}">${m.img ? `<img src="${esc(m.thumb)}" alt="" loading="lazy">` : `<img src="${esc(p.heroS || p.hero)}" alt="" loading="lazy"><i>${m.k === 'ex' ? '▶ ' : '● '}${esc(m.label)}</i>`}</button>`).join('')}</div>` : ''}<p class="pj-cap" id="pjCap"></p></div>
    <div class="pj-body">
      <div class="pj-crumb">${cIcon(p.country, 22)}<button data-goc="${esc(p.country.key)}">${esc(p.country.key)}</button>${chev}<span>${esc(p.prov.key)}</span></div>
      <h2>${esc(a.n)}</h2><p class="pj-tag">${esc(t.tagline)}</p>${p.open?.url ? `<div class="pj-actions top">${openBtn(p, 'ap-get big')}</div>` : ''}
      <div class="pj-pills">${kindPill(p)}${rarePill(p)}</div>
      <dl class="pj-meta">${meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <p class="pj-desc">${esc(t.description)}</p>
      ${t.howItWorks?.length ? `<section class="ap-sec"><h3>${tx.how}</h3><ol class="pj-how">${t.howItWorks.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>` : ''}
      ${p.stack?.length ? `<section class="ap-sec"><h3>${tx.stack}</h3><div class="pj-stack">${p.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</div></section>` : ''}
      <div class="pj-actions">${link}</div>
      <nav class="pj-nav">${prev ? `<button data-go="${prev.k}">${tx.prev}<small>${esc(prev.n)}</small></button>` : '<span></span>'}<span class="pj-pos num">${i + 1} / ${pjList.length}</span>${next ? `<button data-go="${next.k}">${tx.next}<small>${esc(next.n)}</small></button>` : '<span></span>'}</nav>
    </div></article>`;
  const show = j => { const m = media[j], st = $('#pjStage'); if (!m) return; st.querySelectorAll('video').forEach(v => v.pause());
    st.innerHTML = m.img ? `<img src="${esc(m.img)}" alt="${esc(m.cap)}">` : `<video src="${esc(m.src)}" poster="${esc(m.poster || '')}" controls playsinline ${m.k === 'clip' ? 'muted loop autoplay' : 'preload="metadata"'}></video>`;
    $('#pjCap').textContent = m.cap; back.querySelectorAll('.pj-thumbs [data-m]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === j));
    st.style.aspectRatio = m.img ? '' : String(p.ar || 1.778); };
  show(0);
  back.querySelectorAll('.pj-thumbs [data-m]').forEach(b => b.onclick = () => show(+b.dataset.m));
  back.querySelectorAll('[data-go]').forEach(b => b.onclick = () => openProject(b.dataset.go));
  back.querySelector('[data-goc]').onclick = () => { const k = p.country.key, s = p.provIdx; closeProject(); setView('globe'); selectCountry(k, s); };
  $('#apX').onclick = closeProject; back.querySelector('.ap').focus({preventScroll: true}); back.querySelector('.ap').scrollTop = 0;
  try { history.replaceState(null, '', `?p=${id}${LANG !== 'ja' ? '&l=' + LANG : ''}`); } catch {}
  if (fromSearch && mq.matches) closeSearch();
}
function closeProject() { const back = $('#apBack'); back.querySelectorAll('video').forEach(v => v.pause()); back.hidden = true; back.innerHTML = ''; document.body.style.overflow = ''; state.open = null; pjReturn?.focus?.(); pjReturn = null;
  try { history.replaceState(null, '', location.pathname + (LANG !== 'ja' ? '?l=' + LANG : '')); } catch {} }
$('#apBack').addEventListener('click', e => { if (e.target.id === 'apBack') closeProject(); });
document.addEventListener('keydown', e => {
  if (!$('#apBack').hidden) { if (e.key === 'Escape') closeProject(); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const b = $(`#apBack .pj-nav [data-go]:${e.key === 'ArrowRight' ? 'last-of-type' : 'first-of-type'}`); const i = pjList.findIndex(x => x.k === state.open), t = pjList[i + (e.key === 'ArrowRight' ? 1 : -1)]; if (t) openProject(t.k); } return; }
  if (e.key !== 'Escape') return; if (document.body.classList.contains('m-search')) return closeSearch(); if (state.view !== 'globe') return setView('globe'); goUp(); });

// ---- list view (all projects as cards, grouped by domain) ----
function renderListView() {
  const box = $('#listBody'); const groups = COUNTRIES.map(c => ({c, items: order(inCountry(c))})).filter(g => g.items.length);
  $('#listMeta').textContent = tx.nProj(shown().length);
  box.innerHTML = groups.map(g => `<section class="lv-sec"><h3>${cIcon(g.c, 30)}<button data-goc="${esc(g.c.key)}">${esc(g.c.key)}</button><small>${tx.nProj(g.items.length)}</small></h3><div class="lv-grid">${g.items.map(card).join('')}</div></section>`).join('') || `<p class="note">${tx.noHit}</p>`;
  wireCards(box); box.querySelectorAll('[data-goc]').forEach(b => b.onclick = () => { setView('globe'); selectCountry(b.dataset.goc); });
}
function setView(v) { state.view = v; document.body.classList.toggle('view-list', v === 'list'); document.querySelectorAll('.vswitch [data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v)); $('#listOv').hidden = v !== 'list'; if (v === 'list') { renderListView(); if (mq.matches) closeSearch(); } globe.layout(); }
document.querySelectorAll('.vswitch [data-view]').forEach(b => b.onclick = () => setView(b.dataset.view));
$('#listClose').onclick = () => setView('globe');

// ---- kind filter, language, theme ----
function clearFilters() { state.q = ''; $('#q').value = ''; state.kind = 'all'; document.querySelectorAll('[data-kind]').forEach(x => x.setAttribute('aria-pressed', x.dataset.kind === 'all')); applyFilter(); }
function applyFilter() { globe.setMatch(a => hit(a.p)); render(); if (state.view === 'list') renderListView(); }
document.querySelectorAll('[data-kind]').forEach(b => b.onclick = () => { state.kind = b.dataset.kind; document.querySelectorAll('[data-kind]').forEach(x => x.setAttribute('aria-pressed', x.dataset.kind === state.kind)); applyFilter(); });
document.querySelectorAll('[data-lang]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.lang === LANG); b.onclick = () => { if (b.dataset.lang === LANG) return; const u = new URL(location.href); u.searchParams.set('l', b.dataset.lang); if (state.open) u.searchParams.set('p', state.open); location.href = u.toString(); }; });
document.documentElement.dataset.theme = 'light';
$('#resetBtn').onclick = () => { clearSelection(); globe.reset(); };
const disc = $('#discover');
$('#foldBtn').onclick = () => { if (mq.matches) return; const c = !disc.classList.contains('collapsed'); disc.classList.toggle('collapsed', c); $('#foldBtn').setAttribute('aria-expanded', !c); globe.layout(); };
// legend
$('#legendDots').innerHTML = COUNTRIES.map(c => `<span><i style="background:var(${DOT_COL[c.type]})"></i>${esc(c.key)}</span>`).join('');

// ---- phone layout: the map owns the screen; search = full-screen sheet; inspector = bottom sheet with detents ----
let det = 'wpeek';
function placeForLayout() {
  const ph = mq.matches, slot = $('#setSlot'), mctl = $('.mctl'), vs = $('.vswitch'), lg = $('.legend');
  if (ph) { if (mctl.parentElement !== slot) slot.appendChild(mctl); if (vs.parentElement !== disc) disc.appendChild(vs); if (lg.parentElement.id !== 'setLegend') $('#setLegend').appendChild(lg); }
  else { const app = $('#app'); if (mctl.parentElement !== app) app.insertBefore(mctl, disc); if (vs.parentElement !== app) app.insertBefore(vs, $('.zstack')); if (lg.parentElement !== app) app.insertBefore(lg, vs); document.body.classList.remove('m-search', 'm-settings'); }
  setDet(state.sel ? (det === 'wpeek' ? 'peek' : det) : 'wpeek');
}
function setDet(d) { det = d; const p = $('#panel'); p.dataset.det = mq.matches ? d : ''; document.body.classList.toggle('det-full', mq.matches && d === 'full');
  document.documentElement.style.setProperty('--peekH', '84px');
  setTimeout(() => { document.documentElement.style.setProperty('--sheetTop', Math.round(innerHeight - p.getBoundingClientRect().top) + 'px'); globe.layout(); }, 260); }
const openSearch = () => { document.body.classList.add('m-search'); };
const closeSearch = () => { document.body.classList.remove('m-search'); $('#q').blur(); };
$('#mSearch').onclick = openSearch; $('#mClose').onclick = closeSearch;
$('#mScopeBtn').onclick = () => document.body.classList.add('m-settings');
$('#setClose').onclick = () => document.body.classList.remove('m-settings');
mq.addEventListener('change', placeForLayout);
(() => { const el = $('#panel'); let y0 = null, t0 = 0, h0 = 0, dy = 0;
  el.addEventListener('pointerdown', e => { if (!mq.matches || !e.target.closest('.grab, .ins-head, .m-wpeek') || e.target.closest('button:not(.grab):not(.m-wpeek)')) return;
    y0 = e.clientY; t0 = performance.now(); h0 = el.getBoundingClientRect().height; dy = 0; el.setPointerCapture(e.pointerId); el.classList.add('dragging'); });
  el.addEventListener('pointermove', e => { if (y0 == null) return; dy = e.clientY - y0; el.style.height = Math.max(60, Math.min(innerHeight, h0 - dy)) + 'px'; });
  const end = () => { if (y0 == null) return; const v = dy / Math.max(1, performance.now() - t0); y0 = null; el.classList.remove('dragging'); el.style.height = '';
    if (!state.sel) { if (Math.abs(dy) < 6 || dy < -24) openSearch(); return; }
    const order = ['peek', 'half', 'full'], i = order.indexOf(det);
    if (Math.abs(dy) < 6) { setDet(det === 'peek' ? 'half' : det); return; }
    if (dy < -24 || v < -.5) setDet(order[Math.min(2, i + 1)]); else if (dy > 24 || v > .5) { if (det === 'peek') goUp(); else setDet(order[Math.max(0, i - 1)]); } };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); })();

// ---- boot ----
function render() { renderCount(); renderList(); renderPanel(); }
globe.setApps(APPS); window.atlasProbe = globe.probe;
render(); placeForLayout();
{ const q = new URLSearchParams(location.search).get('p'); if (q && A_BY_ID.has(q)) { const p = A_BY_ID.get(q).p; selectCountry(p.country.key, p.provIdx); openProject(q); } }
document.getElementById('bootMsg')?.remove();

// ---- inside the website: the hero globe is one big link to the full page ----
if (HERO) { const ov = document.querySelector('.globe-ov'); let sx = 0, sy = 0;
  ov.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; }, true);
  ov.addEventListener('pointerup', e => { if (Math.hypot(e.clientX - sx, e.clientY - sy) < 6) { e.stopImmediatePropagation(); parent.postMessage({ mgcAtlas: 'open' }, location.origin); } }, true); }
parent !== window && parent.postMessage({ mgcAtlas: 'ready' }, location.origin);

})();