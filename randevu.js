(function(){
  var f = document.querySelector('form[name=randevu]');
  if (!f) return;
  var cfg = {apiKey:"AIzaSyBZI1zPmO21petUvwJhf5asDmQcE0S7nyE",authDomain:"luna-pet-kuafor.firebaseapp.com",projectId:"luna-pet-kuafor",storageBucket:"luna-pet-kuafor.firebasestorage.app",messagingSenderId:"916619421345",appId:"1:916619421345:web:77f6a3829ebf80e7df32e0"};
  var busy = false;
  f.addEventListener('submit', function(e){
    if (busy) return;
    e.preventDefault(); busy = true;
    var btn = f.querySelector('button[type=submit]');
    if (btn) { btn.disabled = true; btn.textContent = 'Gönderiliyor...'; }
    var done = false;
    function go(){ if (done) return; done = true; location.href = '/tesekkurler.html'; }
    var v = function(n, max){ var x = f.elements[n]; return x ? String(x.value || '').trim().slice(0, max) : ''; };
    var hp = f.elements['web-adresi'];
    if ((hp && hp.value) || !window.firebase) { go(); return; }
    setTimeout(go, 4000);
    try {
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      firebase.firestore().collection('randevular').add({
        ad: v('ad', 100), telefon: v('telefon', 30), tur: v('tur', 20), irk: v('irk', 100),
        hizmet: v('hizmet', 60), gun: v('gun', 20), not: v('not', 1000),
        kvkk: !!(f.elements['kvkk'] && f.elements['kvkk'].checked),
        durum: 'Yeni', createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }).then(go, go);
    } catch (err) { go(); }
  });
})();
