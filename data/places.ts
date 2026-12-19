export type Place = {
  slug: string; name: string; area: string; category: string; enCategory: string;
  description: string; image: string; tags: string[]; price: string; duration: string;
};

export const places: Place[] = [
  {slug:'naruto-whirlpools',name:'鳴門の渦潮',area:'徳島',category:'絶景・自然',enCategory:'Nature',description:'潮の満ち引きが生み出す、世界有数のダイナミックな渦潮。',image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',tags:['絶景','自然','家族旅行'],price:'観潮船は有料',duration:'約1〜2時間'},
  {slug:'sanuki-udon',name:'讃岐うどん巡り',area:'香川',category:'グルメ',enCategory:'Food',description:'店ごとに異なる麺のコシと出汁を楽しむ、香川の定番体験。',image:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=85',tags:['うどん','ローカルフード','食べ歩き'],price:'¥300〜',duration:'半日〜'},
  {slug:'dogo-onsen',name:'道後温泉',area:'愛媛',category:'温泉',enCategory:'Onsen',description:'歴史ある温泉街で、湯上がりの散策まで楽しむ。',image:'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85',tags:['温泉','歴史','街歩き'],price:'入浴施設により異なる',duration:'約2〜3時間'},
  {slug:'shimanto-river',name:'四万十川',area:'高知',category:'絶景・自然',enCategory:'Nature',description:'清流と山々が織りなす風景。カヌーや沈下橋巡りも。',image:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85',tags:['清流','アクティビティ','ドライブ'],price:'散策無料',duration:'半日〜1日'},
  {slug:'shodoshima-cafe',name:'小豆島の海辺カフェ',area:'香川',category:'カフェ',enCategory:'Cafes',description:'瀬戸内海を眺めながら、島時間を味わうカフェ巡り。',image:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85',tags:['カフェ','瀬戸内海','島旅'],price:'¥1,000〜',duration:'約1〜2時間'},
  {slug:'iya-valley',name:'祖谷渓・かずら橋',area:'徳島',category:'絶景・自然',enCategory:'Nature',description:'深い渓谷と秘境感あふれる山里をめぐる。',image:'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',tags:['秘境','絶景','ドライブ'],price:'施設により異なる',duration:'半日〜1日'},
  {slug:'katsuo-kochi',name:'高知・かつおのたたき',area:'高知',category:'グルメ',enCategory:'Food',description:'藁焼きの香ばしさと、土地ごとの食べ方を楽しむ高知の名物。',image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85',tags:['郷土料理','海鮮','ローカルフード'],price:'店舗により異なる',duration:'約1時間'},
  {slug:'shimanami-kaido',name:'しまなみ海道',area:'愛媛',category:'アクティビティ',enCategory:'Activities',description:'島々を橋でつなぐ、瀬戸内海のサイクリングルート。',image:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85',tags:['サイクリング','島旅','絶景'],price:'レンタル等は別途',duration:'半日〜1日'}
];
