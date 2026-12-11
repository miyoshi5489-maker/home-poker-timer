/* Home Poker Timer — 言語の切り替え（日本語 / English） */
(function(){
  var KEY='pokerBlindTimer.v1', pref='auto';
  try{var s=JSON.parse(localStorage.getItem(KEY)||'null'); if(s&&s.lang)pref=s.lang;}catch(e){}
  var sys=((navigator.languages&&navigator.languages[0])||navigator.language||'ja').toLowerCase();
  var LANG=pref==='ja'||pref==='en'?pref:(sys.indexOf('ja')===0?'ja':'en');
  window.LANG=LANG;
  window.T=function(ja,en){return LANG==='en'?en:ja;};
  document.documentElement.lang=LANG;
  if(LANG!=='en')return;
  var D={
'クリックでスタート／一時停止':'Tap to start / pause',
'クリックでストラクチャー編集':'Tap to edit the structure',
'残り −1':'Remaining −1','残り +1':'Remaining +1','エントリー −1':'Entries −1','エントリー +1':'Entries +1',
'残り ／ エントリー':'Left / Entries',
'⏱ 時間制':'⏱ Timed','🔄 周回制':'🔄 Orbits',
'前のレベル (←)':'Previous level (←)','前':'Prev',
'−1ハンド（戻す）':'−1 hand (undo)','−1ハンド':'−1 Hand',
'−1分 (↓)':'−1 min (↓)','−1分':'−1 min','−1秒（長押しで連続）':'−1 sec (hold to repeat)','−1秒':'−1 sec',
'スタート/一時停止 (Space)':'Start / pause (Space)','1ハンド終了（Enter）':'Hand finished (Enter)','＋1ハンド':'+1 Hand',
'+1分 (↑)':'+1 min (↑)','+1分':'+1 min','+1秒（長押しで連続）':'+1 sec (hold to repeat)','+1秒':'+1 sec',
'次のレベル (→)':'Next level (→)','次':'Next',
'このレベルを最初から':'Restart this level','頭から':'Restart','設定':'Settings','全画面 (F)':'Fullscreen (F)',
'📱 横向きにすると大きく表示されます':'📱 Turn your device sideways for a bigger view',
'基本':'Basics','自動作成':'Auto build','ブラインド表・時間':'Structure','チップ配分':'Chips',
'ブラインドの上がり方（モード）':'How blinds go up (mode)',
'決まった時間ごとにUP':'Up every fixed time','ボタン1周（ハンド数）ごとにUP':'Up every orbit of the button',
'⏱ 時間制の設定':'⏱ Timed settings','使用中':'In use',
'今の残り時間':'Time left now','分':'min','秒':'sec','セット':'Set',
'各レベルの時間は「ブラインド表・時間」タブで、分・秒ごとに設定できます。':'Set each level’s length (min/sec) in the “Structure” tab.',
'🔄 周回制の設定':'🔄 Orbit settings',
'1レベルのハンド数':'Hands per level','0＝自動（残り人数＝ボタン1周）':'0 = auto (players left = one orbit)',
'時間の上限':'Time limit','分で「SUDDEN DEATH」（0＝なし）':'min, then “SUDDEN DEATH” (0 = off)',
'経過時間':'Elapsed time','経過時間とハンド数を0に戻す':'Reset elapsed time and hand count',
'周回制では、ブラインド表の「分・秒」とブレイクは使いません（レベルの順番だけ使います）。':'In orbit mode only the order of levels is used; minutes and breaks are ignored.',
'👥 大会・人数（共通）':'👥 Tournament & players','大会名':'Tournament name','円の中の小さい文字':'Small text in the circle',
'開始スタック':'Starting stack','AVG STACK ＝ 開始スタック × 総エントリー ÷ 残り人数':'AVG STACK = starting stack × entries ÷ players left',
'総エントリー':'Total entries','残り人数':'Players left',
'🎨 表示・音（共通）':'🎨 Display & sound','レベルの色':'Level colors','砂時計と右側のLEVEL・BLINDSの色を揃える':'Match the hourglass and LEVEL/BLINDS colors',
'5秒前カウント':'5-second countdown','時間制：残り5秒から「ピッ・ピッ…」':'Timed mode: beep for the last 5 seconds',
'音':'Sound','レベル変更時などに鳴らす':'Play sounds on level changes, etc.',
'言語':'Language',
'大会をリセット（レベル1・人数を満員に）':'Reset tournament (level 1, all players back)',
'🔄 6人・約1時間（周回制）プリセット':'🔄 Preset: 6 players, about 1 hour (orbits)',
'開始':'Start','点（20BB）／ ボタン1周ごとにブラインドUP':'chips (20BB) / blinds up every orbit',
'（ ）はBBアンティ ／ 60分で SUDDEN DEATH 表示 ／ チップ1人分：1点×15・5点×5':'( ) = BB ante / SUDDEN DEATH at 60 min / chips per player: 1×15, 5×5',
'このプリセットで開始準備':'Set up this preset',
'★ おすすめ（人数と時間から自動）':'★ Recommended (from players and time)','参加人数':'Players','人':'players',
'終わらせたい時間':'Finish within','おすすめを反映':'Use recommendation',
'① 開始スタック':'① Starting stack','スタック（自由入力）':'Stack (custom)','② パターンを選ぶ':'② Pick a pattern','③ 細かい設定':'③ Details',
'1レベルの時間':'Level length','レベル数':'Levels','ブレイク':'Breaks','レベルごとに':'levels, then','ブレイクOFF':'Breaks off',
'アンティ':'Ante','BBアンティ':'BB ante','なし':'None','この構成で作成':'Build this structure',
'作成すると今のブラインド表は上書きされ、レベル1に戻ります（作成後も「ブラインド表・時間」で1行ずつ直せます）。':'Building replaces the current structure and returns to level 1 (you can still edit rows in “Structure”).',
'人数（エントリー）':'Players (entries)','使うチップ（持っているチップだけONに）':'Chips you have (turn on only those)','おすすめの組み合わせに戻す':'Back to recommended set',
'🔄 今は':'🔄 Now in ','周回制':'orbit mode','です。この表の「順番（SB/BB/アンティ）」だけ使い、分・秒とブレイクは使いません。':'. Only the order (SB/BB/ante) is used; minutes and breaks are ignored.',
'⏱ 今は':'⏱ Now in ','時間制':'timed mode','です。各レベルの「分・秒」の時間でブラインドが上がります。':'. Blinds go up after each level’s minutes and seconds.',
'＋ レベル追加':'+ Add level','＋ ブレイク追加':'+ Add break','全レベルの時間を一括変更':'Set all level lengths','初期構成に戻す':'Restore default',
'各行の「＋」でその下にレベルを挿入。「＋レベル追加」は最後に直前の2倍で追加。時間は分＋秒でレベルごとに設定できます。アンティ0は「—」表示。キーボード：Space＝スタート/停止、←→＝レベル移動、↑↓＝±1分、F＝全画面':'“+” on a row inserts a level below it. “+ Add level” adds one at the end, doubled. Ante 0 shows “—”. Keyboard: Space = start/stop, ←→ = level, ↑↓ = ±1 min, F = fullscreen.',
'Home Poker Timer':'Home Poker Timer'
  };
  function tr(root){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
    while(n=w.nextNode())list.push(n);
    list.forEach(function(n){var t=n.nodeValue.trim();if(t&&D[t]!=null)n.nodeValue=n.nodeValue.replace(t,D[t]);});
    root.querySelectorAll('[title]').forEach(function(e){var t=e.getAttribute('title');if(D[t]!=null)e.setAttribute('title',D[t]);});
  }
  window.I18N_APPLY=function(){tr(document.body);if(D[document.title])document.title=D[document.title];};
})();
