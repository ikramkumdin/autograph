// Landing template data (ported from the design export app.js).

export const THEMES = [
  { id:'simple', name:'Simple & Elegant', desc:'Clean, minimal and timeless.', coverText:'Simple\n& Elegant', cover:'linear-gradient(170deg,#f4ecd9,#eadfc6)', ink:'#7a6a4e', glyphColor:'#c9ab72', dots:['#cbbfa4','#e0938d','#9db08a','#5b7a94','#6b7f92'],
    phone:{ bg:'#f6efe1', ink:'#4a4238', accent:'#b08b4f', sub:'#93876f', chip:'#ece1c9', btnBg:'#2e2a22', btnInk:'#f6efe1' } },
  { id:'pastel', name:'Dreamy Pastel', desc:'Soft colors and dreamy vibes.', coverText:'Dreamy\nPastel', cover:'linear-gradient(150deg,#f7d8e2 5%,#dcd4f0 55%,#c5d5ec)', ink:'#6d6394', glyphColor:'#a89ecb', dots:['#eeb9c4','#b9aed4','#a9cbb8','#a5d5d2','#ead9c2'],
    phone:{ bg:'linear-gradient(160deg,#f9e3ea,#ded6f2 60%,#ccd9ee)', ink:'#524a78', accent:'#8a6fae', sub:'#8d84a8', chip:'#efe6f4', btnBg:'#6d6394', btnInk:'#fdf9ff' } },
  { id:'dark', name:'Dark & Gold', desc:'Bold, classy and modern.', coverText:'Dark\n&\nGold', cover:'linear-gradient(165deg,#241c11,#0f0b07)', ink:'#d9b36a', glyphColor:'#d9b36a', dots:['#141210','#d9a94b','#e08d84','#26324f','#8fa3c4'],
    phone:{ bg:'linear-gradient(170deg,#1c160e,#0f0c08)', ink:'#efe6d2', accent:'#d9b36a', sub:'#9a8e78', chip:'#2e2618', btnBg:'#d9b36a', btnInk:'#1c160e' } },
  { id:'scrapbook', name:'Scrapbook', desc:'Fun, creative and nostalgic.', coverText:'Memories\nthat\nmatter', cover:'linear-gradient(160deg,#c9a878,#ac8a5c)', ink:'#4a3a24', glyphColor:'#f2e9d8', dots:['#8a6647','#6f7a52','#b0a08a','#d8c8a8','#8fa3b8'],
    phone:{ bg:'linear-gradient(165deg,#d9bd92,#c4a274)', ink:'#3f3120', accent:'#8f4238', sub:'#75603f', chip:'#ead9ba', btnBg:'#4a3a24', btnInk:'#f2e9d8' } },
  { id:'floral', name:'Floral Garden', desc:'Fresh, natural and beautiful.', coverText:'Floral\nGarden', cover:'linear-gradient(170deg,#faf3e6,#f1e6d2)', ink:'#8a7a5c', glyphColor:'#d38fa0', dots:['#a9c48f','#e0938d','#e8c9b0','#a5cbc8','#8fb8d8'],
    phone:{ bg:'#faf3e6', ink:'#5c5245', accent:'#c47a88', sub:'#988a74', chip:'#f0e4d0', btnBg:'#7a8055', btnInk:'#faf3e6' } },
  { id:'collage', name:'Photo Collage', desc:'Photos speak louder.', coverText:'Photo\nCollage', cover:'linear-gradient(160deg,#e2d8c4,#cfc2a8)', ink:'#5c5245', glyphColor:'#fff', dots:['#b0a488','#4f5548','#7a8a6a','#5b7a94','#1c1c1c'],
    phone:{ bg:'#eee6d6', ink:'#4a4238', accent:'#5b7a94', sub:'#8d8270', chip:'#e0d5bd', btnBg:'#2e2a26', btnInk:'#f2ede2' } },
  { id:'galaxy', name:'Galaxy Vibes', desc:'For the dreamers.', coverText:'Reach\nfor the\nstars', cover:'linear-gradient(160deg,#584a92 5%,#33295e 55%,#1e1840)', ink:'#ece6fa', glyphColor:'#b9aef0', dots:['#9a7fd4','#5f54c4','#8a6fae','#e08db8','#5b6a94'],
    phone:{ bg:'linear-gradient(165deg,#463a7a,#241f45)', ink:'#ece6fa', accent:'#c9b9f4', sub:'#9a90c4', chip:'#38305e', btnBg:'#c9b9f4', btnInk:'#241f45' } },
  { id:'boho', name:'Boho Soul', desc:'Earthy, warm and artistic.', coverText:'Good vibes\nGreat people\nBeautiful\nmemories', cover:'linear-gradient(200deg,#f2e4d0 40%,#c96f3f 130%)', ink:'#7a4a2a', glyphColor:'#b5824f', dots:['#a5502a','#8a6a3c','#c98f5f','#d9c9a8','#ece2d0'],
    phone:{ bg:'linear-gradient(180deg,#f5ead8,#ecd7bc)', ink:'#5c3a20', accent:'#a5502a', sub:'#937a5c', chip:'#f0dfc4', btnBg:'#a5502a', btnInk:'#f9f0e2' } },
  { id:'minimal', name:'Minimal Black & White', desc:'Simple, stylish and crisp.', coverText:'Less\nis more', cover:'linear-gradient(170deg,#fdfdfb,#f0efeb)', ink:'#262624', glyphColor:'#8a8a86', dots:['#1c1c1c','#8a8a86','#c4c4c0'],
    phone:{ bg:'#fbfbf9', ink:'#222220', accent:'#555552', sub:'#8a8a86', chip:'#ececea', btnBg:'#1c1c1c', btnInk:'#fbfbf9' } },
  { id:'kids', name:'Kids & Fun', desc:'Colorful, playful and happy.', coverText:'Be Kind\nBe You\nBe Happy', cover:'linear-gradient(170deg,#fdf7ec,#f7ecd8)', ink:'#4a443c', glyphColor:'#e8a53c', dots:['#f2c14e','#7ab87a','#e0938d','#8fb8d8','#b9aed4'],
    phone:{ bg:'#fdf7ec', ink:'#4a443c', accent:'#e08d3c', sub:'#9a8f80', chip:'#f7e8cc', btnBg:'#e08d3c', btnInk:'#fff8ec' } }
];

export const DECO: Record<string, [string,string][]> = {
  simple: [
    ['', 'left:22px;top:30px;bottom:36px;width:1px;background:#cdb47e;transform:rotate(6deg)'],
    ['❀', 'left:12px;top:26px;font-size:13px;color:#d0a86a'],
    ['❀', 'left:26px;top:64px;font-size:11px;color:#dcb87c'],
    ['❀', 'left:10px;top:100px;font-size:12px;color:#d0a86a'],
    ['❧', 'left:26px;bottom:30px;font-size:12px;color:#c2ab74']
  ],
  pastel: [
    ['', 'left:-24px;top:-20px;width:110px;height:80px;border-radius:50%;background:rgba(255,255,255,.5);filter:blur(14px)'],
    ['', 'right:-30px;bottom:-16px;width:120px;height:90px;border-radius:50%;background:rgba(197,178,236,.55);filter:blur(16px)'],
    ['✦', 'left:16px;top:22px;font-size:10px;color:#fff'],
    ['✧', 'right:20px;top:52px;font-size:13px;color:#fff'],
    ['✦', 'left:30px;bottom:30px;font-size:9px;color:#fff'],
    ['✧', 'right:34px;bottom:18px;font-size:10px;color:#fff']
  ],
  dark: [
    ['☾', 'right:18px;top:18px;font-size:22px;color:#d9b36a'],
    ['✦', 'left:16px;top:26px;font-size:8px;color:#c9a55c'],
    ['·', 'left:40px;top:14px;font-size:14px;color:#c9a55c'],
    ['✦', 'left:26px;top:60px;font-size:6px;color:#a8874a'],
    ['·', 'right:44px;top:44px;font-size:12px;color:#c9a55c'],
    ['✦', 'right:24px;bottom:52px;font-size:8px;color:#c9a55c'],
    ['·', 'left:20px;bottom:36px;font-size:14px;color:#a8874a'],
    ['❧', 'left:50%;bottom:10px;transform:translateX(-50%) rotate(90deg);font-size:14px;color:#8a6f3c']
  ],
  scrapbook: [
    ['', 'left:10px;top:12px;width:46px;height:54px;background:#fff;box-shadow:0 3px 7px rgba(60,40,20,.3);transform:rotate(-7deg)'],
    ['', 'left:14px;top:16px;width:38px;height:34px;background:repeating-linear-gradient(45deg,#cbd4d8 0 4px,#b8c4ca 4px 8px);transform:rotate(-7deg)'],
    ['', 'right:8px;bottom:14px;width:42px;height:50px;background:#fff;box-shadow:0 3px 7px rgba(60,40,20,.3);transform:rotate(8deg)'],
    ['', 'right:12px;bottom:26px;width:34px;height:30px;background:repeating-linear-gradient(45deg,#d8ccb4 0 4px,#c9bba0 4px 8px);transform:rotate(8deg)'],
    ['', 'left:26px;top:6px;width:34px;height:12px;background:rgba(240,228,200,.75);transform:rotate(-30deg)'],
    ['', 'right:20px;bottom:56px;width:34px;height:12px;background:rgba(240,228,200,.75);transform:rotate(24deg)']
  ],
  floral: [
    ['✿', 'left:8px;top:8px;font-size:15px;color:#d38fa0'],
    ['❀', 'left:24px;top:20px;font-size:10px;color:#e0b06a'],
    ['❧', 'left:10px;top:32px;font-size:11px;color:#93ad7a'],
    ['✿', 'right:10px;top:34px;font-size:11px;color:#c48fb8'],
    ['❀', 'right:8px;bottom:12px;font-size:15px;color:#d38fa0'],
    ['✿', 'right:26px;bottom:24px;font-size:10px;color:#e0b06a'],
    ['❧', 'right:12px;bottom:36px;font-size:11px;color:#93ad7a;transform:scaleX(-1)'],
    ['✿', 'left:12px;bottom:16px;font-size:11px;color:#c48fb8'],
    ['', 'inset:6px;border:1px solid rgba(180,150,110,.35);border-radius:4px']
  ],
  collage: [
    ['', 'left:12px;top:14px;width:52px;height:58px;background:#fff;box-shadow:0 4px 8px rgba(60,50,30,.28);transform:rotate(-8deg)'],
    ['', 'left:16px;top:18px;width:44px;height:40px;background:repeating-linear-gradient(45deg,#b8c4ca 0 5px,#a5b4bc 5px 10px);transform:rotate(-8deg)'],
    ['', 'right:14px;top:26px;width:48px;height:56px;background:#fff;box-shadow:0 4px 8px rgba(60,50,30,.28);transform:rotate(6deg)'],
    ['', 'right:18px;top:30px;width:40px;height:38px;background:repeating-linear-gradient(45deg,#c9bba0 0 5px,#bcae90 5px 10px);transform:rotate(6deg)'],
    ['', 'left:34px;bottom:10px;width:50px;height:56px;background:#fff;box-shadow:0 4px 8px rgba(60,50,30,.28);transform:rotate(3deg)'],
    ['', 'left:38px;bottom:24px;width:42px;height:38px;background:repeating-linear-gradient(45deg,#aabcae 0 5px,#98ac9c 5px 10px);transform:rotate(3deg)'],
    ['♡', 'right:20px;bottom:18px;font-size:13px;color:#8a8177']
  ],
  galaxy: [
    ['', 'right:16px;top:16px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#c9b9f4,#8a76c9);box-shadow:0 0 12px rgba(185,160,255,.6)'],
    ['', 'right:10px;top:26px;width:40px;height:6px;border-radius:50%;border:1px solid rgba(220,205,255,.7);transform:rotate(-18deg)'],
    ['✦', 'left:14px;top:20px;font-size:9px;color:#e8e0ff'],
    ['·', 'left:38px;top:40px;font-size:13px;color:#c9baf0'],
    ['✧', 'left:20px;top:70px;font-size:7px;color:#b9aef0'],
    ['·', 'right:30px;top:70px;font-size:12px;color:#c9baf0'],
    ['✦', 'right:18px;bottom:60px;font-size:8px;color:#e8e0ff'],
    ['', 'left:0;right:0;bottom:0;height:34px;background:linear-gradient(180deg,transparent,#131028 70%)'],
    ['', 'left:18px;bottom:8px;width:44px;height:20px;border-radius:50% 50% 0 0;background:#0d0b1e']
  ],
  boho: [
    ['', 'right:-26px;top:-20px;width:100px;height:110px;background:#d98d5f;border-radius:40% 60% 55% 45%;opacity:.5'],
    ['', 'left:-30px;bottom:-30px;width:110px;height:100px;background:#c96f3f;border-radius:55% 45% 60% 40%;opacity:.4'],
    ['', 'left:16px;top:14px;width:1px;height:26px;background:#9a6a3c'],
    ['❧', 'left:8px;top:36px;font-size:14px;color:#7a8a5a'],
    ['❧', 'left:20px;top:44px;font-size:11px;color:#93ad7a;transform:scaleX(-1)'],
    ['', 'right:22px;bottom:20px;width:30px;height:30px;border-radius:50%;border:1px solid rgba(122,74,42,.5)'],
    ['☽', 'right:31px;bottom:26px;font-size:13px;color:#7a4a2a']
  ],
  minimal: [
    ['', 'left:24px;top:26px;bottom:60px;width:1px;background:#3a3a38;transform:rotate(4deg)'],
    ['❧', 'left:14px;top:34px;font-size:12px;color:#5a5a56'],
    ['❧', 'left:28px;top:62px;font-size:10px;color:#7a7a76;transform:scaleX(-1)'],
    ['❧', 'left:16px;top:92px;font-size:11px;color:#5a5a56'],
    ['', 'right:0;top:0;bottom:0;width:10px;background:linear-gradient(90deg,transparent,rgba(0,0,0,.06))']
  ],
  kids: [
    ['☀', 'left:12px;top:10px;font-size:17px;color:#f2b13c'],
    ['', 'right:12px;top:16px;width:34px;height:17px;border-radius:34px 34px 0 0;border:3px solid #e88da0;border-bottom:none'],
    ['', 'right:17px;top:21px;width:24px;height:12px;border-radius:24px 24px 0 0;border:3px solid #8fb8d8;border-bottom:none'],
    ['♡', 'left:16px;bottom:16px;font-size:15px;color:#e88da0'],
    ['★', 'right:18px;bottom:12px;font-size:14px;color:#f2c14e'],
    ['', 'left:44px;bottom:34px;width:22px;height:12px;border-radius:12px;background:#cfe3f2'],
    ['', 'left:54px;bottom:40px;width:16px;height:10px;border-radius:10px;background:#cfe3f2']
  ]
};
