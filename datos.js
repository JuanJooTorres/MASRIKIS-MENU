/* Conexión compartida entre el menú de clientes (index.html) y la pantalla de cocina (cocina.html).
   Mientras FIREBASE_CONFIG sea null, todo funciona en MODO PRUEBA: los pedidos solo se guardan
   en este navegador (sirve para probar con dos pestañas abiertas).
   Para que funcione de verdad entre celulares y tablet, pega aquí la configuración de Firebase. */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDvZ5tb1Xm6-qfkZ58VrdsqKj1blpnc1tw",
  authDomain: "masrikis-menu.firebaseapp.com",
  projectId: "masrikis-menu",
  storageBucket: "masrikis-menu.firebasestorage.app",
  messagingSenderId: "321448181605",
  appId: "1:321448181605:web:b5e19255e88ba9ddc42b8c"
};
/* Ejemplo de cómo se ve cuando la pegues:
const FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "...firebaseapp.com",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
*/

const Datos = (() => {
  if (!FIREBASE_CONFIG) {
    const K = "pedidos_prueba";
    const leer = () => JSON.parse(localStorage.getItem(K) || "[]");
    const poner = l => localStorage.setItem(K, JSON.stringify(l));
    return {
      modo: "prueba",
      guardar: async p => { const l = leer(); l.push({ ...p, id: "p" + Date.now(), listo: false }); poner(l); },
      escuchar: (cb) => { cb(leer(), false); addEventListener("storage", e => { if (e.key === K) cb(leer(), false); }); },
      marcar: async (id, listo) => { const l = leer(); const p = l.find(x => x.id === id); if (p) p.listo = listo; poner(l); }
    };
  }
  const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  let fs, db;
  const iniciar = async () => {
    if (db) return;
    const { initializeApp } = await import(SDK + "firebase-app.js");
    fs = await import(SDK + "firebase-firestore.js");
    db = fs.getFirestore(initializeApp(FIREBASE_CONFIG));
  };
  return {
    modo: "real",
    guardar: async p => { await iniciar(); await fs.addDoc(fs.collection(db, "pedidos"), { ...p, listo: false }); },
    escuchar: async (cb, onError) => {
      try {
        await iniciar();
        fs.onSnapshot(fs.query(fs.collection(db, "pedidos"), fs.orderBy("hora")), { includeMetadataChanges: true },
          snap => cb(snap.docs.map(x => ({ id: x.id, ...x.data() })), snap.metadata.fromCache),
          err => { if (onError) onError(err); });
      } catch (err) { if (onError) onError(err); }
    },
    marcar: async (id, listo) => { await iniciar(); await fs.updateDoc(fs.doc(db, "pedidos", id), { listo }); }
  };
})();
