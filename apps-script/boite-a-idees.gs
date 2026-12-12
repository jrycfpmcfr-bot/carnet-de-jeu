/**
 * Carnet de jeu : boîte à idées dans un Google Sheets (gratuit).
 *
 * Installation (une seule fois) :
 *  1. Crée un Google Sheets vide (sheets.new), nomme-le « Boîte à idées Carnet de jeu ».
 *  2. Menu Extensions › Apps Script. Efface le contenu, colle tout ce fichier, enregistre.
 *  3. Remplace l'adresse MAIL ci-dessous par la tienne (elle reste privée, dans ton compte Google).
 *  4. Bouton Déployer › Nouveau déploiement › type « Application Web » :
 *       Exécuter en tant que : Moi    ·    Qui a accès : Tout le monde
 *     Autorise l'accès quand Google le demande.
 *  5. Copie l'URL de l'application Web (elle finit par /exec) et colle-la dans
 *     const IDEES_URL='' en haut du script de index.html.
 *
 * Gestion : dans le tableau, onglet « Idees », change la colonne statut
 * (nouvelle, en-cours, faite, refusee) ou écris une reponse ; supprime une ligne pour retirer une idée.
 */
const MAIL = 'ton.adresse@gmail.com';
const IDEES = ['id', 'texte', 'par', 'le', 'statut', 'reponse'];
const VOTES = ['idee_id', 'appareil', 'vote'];

function feuille_(nom, entetes) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(nom);
  if (!sh) { sh = ss.insertSheet(nom); sh.appendRow(entetes); sh.setFrozenRows(1); }
  return sh;
}
function lignes_(sh) {
  const v = sh.getDataRange().getValues(), h = v[0];
  return v.slice(1).filter(r => r[0] !== '').map(r =>
    Object.fromEntries(h.map((k, i) => [k, r[i] instanceof Date ? r[i].toISOString() : String(r[i])])));
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
// Empêche qu'un texte commençant par = + - @ soit pris pour une formule.
function texte_(s, max) {
  s = String(s || '').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doGet() {
  return json_({ ideas: lignes_(feuille_('Idees', IDEES)), votes: lignes_(feuille_('Votes', VOTES)) });
}

function doPost(e) {
  const verrou = LockService.getScriptLock();
  verrou.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.action === 'idee') {
      const t = texte_(d.texte, 1000), par = texte_(d.par, 40);
      if (t.length < 3) return json_({ error: 'texte' });
      const idee = { id: Utilities.getUuid(), texte: t, par: par, le: new Date().toISOString(), statut: 'nouvelle', reponse: '' };
      feuille_('Idees', IDEES).appendRow(IDEES.map(k => idee[k]));
      try {
        MailApp.sendEmail(MAIL, 'Nouvelle idée pour le Carnet de jeu' + (par ? ' (' + par + ')' : ''),
          t + '\n\n' + (par ? '— ' + par + '\n' : '') + '\nTableau : ' + SpreadsheetApp.getActive().getUrl());
      } catch (err) {}
      return json_({ idee: idee });
    }
    if (d.action === 'vote') {
      const sh = feuille_('Votes', VOTES), v = sh.getDataRange().getValues();
      const id = String(d.idee_id || '').slice(0, 60), app = String(d.appareil || '').slice(0, 40);
      if (!id || app.length < 10) return json_({ error: 'vote' });
      for (let i = v.length - 1; i >= 1; i--) if (v[i][0] === id && v[i][1] === app) sh.deleteRow(i + 1);
      if (['pour', 'contre', 'neutre'].includes(d.vote)) sh.appendRow([id, app, d.vote]);
      return json_({ ok: true });
    }
    return json_({ error: 'action' });
  } finally {
    verrou.releaseLock();
  }
}
