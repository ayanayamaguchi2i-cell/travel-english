'use client';
import { useState, useRef, useEffect } from 'react';

const PD = {
  airport: {
    label: '空港', icon: '✈️',
    beginner: [
      { en: "Where is the check-in counter?", ja: "チェックインカウンターはどこですか？", ctx: "チェックイン" },
      { en: "I'd like a window seat, please.", ja: "窓側の席をお願いします。", ctx: "座席指定" },
      { en: "Is this flight on time?", ja: "このフライトは時間通りですか？", ctx: "確認" },
      { en: "Where can I find my gate?", ja: "ゲートはどこですか？", ctx: "搭乗ゲート" },
      { en: "I need to check this bag.", ja: "このバッグを預けたいです。", ctx: "荷物預け" },
      { en: "How long is the flight?", ja: "フライト時間はどのくらいですか？", ctx: "所要時間" },
      { en: "Do I need to transfer?", ja: "乗り継ぎは必要ですか？", ctx: "乗り継ぎ" },
      { en: "Where is the baggage claim?", ja: "手荷物受取所はどこですか？", ctx: "到着後" },
      { en: "I lost my boarding pass.", ja: "搭乗券を失くしました。", ctx: "トラブル" },
      { en: "Can I bring this on the plane?", ja: "これを機内に持ち込めますか？", ctx: "持ち込み" },
    ],
    intermediate: [
      { en: "My connecting flight was delayed. Will I make it?", ja: "乗り継ぎ便が遅れています。間に合いますか？", ctx: "乗り継ぎ" },
      { en: "I'd like to upgrade my seat if possible.", ja: "シートをアップグレードしたいです。", ctx: "アップグレード" },
      { en: "My luggage seems to be missing.", ja: "荷物が見当たらないようです。", ctx: "ロストバゲージ" },
      { en: "Could you move me to an earlier flight?", ja: "早い便に変えてもらえますか？", ctx: "便変更" },
      { en: "Is there a lounge I can use?", ja: "使えるラウンジはありますか？", ctx: "ラウンジ" },
      { en: "What's the baggage allowance?", ja: "荷物の制限重量はどのくらいですか？", ctx: "荷物制限" },
      { en: "I need a vegetarian meal.", ja: "ベジタリアン食が必要です。", ctx: "機内食" },
      { en: "Where do I go through customs?", ja: "税関はどこですか？", ctx: "入国手続き" },
      { en: "I need to declare these items.", ja: "これらの品物を申告します。", ctx: "税関申告" },
      { en: "Can I get a refund on my ticket?", ja: "チケットの払い戻しはできますか？", ctx: "払い戻し" },
    ],
    advanced: [
      { en: "I was bumped from my overbooked flight and need to be rebooked.", ja: "オーバーブッキングで乗れませんでした。", ctx: "オーバーブッキング" },
      { en: "I'd like to file a claim for my damaged luggage.", ja: "破損した荷物の賠償請求をしたいです。", ctx: "賠償請求" },
      { en: "Is there standby availability on the earlier flight?", ja: "早い便のスタンバイに空きはありますか？", ctx: "スタンバイ" },
      { en: "I'm entitled to compensation under airline policy.", ja: "補償を受ける権利があります。", ctx: "補償交渉" },
      { en: "What are the duty-free allowances for Japan?", ja: "日本への免税枠はいくらですか？", ctx: "免税" },
      { en: "Could you assist with priority boarding?", ja: "優先搭乗をお願いできますか？", ctx: "優先搭乗" },
      { en: "I'd like to request wheelchair assistance.", ja: "車椅子サポートをお願いしたいです。", ctx: "補助" },
      { en: "Were my frequent flyer miles credited?", ja: "マイルが加算されているか確認してもらえますか？", ctx: "マイル" },
      { en: "I need a cancellation letter for my insurance claim.", ja: "保険請求のためにキャンセル証明書が必要です。", ctx: "書類" },
      { en: "I'd like an alternative route.", ja: "代替ルートを希望します。", ctx: "代替ルート" },
    ],
  },
  hotel: {
    label: 'ホテル', icon: '🏨',
    beginner: [
      { en: "I have a reservation under my name.", ja: "私の名前で予約があります。", ctx: "チェックイン" },
      { en: "What time is check-out?", ja: "チェックアウトは何時ですか？", ctx: "チェックアウト" },
      { en: "Can I get a wake-up call at 7?", ja: "7時にモーニングコールをお願いできますか？", ctx: "モーニングコール" },
      { en: "Is breakfast included?", ja: "朝食は含まれていますか？", ctx: "朝食" },
      { en: "The Wi-Fi isn't working.", ja: "Wi-Fiが繋がりません。", ctx: "トラブル" },
      { en: "Can I have more towels?", ja: "タオルをもっともらえますか？", ctx: "アメニティ" },
      { en: "Where is the elevator?", ja: "エレベーターはどこですか？", ctx: "館内" },
      { en: "I'd like a non-smoking room.", ja: "禁煙ルームをお願いします。", ctx: "希望" },
      { en: "Can I leave my luggage here?", ja: "荷物をここに預けられますか？", ctx: "荷物" },
      { en: "Please do not disturb.", ja: "起こさないでください。", ctx: "プライバシー" },
    ],
    intermediate: [
      { en: "I'd like to extend my stay by one night.", ja: "1泊延長したいのですが。", ctx: "延長" },
      { en: "The air conditioning isn't working properly.", ja: "エアコンの調子がよくありません。", ctx: "設備" },
      { en: "Could I move to a higher floor with a better view?", ja: "眺めのよい高層階の部屋に移れますか？", ctx: "部屋変更" },
      { en: "I'd like to request a late check-out.", ja: "レイトチェックアウトをお願いしたいです。", ctx: "遅いCO" },
      { en: "Is there a gym or pool I can use?", ja: "ジムやプールは使えますか？", ctx: "施設" },
      { en: "Can you recommend a good restaurant nearby?", ja: "近くのいいレストランを教えてもらえますか？", ctx: "案内" },
      { en: "Can you arrange a taxi for tomorrow morning?", ja: "明日の朝タクシーを手配してもらえますか？", ctx: "交通" },
      { en: "My room key isn't working.", ja: "ルームキーが使えません。", ctx: "トラブル" },
      { en: "Could I get an itemized receipt?", ja: "明細付きの領収書をもらえますか？", ctx: "精算" },
      { en: "Is there a dry cleaning service?", ja: "クリーニングサービスはありますか？", ctx: "サービス" },
    ],
    advanced: [
      { en: "I booked a suite but was given a standard room.", ja: "スイートを予約しましたがスタンダードルームになっています。", ctx: "クレーム" },
      { en: "There's a noise issue from the room next door.", ja: "隣の部屋がうるさいので対応してもらえますか？", ctx: "苦情" },
      { en: "I'd like to inquire about corporate rates.", ja: "法人料金の有無を確認したいです。", ctx: "法人" },
      { en: "Could you arrange an airport transfer for six?", ja: "6名分の空港送迎を手配してもらえますか？", ctx: "グループ" },
      { en: "I need a room with accessibility features.", ja: "バリアフリーの部屋が必要です。", ctx: "アクセシビリティ" },
      { en: "I'd like to dispute a charge on my bill.", ja: "請求に誤りがあるので確認してもらえますか？", ctx: "請求" },
      { en: "Can you arrange a private dining experience?", ja: "プライベートダイニングを手配できますか？", ctx: "特別" },
      { en: "What's your early check-in policy?", ja: "アーリーチェックインのポリシーは？", ctx: "ポリシー" },
      { en: "I'd like to provide feedback about my stay.", ja: "滞在についてフィードバックをしたいです。", ctx: "フィードバック" },
      { en: "Can the concierge get Broadway tickets?", ja: "コンシェルジュにブロードウェイのチケットを手配してもらえますか？", ctx: "コンシェルジュ" },
    ],
  },
  restaurant: {
    label: 'レストラン', icon: '🍽️',
    beginner: [
      { en: "A table for two, please.", ja: "2名でお願いします。", ctx: "入店" },
      { en: "Can I see the menu?", ja: "メニューを見せてもらえますか？", ctx: "注文前" },
      { en: "I'll have the burger, please.", ja: "バーガーをお願いします。", ctx: "注文" },
      { en: "What do you recommend?", ja: "おすすめは何ですか？", ctx: "おすすめ" },
      { en: "Can I have more water?", ja: "お水をもらえますか？", ctx: "追加" },
      { en: "The check, please.", ja: "会計をお願いします。", ctx: "支払い" },
      { en: "Do you have vegetarian options?", ja: "ベジタリアンメニューはありますか？", ctx: "食事制限" },
      { en: "Is this spicy?", ja: "これは辛いですか？", ctx: "確認" },
      { en: "I have a food allergy.", ja: "食物アレルギーがあります。", ctx: "アレルギー" },
      { en: "Can I get this to go?", ja: "持ち帰りにできますか？", ctx: "テイクアウト" },
    ],
    intermediate: [
      { en: "We have a reservation under Smith.", ja: "スミスの名前で予約しています。", ctx: "予約" },
      { en: "Can we split the check?", ja: "別々に支払えますか？", ctx: "割り勘" },
      { en: "I'd like my steak medium-rare.", ja: "ステーキはミディアムレアで。", ctx: "焼き加減" },
      { en: "Could we move to a quieter table?", ja: "もう少し静かな席に移れますか？", ctx: "席変更" },
      { en: "Does this dish contain nuts?", ja: "この料理にナッツは入っていますか？", ctx: "アレルギー" },
      { en: "Can I add a 20% gratuity?", ja: "20%のチップを追加してください。", ctx: "チップ" },
      { en: "Can you make it without onions?", ja: "玉ねぎなしで作ってもらえますか？", ctx: "カスタム" },
      { en: "We'd like to order an appetizer.", ja: "前菜を注文したいです。", ctx: "コース" },
      { en: "Is the kitchen still open?", ja: "キッチンはまだ開いていますか？", ctx: "営業時間" },
      { en: "Is the steak grass-fed?", ja: "ステーキはグラスフェッドですか？", ctx: "食材" },
    ],
    advanced: [
      { en: "We'd love a tasting menu with wine pairings.", ja: "ワインペアリング付きのテイスティングメニューをお願いします。", ctx: "コース" },
      { en: "Could the chef do a gluten-free preparation?", ja: "シェフにグルテンフリーで調理してもらえますか？", ctx: "特別対応" },
      { en: "We're celebrating an anniversary—could you do something special?", ja: "記念日なのですが何か特別なことをしてもらえますか？", ctx: "記念日" },
      { en: "I'd like to compliment the chef.", ja: "素晴らしい料理についてシェフに伝えたいです。", ctx: "称賛" },
      { en: "Is there a sommelier to suggest a bottle?", ja: "ワインを提案してくれるソムリエはいますか？", ctx: "ワイン" },
      { en: "Could we see the evening's specials?", ja: "本日のスペシャルメニューを見せてもらえますか？", ctx: "本日メニュー" },
      { en: "I'd like to reserve for eight next Saturday.", ja: "来週土曜日に8名で予約したいです。", ctx: "予約" },
      { en: "This dish isn't what I ordered.", ja: "料理が注文したものと違います。", ctx: "クレーム" },
      { en: "Could we have a private dining room?", ja: "個室はありますか？", ctx: "個室" },
      { en: "Could I have an itemized receipt for expenses?", ja: "経費申請のために明細付きの領収書をお願いします。", ctx: "領収書" },
    ],
  },
  shopping: {
    label: 'ショッピング', icon: '🛍️',
    beginner: [
      { en: "How much is this?", ja: "これはいくらですか？", ctx: "値段" },
      { en: "Do you have this in a larger size?", ja: "大きいサイズはありますか？", ctx: "サイズ" },
      { en: "Can I try this on?", ja: "試着できますか？", ctx: "試着" },
      { en: "I'll take this one.", ja: "これをください。", ctx: "購入" },
      { en: "Do you accept credit cards?", ja: "クレジットカードは使えますか？", ctx: "支払い" },
      { en: "Is this on sale?", ja: "これはセールですか？", ctx: "割引" },
      { en: "Where is the fitting room?", ja: "試着室はどこですか？", ctx: "試着室" },
      { en: "Do you have this in blue?", ja: "これの青色はありますか？", ctx: "色" },
      { en: "I'm just browsing, thanks.", ja: "見ているだけです、ありがとう。", ctx: "声かけ" },
      { en: "Can I get a bag for this?", ja: "袋に入れてもらえますか？", ctx: "袋" },
    ],
    intermediate: [
      { en: "I'd like to return this item.", ja: "この商品を返品したいです。", ctx: "返品" },
      { en: "Do you have a warranty on this?", ja: "これには保証はありますか？", ctx: "保証" },
      { en: "Can I exchange this for a different color?", ja: "違う色と交換できますか？", ctx: "交換" },
      { en: "Is there a discount for buying multiple?", ja: "まとめ買いで割引はありますか？", ctx: "割引" },
      { en: "Do you ship internationally?", ja: "国際配送はしていますか？", ctx: "配送" },
      { en: "Could you gift wrap this?", ja: "ギフト包装してもらえますか？", ctx: "包装" },
      { en: "What's your return policy?", ja: "返品ポリシーはどうなっていますか？", ctx: "ポリシー" },
      { en: "Is this the newest model?", ja: "これは最新モデルですか？", ctx: "確認" },
      { en: "Do you have a loyalty program?", ja: "ポイントカードはありますか？", ctx: "ポイント" },
      { en: "Can you hold this for me?", ja: "取り置きしてもらえますか？", ctx: "取り置き" },
    ],
    advanced: [
      { en: "I'd like to speak with a manager.", ja: "マネージャーに話したいです。", ctx: "クレーム" },
      { en: "Can you price-match this item?", ja: "価格を他店に合わせてもらえますか？", ctx: "価格交渉" },
      { en: "I'd like to place a special order.", ja: "特別注文をしたいです。", ctx: "特注" },
      { en: "Is there a tourist tax refund?", ja: "観光客向けの税金還付はありますか？", ctx: "免税" },
      { en: "I'm looking for something luxury.", ja: "ラグジュアリーな商品を探しています。", ctx: "高級品" },
      { en: "Can you check stock at another branch?", ja: "他の支店に在庫があるか確認してもらえますか？", ctx: "在庫" },
      { en: "I'd like a certificate of authenticity.", ja: "真正証明書をもらえますか？", ctx: "証明書" },
      { en: "Can I have this monogrammed?", ja: "モノグラムを入れてもらえますか？", ctx: "カスタム" },
      { en: "What are the care instructions?", ja: "お手入れ方法を教えてください。", ctx: "ケア" },
      { en: "Is there a VIP shopping service?", ja: "VIPショッピングサービスはありますか？", ctx: "VIP" },
    ],
  },
  transport: {
    label: '交通', icon: '🚕',
    beginner: [
      { en: "Take me to this address, please.", ja: "この住所まで連れて行ってください。", ctx: "タクシー" },
      { en: "How much to downtown?", ja: "ダウンタウンまでいくらですか？", ctx: "料金" },
      { en: "Can you stop here?", ja: "ここで止めてください。", ctx: "下車" },
      { en: "How do I get to Times Square?", ja: "タイムズスクエアへの行き方は？", ctx: "道案内" },
      { en: "One ticket to Grand Central, please.", ja: "グランドセントラルまで1枚ください。", ctx: "電車" },
      { en: "Which bus goes to the museum?", ja: "博物館へはどのバスですか？", ctx: "バス" },
      { en: "I think I'm on the wrong train.", ja: "電車を間違えたようです。", ctx: "トラブル" },
      { en: "Where can I rent a bike?", ja: "自転車はどこで借りられますか？", ctx: "レンタル" },
      { en: "Is this seat taken?", ja: "ここは空いていますか？", ctx: "座席" },
      { en: "Can you call me a cab?", ja: "タクシーを呼んでもらえますか？", ctx: "手配" },
    ],
    intermediate: [
      { en: "How long does it take by subway?", ja: "地下鉄でどのくらいかかりますか？", ctx: "所要時間" },
      { en: "Is there a direct train or do I need to transfer?", ja: "直通電車はありますか？", ctx: "乗り換え" },
      { en: "Can I get an Uber to the airport?", ja: "空港までウーバーを呼べますか？", ctx: "配車" },
      { en: "Where can I buy a MetroCard?", ja: "メトロカードはどこで買えますか？", ctx: "交通カード" },
      { en: "Does this bus go to Central Park?", ja: "このバスはセントラルパークに行きますか？", ctx: "バス" },
      { en: "I'd like to rent a car for the weekend.", ja: "週末に車を借りたいのですが。", ctx: "レンタカー" },
      { en: "What's the speed limit here?", ja: "ここの制限速度は何キロですか？", ctx: "運転" },
      { en: "Where's the nearest gas station?", ja: "最寄りのガソリンスタンドはどこですか？", ctx: "ガソリン" },
      { en: "How often does the subway run?", ja: "地下鉄は何分おきに来ますか？", ctx: "頻度" },
      { en: "Is there a bus pass I can buy?", ja: "バスのパスは購入できますか？", ctx: "パス" },
    ],
    advanced: [
      { en: "I'd like to dispute this fare—the meter seemed off.", ja: "料金に疑問があります。メーターがおかしかったようです。", ctx: "料金トラブル" },
      { en: "Can you take the highway to save time?", ja: "時間を節約するために高速道路を使ってください。", ctx: "ルート" },
      { en: "I left something in the taxi earlier.", ja: "今日の早い時間にタクシーに忘れ物をしました。", ctx: "忘れ物" },
      { en: "I'd like a private car for the week.", ja: "1週間、専用車を手配したいです。", ctx: "チャーター" },
      { en: "What are the road conditions on that route?", ja: "そのルートの道路状況はどうですか？", ctx: "道路情報" },
      { en: "Is there a scenic route you'd recommend?", ja: "おすすめの景色の良いルートはありますか？", ctx: "観光" },
      { en: "Could you wait while I run a quick errand?", ja: "少し用事を済ませる間待ってもらえますか？", ctx: "待機" },
      { en: "I need a receipt with the full trip details.", ja: "全行程の詳細が載った領収書をください。", ctx: "領収書" },
      { en: "What's the fastest way to the airport during rush hour?", ja: "ラッシュアワーに空港へ行く最速の方法は？", ctx: "ラッシュ" },
      { en: "Do you accept foreign credit cards?", ja: "海外のクレジットカードは使えますか？", ctx: "支払い" },
    ],
  },
};

const SCENARIOS = {
  airport: { beginner: "空港のチェックインカウンターでスタッフと会話する", intermediate: "乗り継ぎ便の変更をスタッフに依頼する", advanced: "オーバーブッキングで補償を交渉する" },
  hotel: { beginner: "ホテルのフロントでチェックインする", intermediate: "部屋の問題をフロントに報告し解決する", advanced: "請求の誤りをクレームし解決する" },
  restaurant: { beginner: "レストランで注文する", intermediate: "食事中のリクエストや確認をする", advanced: "特別なコースディナーをアレンジする" },
  shopping: { beginner: "洋服店で買い物する", intermediate: "返品・交換の対応をする", advanced: "価格交渉で割引を引き出す" },
  transport: { beginner: "タクシーで目的地まで行く", intermediate: "道に迷ってルートを調べる", advanced: "料金トラブルをうまく解決する" },
};

const OPENERS = {
  airport: { beginner: "Hi! Welcome to the check-in counter. Passport ready?", intermediate: "Good morning! Your connecting flight's been affected. How can I help?", advanced: "I'm sorry—your flight's been overbooked. I'm here to assist." },
  hotel: { beginner: "Welcome! Do you have a reservation?", intermediate: "Good evening! Having issues with your room?", advanced: "Good evening. You'd like to discuss your bill?" },
  restaurant: { beginner: "Hi! Table for how many tonight?", intermediate: "Good evening! What can I do for you?", advanced: "Good evening! Celebrating something special?" },
  shopping: { beginner: "Hi! Can I help you find something?", intermediate: "Hello! Looking to return or exchange something?", advanced: "Welcome! Looking for something special?" },
  transport: { beginner: "Hey! Where to?", intermediate: "Hi! You look lost—need help?", advanced: "Where are you headed?" },
};

const styles = {
  app: { fontFamily: "'Nunito', sans-serif", background: '#f9f4ee', height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  header: { background: 'linear-gradient(135deg,#0d2340,#1a3a5c)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 },
  headerTitle: { fontSize: 17, fontWeight: 900, color: '#fff' },
  levelBtn: (active) => ({ fontSize: 10, padding: '4px 10px', borderRadius: 20, border: '1px solid rgba(255,255,255,.3)', background: active ? 'rgba(255,255,255,.2)' : 'transparent', color: active ? '#fff' : 'rgba(255,255,255,.5)', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }),
  screens: { flex: 1, overflow: 'hidden', position: 'relative' },
  screen: { position: 'absolute', inset: 0, overflowY: 'auto', padding: '14px 14px 76px', WebkitOverflowScrolling: 'touch' },
  catScroll: { display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 12 },
  catBtn: (active) => ({ flexShrink: 0, padding: '6px 12px', borderRadius: 20, border: `1.5px solid ${active ? '#1868a8' : '#e8d5b8'}`, background: active ? '#1868a8' : '#fff', color: active ? '#fff' : '#4a6070', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap' }),
  phraseCard: { background: '#fff', border: '1px solid #e8d5b8', borderRadius: 14, padding: '11px 12px', display: 'flex', gap: 9, alignItems: 'flex-start', marginBottom: 8 },
  phraseNum: { fontFamily: 'monospace', fontSize: 10, color: '#8aa0b0', minWidth: 18, paddingTop: 2 },
  phraseEn: { fontSize: 14, fontWeight: 800, color: '#0d2340', lineHeight: 1.35 },
  phraseJa: { fontSize: 12, color: '#4a6070', marginTop: 3, fontWeight: 600 },
  phraseCtx: { display: 'inline-block', fontSize: 10, color: '#0f4f85', background: '#dff0fc', borderRadius: 20, padding: '2px 8px', marginTop: 4, fontWeight: 700 },
  audioBtn: { width: 34, height: 34, borderRadius: '50%', background: '#dff0fc', border: 'none', cursor: 'pointer', fontSize: 14, color: '#0f4f85', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardArea: { perspective: 900, marginBottom: 14 },
  cardWrap: (flipped) => ({ width: '100%', height: 176, position: 'relative', transformStyle: 'preserve-3d', transition: 'transform .5s', transform: flipped ? 'rotateY(180deg)' : 'none', cursor: 'pointer' }),
  cardFace: { position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.25rem', textAlign: 'center' },
  cardFront: { background: 'linear-gradient(135deg,#1868a8,#1a3a5c)', boxShadow: '0 6px 32px rgba(13,35,64,.18)' },
  cardBack: { background: '#fff', border: '2px solid #e8d5b8', transform: 'rotateY(180deg)', boxShadow: '0 6px 32px rgba(13,35,64,.18)' },
  navRow: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 14 },
  navBtn: { width: 44, height: 44, borderRadius: '50%', border: '2px solid #e8d5b8', background: '#fff', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4a6070' },
  wideBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, width: '100%', padding: 11, borderRadius: 14, border: '1.5px solid #e8d5b8', background: '#fff', color: '#4a6070', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' },
  quizHd: { background: 'linear-gradient(135deg,#1868a8,#1a3a5c)', borderRadius: 20, padding: 16, marginBottom: 14 },
  modePill: { display: 'inline-flex', background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: 3, gap: 3, marginBottom: 10 },
  modeBtn: (active) => ({ padding: '5px 14px', borderRadius: 17, border: 'none', background: active ? '#fff' : 'transparent', color: active ? '#0f4f85' : 'rgba(255,255,255,.65)', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }),
  progRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 },
  scoreBox: { background: '#fff', borderRadius: 14, padding: '8px 12px', boxShadow: '0 2px 16px rgba(13,35,64,.1)' },
  quizOpts: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 },
  optBtn: (state) => ({ padding: '12px 10px', borderRadius: 14, border: `1.5px solid ${state === 'correct' ? '#17926b' : state === 'wrong' ? '#d95f3b' : '#e8d5b8'}`, background: state === 'correct' ? '#dff5ec' : state === 'wrong' ? '#fceee8' : '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer', textAlign: 'left', color: state === 'correct' ? '#0b5e45' : state === 'wrong' ? '#8b2e16' : '#1a2e42', lineHeight: 1.4, fontFamily: 'inherit' }),
  rpScenario: { background: 'linear-gradient(135deg,#1868a8,#1a3a5c)', borderRadius: 20, padding: '14px 16px', marginBottom: 12 },
  statsRow: { display: 'flex', alignItems: 'center', gap: 10, background: '#fff', borderRadius: 14, padding: '9px 12px', marginBottom: 10, boxShadow: '0 2px 16px rgba(13,35,64,.1)' },
  hints: { display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 10 },
  hintChip: { flexShrink: 0, fontSize: 11, padding: '6px 11px', borderRadius: 20, background: '#dff0fc', color: '#0f4f85', border: '1.5px solid #8ec8f0', cursor: 'pointer', fontWeight: 700, fontFamily: 'inherit' },
  chatBox: { background: '#fff', border: '1px solid #e8d5b8', borderRadius: 20, padding: 10, minHeight: 150, maxHeight: 220, overflowY: 'auto', marginBottom: 8, display: 'flex', flexDirection: 'column', gap: 8 },
  msg: (role) => ({ display: 'flex', gap: 6, alignItems: 'flex-start', flexDirection: role === 'user' ? 'row-reverse' : 'row' }),
  avatar: (role) => ({ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, flexShrink: 0, background: role === 'ai' ? 'linear-gradient(135deg,#1868a8,#1a3a5c)' : 'linear-gradient(135deg,#17926b,#0b6b4e)', color: '#fff' }),
  bubble: (role) => ({ maxWidth: '82%', padding: '8px 11px', borderRadius: 10, fontSize: 13, lineHeight: 1.5, background: role === 'ai' ? '#f9f4ee' : 'linear-gradient(135deg,#1868a8,#0f4f85)', color: role === 'ai' ? '#1a2e42' : '#fff', border: role === 'ai' ? '1px solid #e8d5b8' : 'none', borderRadius: role === 'ai' ? '3px 10px 10px 10px' : '10px 3px 10px 10px' }),
  inputRow: { display: 'flex', gap: 7, alignItems: 'center', marginBottom: 8 },
  input: { flex: 1, padding: '11px 13px', borderRadius: 12, border: '1.5px solid #e8d5b8', background: '#fff', fontSize: 14, fontFamily: 'inherit', color: '#1a2e42', outline: 'none' },
  micBtn: (listening) => ({ width: 46, height: 46, borderRadius: 12, background: listening ? '#d95f3b' : '#fff', border: `1.5px solid ${listening ? '#d95f3b' : '#e8d5b8'}`, color: listening ? '#fff' : '#4a6070', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }),
  sendBtn: { width: 46, height: 46, borderRadius: 12, background: '#1868a8', border: 'none', color: '#fff', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  actionsRow: { display: 'flex', gap: 7 },
  actionBtn: (variant) => ({ flex: 1, padding: 11, borderRadius: 14, fontSize: 12, fontWeight: 700, cursor: 'pointer', border: variant === 'danger' ? '1.5px solid #f2b49a' : '1.5px solid #e8d5b8', background: variant === 'danger' ? '#fceee8' : '#fff', color: variant === 'danger' ? '#8b2e16' : '#1a2e42', fontFamily: 'inherit' }),
  doneCard: { background: 'linear-gradient(135deg,#1868a8,#1a3a5c)', borderRadius: 20, padding: '2rem 1.25rem', textAlign: 'center', marginBottom: 16, boxShadow: '0 6px 32px rgba(13,35,64,.18)' },
  tabBar: { background: '#fff', borderTop: '1px solid #e8d5b8', display: 'flex', flexShrink: 0, boxShadow: '0 -3px 14px rgba(13,35,64,.07)' },
  tabBtn: (active) => ({ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, border: 'none', background: 'transparent', cursor: 'pointer', color: active ? '#1868a8' : '#8aa0b0', padding: '8px 0', fontFamily: 'inherit' }),
};

export default function Home() {
  const [tab, setTab] = useState('phrases');
  const [level, setLevel] = useState('beginner');
  const [cat, setCat] = useState('airport');
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [cardOrder, setCardOrder] = useState([]);
  const [qPhrases, setQPhrases] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [qScore, setQScore] = useState(0);
  const [qMode, setQMode] = useState('ja2en');
  const [qAnswered, setQAnswered] = useState(false);
  const [optStates, setOptStates] = useState({});
  const [qFeedback, setQFeedback] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [rpScore, setRpScore] = useState(0);
  const [rpTurns, setRpTurns] = useState(0);
  const [rpStarted, setRpStarted] = useState(false);
  const [listening, setListening] = useState(false);
  const [micStatus, setMicStatus] = useState('');
  const [doneScore, setDoneScore] = useState(null);
  const chatBoxRef = useRef(null);
  const recogRef = useRef(null);

  const getPhrases = (l = level, c = cat) => {
    const d = PD[c][l];
    return d && d.length ? d : PD[c].beginner;
  };

  useEffect(() => {
    const ps = getPhrases();
    setCardOrder([...Array(ps.length).keys()]);
    setCardIdx(0); setCardFlipped(false);
  }, [cat, level]);

  useEffect(() => {
    if (tab === 'quiz') initQuiz();
    if (tab === 'roleplay' && !rpStarted) startRP();
  }, [tab, cat, level]);

  useEffect(() => {
    if (chatBoxRef.current) chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
  }, [messages]);

  const speak = (text) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.88;
    speechSynthesis.speak(u);
  };

  const initQuiz = () => {
    const ps = [...getPhrases()];
    for (let i = ps.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ps[i], ps[j]] = [ps[j], ps[i]]; }
    setQPhrases(ps); setQIdx(0); setQScore(0); setQAnswered(false); setOptStates({}); setQFeedback('');
  };

  const getOpts = (idx) => {
    if (!qPhrases[idx]) return [];
    const cur = qPhrases[idx];
    const wrongs = getPhrases().filter(p => p !== cur).sort(() => Math.random() - .5).slice(0, 3);
    return [cur, ...wrongs].sort(() => Math.random() - .5);
  };

  const answerQ = (en) => {
    if (qAnswered) return;
    setQAnswered(true);
    const cur = qPhrases[qIdx];
    const correct = en === cur.en;
    if (correct) setQScore(s => s + 1);
    const newStates = {};
    getOpts(qIdx).forEach(o => { newStates[o.en] = o.en === cur.en ? 'correct' : o.en === en ? 'wrong' : 'neutral'; });
    setOptStates(newStates);
    setQFeedback(correct ? '✅ 正解！Great job!' : `❌ 不正解。正解: ${qMode === 'ja2en' ? cur.en : cur.ja}`);
    if (correct) speak(cur.en);
    setTimeout(() => { setQIdx(i => i + 1); setQAnswered(false); setOptStates({}); setQFeedback(''); }, 1600);
  };

  const startRP = () => {
    const opener = OPENERS[cat]?.[level] || "Hi! How can I help?";
    const sys = `You are a friendly American in this travel scenario: "${SCENARIOS[cat]?.[level]}". Speak in ${level === 'beginner' ? 'simple, short, clear sentences' : 'natural American English'}. After the user speaks, reply naturally AND add brief Japanese feedback: [English reply] | 📝 [フィードバック]. Keep replies SHORT. User is practicing: ${getPhrases().map(p => p.en).join('; ')}.`;
    setMessages([{ role: 'ai', text: opener, fb: '' }]);
    setChatHistory([{ role: 'user', content: `[SYSTEM: ${sys}]\n[START]` }, { role: 'assistant', content: opener }]);
    setRpScore(0); setRpTurns(0); setRpStarted(true);
  };

  const sendMsg = async () => {
    const t = input.trim(); if (!t || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: t, fb: '' }]);
    const newTurns = rpTurns + 1; setRpTurns(newTurns);
    setLoading(true);
    const newHistory = [...chatHistory, { role: 'user', content: t }];
    setChatHistory(newHistory);
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: newHistory }) });
      const data = await res.json();
      const reply = data.content || "Could you say that again?";
      setChatHistory(prev => [...prev, { role: 'assistant', content: reply }]);
      const parts = reply.split('|');
      const eng = (parts[0] || reply).trim();
      const fb = (parts[1] || '').trim();
      setMessages(prev => [...prev, { role: 'ai', text: eng, fb }]);
      if (eng) speak(eng.replace(/📝.*/, '').trim());
      const good = ['good', 'great', 'perfect', 'excellent', 'well done', 'nice', 'correct', 'exactly'];
      if (good.some(w => reply.toLowerCase().includes(w))) setRpScore(s => Math.min(100, s + 15));
      else setRpScore(s => Math.min(100, s + 8));
      if (newTurns >= 5) setTimeout(() => endRP(rpScore), 1500);
  } catch(e) { 
  console.error('API Error:', e);
  setMessages(prev => [...prev, { role: 'ai', text: "Sorry, couldn't connect! Error: " + e.message, fb: '' }]); 
}
  };

  const endRP = (score) => {
    setDoneScore(score);
    setTab('complete');
  };

  const toggleMic = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setMicStatus('⚠️ Chromeで試してください'); return; }
    if (listening) { recogRef.current?.stop(); setListening(false); setMicStatus(''); return; }
    const r = new SR();
    r.lang = 'en-US'; r.continuous = false; r.interimResults = true;
    r.onstart = () => { setListening(true); setMicStatus('🎤 聞いています...'); };
    r.onresult = (e) => {
      let interim = '', final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      setInput(final || interim);
      if (final) setMicStatus(`✅ 「${final.trim()}」`);
    };
    r.onerror = (e) => { setMicStatus('⚠️ ' + e.error); setListening(false); };
    r.onend = () => { setListening(false); setTimeout(() => setMicStatus(''), 2000); };
    recogRef.current = r;
    r.start();
  };

  const shuffleCards = () => {
    const arr = [...cardOrder];
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    setCardOrder(arr); setCardIdx(0); setCardFlipped(false);
  };

  const ps = getPhrases();
  const currentCard = ps[cardOrder[cardIdx]] || ps[0];
  const currentQ = qPhrases[qIdx];
  const opts = currentQ ? getOpts(qIdx) : [];

  const CatTabs = ({ id }) => (
    <div style={styles.catScroll} id={id}>
      {Object.entries(PD).map(([k, v]) => (
        <button key={k} style={styles.catBtn(k === cat)} onClick={() => { setCat(k); setRpStarted(false); }}>{v.icon} {v.label}</button>
      ))}
    </div>
  );

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-thumb{background:#e8d5b8;border-radius:2px}`}</style>
      <div style={styles.app}>
        {/* HEADER */}
        <div style={styles.header}>
          <span style={{ fontSize: 20 }}>✈</span>
          <span style={styles.headerTitle}>Travel English</span>
          <div style={{ display: 'flex', gap: 4, marginLeft: 'auto' }}>
            {['beginner', 'intermediate', 'advanced'].map(l => (
              <button key={l} style={styles.levelBtn(l === level)} onClick={() => { setLevel(l); setRpStarted(false); }}>
                {l === 'beginner' ? '初心者' : l === 'intermediate' ? '中級' : '上級'}
              </button>
            ))}
          </div>
        </div>

        {/* SCREENS */}
        <div style={styles.screens}>

          {/* PHRASES */}
          {tab === 'phrases' && (
            <div style={styles.screen}>
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#0d2340' }}>{PD[cat].icon} {PD[cat].label}</div>
                <div style={{ fontSize: 11, color: '#4a6070', marginTop: 2 }}>{level === 'beginner' ? '初心者' : level === 'intermediate' ? '中級者' : '上級者'} · 今日の10フレーズ</div>
              </div>
              <CatTabs id="cats-p" />
              {ps.map((p, i) => (
                <div key={i} style={styles.phraseCard}>
                  <span style={styles.phraseNum}>{String(i + 1).padStart(2, '0')}</span>
                  <div style={{ flex: 1 }}>
                    <div style={styles.phraseEn}>{p.en}</div>
                    <div style={styles.phraseJa}>{p.ja}</div>
                    <span style={styles.phraseCtx}>{p.ctx}</span>
                  </div>
                  <button style={styles.audioBtn} onClick={() => speak(p.en)}>♪</button>
                </div>
              ))}
            </div>
          )}

          {/* FLASHCARD */}
          {tab === 'flashcard' && (
            <div style={styles.screen}>
              <div style={{ marginBottom: 12 }}><div style={{ fontSize: 18, fontWeight: 900, color: '#0d2340' }}>カード学習</div><div style={{ fontSize: 11, color: '#4a6070', marginTop: 2 }}>タップして日英を切り替えよう</div></div>
              <CatTabs id="cats-c" />
              <div style={styles.cardArea}>
                <div style={styles.cardWrap(cardFlipped)} onClick={() => setCardFlipped(f => !f)}>
                  <div style={{ ...styles.cardFace, ...styles.cardFront }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: '#8ec8f0', marginBottom: 8 }}>English</div>
                    <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', lineHeight: 1.3 }}>{currentCard?.en}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,.4)', marginTop: 10 }}>タップして日本語を見る ↓</div>
                  </div>
                  <div style={{ ...styles.cardFace, ...styles.cardBack }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: '#8aa0b0', marginBottom: 8 }}>日本語訳</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: '#0d2340', marginBottom: 7 }}>{currentCard?.ja}</div>
                    <div style={{ fontSize: 11, color: '#4a6070', background: '#dff0fc', padding: '3px 10px', borderRadius: 20, fontWeight: 600 }}>{currentCard?.ctx}</div>
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'center', fontSize: 11, color: '#8aa0b0', marginBottom: 12 }}>カードをタップして裏返す</div>
              <div style={styles.navRow}>
                <button style={styles.navBtn} onClick={() => { setCardIdx(i => (i - 1 + ps.length) % ps.length); setCardFlipped(false); }}>←</button>
                <span style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: '#4a6070', minWidth: 52, textAlign: 'center' }}>{cardIdx + 1} / {ps.length}</span>
                <button style={styles.navBtn} onClick={() => { setCardIdx(i => (i + 1) % ps.length); setCardFlipped(false); }}>→</button>
                <button style={{ ...styles.navBtn, background: '#dff0fc', border: 'none', color: '#0f4f85' }} onClick={() => speak(currentCard?.en)}>♪</button>
              </div>
              <button style={styles.wideBtn} onClick={shuffleCards}>🔀 シャッフル</button>
            </div>
          )}

          {/* QUIZ */}
          {tab === 'quiz' && (
            <div style={styles.screen}>
              <CatTabs id="cats-q" />
              <div style={styles.progRow}>
                <div style={styles.scoreBox}><div style={{ fontSize: 10, color: '#8aa0b0', fontWeight: 700 }}>スコア</div><div style={{ fontSize: 20, fontWeight: 900, color: '#0f4f85', fontFamily: 'monospace' }}>{qScore}</div></div>
                <div style={{ flex: 1, height: 7, background: '#e8d5b8', borderRadius: 4, overflow: 'hidden' }}><div style={{ height: '100%', borderRadius: 4, background: '#1868a8', width: `${Math.round((qIdx / (qPhrases.length || 1)) * 100)}%`, transition: 'width .4s' }} /></div>
                <span style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 700, color: '#4a6070' }}>{qIdx}/{qPhrases.length}</span>
              </div>
              {qIdx < qPhrases.length ? (
                <>
                  <div style={styles.quizHd}>
                    <div style={styles.modePill}>
                      <button style={styles.modeBtn(qMode === 'ja2en')} onClick={() => { setQMode('ja2en'); initQuiz(); }}>日→英</button>
                      <button style={styles.modeBtn(qMode === 'en2ja')} onClick={() => { setQMode('en2ja'); initQuiz(); }}>英→日</button>
                    </div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: '#8ec8f0', marginBottom: 5 }}>{qMode === 'ja2en' ? '日本語 → 英語' : '英語 → 日本語'}</div>
                    <div style={{ fontSize: 17, fontWeight: 900, color: '#fff', lineHeight: 1.4 }}>{qMode === 'ja2en' ? currentQ?.ja : currentQ?.en}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,.6)', marginTop: 4 }}>{currentQ?.ctx}</div>
                  </div>
                  {qFeedback && <div style={{ borderRadius: 14, padding: '10px 13px', fontSize: 13, fontWeight: 700, marginBottom: 10, background: qFeedback.startsWith('✅') ? '#dff5ec' : '#fceee8', color: qFeedback.startsWith('✅') ? '#0b5e45' : '#8b2e16', border: `1px solid ${qFeedback.startsWith('✅') ? '#85d4b6' : '#f2b49a'}` }}>{qFeedback}</div>}
                  <div style={styles.quizOpts}>
                    {opts.map(o => (
                      <button key={o.en} style={styles.optBtn(optStates[o.en] || 'neutral')} onClick={() => answerQ(o.en)} disabled={qAnswered}>
                        {qMode === 'ja2en' ? o.en : o.ja}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div style={{ ...styles.quizHd, textAlign: 'center' }}>
                  <div style={{ fontSize: 40 }}>🎉</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', marginTop: 8 }}>完了！{qScore}/{qPhrases.length} 正解！</div>
                </div>
              )}
              <button style={styles.wideBtn} onClick={initQuiz}>↺ やり直す</button>
            </div>
          )}

          {/* ROLEPLAY */}
          {tab === 'roleplay' && (
            <div style={styles.screen}>
              <CatTabs id="cats-r" />
              <div style={styles.rpScenario}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: '#8ec8f0', marginBottom: 3 }}>シナリオ</div>
                <div style={{ fontSize: 15, fontWeight: 900, color: '#fff' }}>{PD[cat].icon} {PD[cat].label} — {level === 'beginner' ? '初心者' : level === 'intermediate' ? '中級者' : '上級者'}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,.65)', marginTop: 3 }}>{SCENARIOS[cat]?.[level]}</div>
              </div>
              <div style={styles.statsRow}>
                <div><div style={{ fontSize: 10, color: '#8aa0b0', fontWeight: 700 }}>スコア</div><div style={{ fontSize: 18, fontWeight: 900, color: '#0f4f85', fontFamily: 'monospace' }}>{rpScore}</div></div>
                <div style={{ flex: 1, height: 6, background: '#e8d5b8', borderRadius: 3, overflow: 'hidden' }}><div style={{ height: '100%', borderRadius: 3, background: '#1868a8', width: `${Math.round((rpTurns / 5) * 100)}%`, transition: 'width .4s' }} /></div>
                <span style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 700, color: '#4a6070' }}>{rpTurns}/5</span>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#8aa0b0', letterSpacing: .5, textTransform: 'uppercase', marginBottom: 5 }}>フレーズをタップで入力</div>
              <div style={styles.hints}>
                {ps.slice(0, 5).map((p, i) => <button key={i} style={styles.hintChip} onClick={() => setInput(p.en)}>{p.en}</button>)}
              </div>
              <div style={styles.chatBox} ref={chatBoxRef}>
                {messages.map((m, i) => (
                  <div key={i} style={styles.msg(m.role)}>
                    <div style={styles.avatar(m.role)}>{m.role === 'ai' ? 'AI' : 'You'}</div>
                    <div>
                      <div style={styles.bubble(m.role)}>{m.text}</div>
                      {m.fb && <div style={{ fontSize: 11, color: '#17926b', marginTop: 3, fontStyle: 'italic' }}>{m.fb}</div>}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div style={styles.msg('ai')}>
                    <div style={styles.avatar('ai')}>AI</div>
                    <div style={{ ...styles.bubble('ai'), display: 'flex', gap: 3, alignItems: 'center' }}>
                      {[0, .2, .4].map((d, i) => <span key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: '#8aa0b0', display: 'inline-block', animation: `bounce 1.2s ${d}s infinite` }} />)}
                    </div>
                  </div>
                )}
              </div>
              {micStatus && <div style={{ fontSize: 11, fontWeight: 700, color: micStatus.startsWith('✅') ? '#17926b' : '#d95f3b', textAlign: 'center', marginBottom: 4 }}>{micStatus}</div>}
              <div style={styles.inputRow}>
                <input style={styles.input} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMsg()} placeholder="英語で入力..." />
                <button style={styles.micBtn(listening)} onClick={toggleMic}>🎤</button>
                <button style={styles.sendBtn} onClick={sendMsg} disabled={loading}>↑</button>
              </div>
              <div style={styles.actionsRow}>
                <button style={styles.actionBtn('sec')} onClick={() => { setRpStarted(false); startRP(); }}>↺ 再スタート</button>
                <button style={styles.actionBtn('danger')} onClick={() => endRP(rpScore)}>終了して結果 →</button>
              </div>
            </div>
          )}

          {/* COMPLETE */}
          {tab === 'complete' && (
            <div style={styles.screen}>
              <div style={styles.doneCard}>
                <div style={{ fontSize: 44 }}>✈</div>
                <div style={{ fontSize: 60, fontWeight: 900, color: '#fff', fontFamily: 'monospace', lineHeight: 1 }}>{doneScore}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', margin: '10px 0 5px' }}>
                  {doneScore >= 80 ? '素晴らしい！Excellent! 🎉' : doneScore >= 50 ? 'よくできました！Good Job! 👏' : 'お疲れ様でした！Keep Practicing! 💪'}
                </div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,.7)' }}>
                  {doneScore >= 80 ? 'とても流暢に会話できています！旅行で即戦力です。' : doneScore >= 50 ? '会話の基礎はできています。もう少し練習を続けましょう。' : '最初は難しくて当然。毎日少しずつ練習しましょう！'}
                </div>
              </div>
              <button style={{ ...styles.wideBtn, background: '#1868a8', color: '#fff', border: 'none', marginBottom: 8 }} onClick={() => { setRpStarted(false); setTab('roleplay'); }}>← もう一度練習</button>
              <button style={styles.wideBtn} onClick={() => setTab('phrases')}>フレーズ一覧へ</button>
            </div>
          )}
        </div>

        {/* TAB BAR */}
        <div style={styles.tabBar}>
          {[['phrases', '📋', 'フレーズ'], ['flashcard', '🃏', 'カード'], ['quiz', '🧠', 'クイズ'], ['roleplay', '🎭', '会話練習']].map(([id, icon, label]) => (
            <button key={id} style={styles.tabBtn(tab === id)} onClick={() => setTab(id)}>
              <span style={{ fontSize: 18 }}>{icon}</span>
              <span style={{ fontSize: 10, fontWeight: 700 }}>{label}</span>
            </button>
          ))}
        </div>
      </div>
      <style>{`@keyframes bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-4px)}}`}</style>
    </>
  );
}