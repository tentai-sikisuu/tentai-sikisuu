/* =========================================================
   日高愛子 OFFICIAL WEBSITE ― 設定ファイル
   文章・リンク・並び順は、基本的にこのファイルだけ直せばOK。
   URLが "" (空) のボタンやリンクは、サイトに表示されません。
   ========================================================= */

window.SITE = {

  /* ---------- PICK UP（上から順に表示されます） ----------
     募集時期に合わせて、ブロックごと上下を入れ替えてください。
     アバター®を募集するときは、アバターのブロックを一番上へ。 */
  pickup: [
    {
      id: "yosei",
      label: "天体色数® 鑑定師養成講座",
      title: "好きなことを学び、<br>人の可能性を発見する仕事へ。",
      text: "占星術・数秘・色彩を通じて、自分や大切な人の個性、才能、可能性を読み解く。<br>占いや自己分析が好きな方、好きなことを副業にしたい方、自分のサービスに鑑定を取り入れたい方へ。",
      image: "img/tentai-circle.png",
      imageAlt: "天体色数®の12色とフルーツ・オブ・ライフの図",
      imageStyle: "circle",
      button: "鑑定師養成講座の詳細を見る",
      url: "https://tentai-sikisuu.github.io/yosei/"
    },
    {
      id: "menkara",
      label: "メンカラ鑑定",
      title: "あなたが推される理由、<br>知ってる？♡",
      text: "世界に一冊だけの「推される私の取扱説明書」。<br>あなたの才能、魅力、密かな欲望、魅力を封印するクセなどを読み解く、オーダーメイド鑑定書。<br>自分探しにも、人間関係にも、じぶんビジネスにも。",
      image: "img/menkara-book.jpg",
      imageAlt: "メンカラ鑑定書「推される私の取扱説明書」の表紙",
      imageStyle: "book",
      subImage: "img/menkara-chara.png",
      subImageAlt: "12色のメンカラ ドット絵キャラクター",
      button: "メンカラ鑑定の詳細を見る",
      url: "https://tentai-sikisuu.github.io/menkara-lp/"
    },
    {
      id: "avatar",
      label: "アバター® 体験・コース",
      title: "自分の意識を探究し、<br>望む人生を選択する。",
      text: "自分の信念や意識の仕組みを探究し、自ら人生を選択する力を育てるためのコース。",
      image: "img/avatar.jpg",
      imageAlt: "星空の下でランタンを手に持つ写真。AVATAR® TECHNIQUES FOR EXPLORING CONSCIOUSNESS",
      imageStyle: "photo",
      button: "アバター®について",
      url: "https://nwhpf.hp.peraichi.com/",
      pending: "詳しいご案内は、準備ができしだい公開します。"
    }
  ],

  /* ---------- METHOD のリンク ---------- */
  avatarTrialUrl: "https://nwhpf.hp.peraichi.com/",   /* アバター®無料体験・コース案内のURL */
  tentaiKanteiUrl: "https://oo2iu.hp.peraichi.com/", /* 天体色数®個人鑑定のURL */

  /* ---------- PHILOSOPHY の写真（空なら神聖幾何学の図を表示） ---------- */
  philosophyPhoto: "",
  philosophyPhotoAlt: "日高愛子",

  /* ---------- SNS・お問い合わせ（空のものは表示されません） ---------- */
  instagram: "",
  threads: "",
  note: "",
  contact: "https://lin.ee/uF9QO4K",   /* 鑑定の公式LINE */
  contactLabel: "公式LINEでお問い合わせ",

  /* ---------- フッターの法的表記（ページを用意したらURLを入れる） ---------- */
  privacy: "",
  tokusho: ""
};
