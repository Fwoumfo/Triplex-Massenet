import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Home, DollarSign, TrendingUp, TrendingDown, Users, Plus, Trash2, Download, Edit3, Check, X } from 'lucide-react';

export default function App() {
  const [locataires, setLocataires] = useState(() => {
    const saved = localStorage.getItem('triplex_locataires');
    return saved ? JSON.parse(saved) : [
      { id: 1, nom: "Mbaye, Massina, Chérif", logement: "6119", type: "5½", loyer: 1909, telephone: "(438) 336-4725", courriel: "mbayebabacar10000@gmail.com" },
      { id: 2, nom: "Serge Pellerin", logement: "6117", type: "Chambre", loyer: 790, telephone: "(514) 466-8523", courriel: "sepellerin@videotron.ca" },
      { id: 3, nom: "Nolan Michinot", logement: "6117", type: "Chambre", loyer: 790, telephone: "+33 6 14 01 60 52", courriel: "nolan.michinot@gmail.com" },
      { id: 4, nom: "Emma Brault", logement: "6117", type: "Chambre", loyer: 790, telephone: "+33 6 63 55 73 13", courriel: "emma.braultnehlig@gmail.com" },
      { id: 5, nom: "Romane Ponthier", logement: "6117", type: "Chambre", loyer: 890, telephone: "+33 6 01 05 37 68", courriel: "romane.ponthier@orange.fr" },
      { id: 6, nom: "Marcial & Chanceline", logement: "6115", type: "4½", loyer: 1290, telephone: "(581) 349-5673", courriel: "marcialnguimo@gmail.com" },
    ];
  });

  const [depensesFixes, setDepensesFixes] = useState(() => {
    const saved = localStorage.getItem('triplex_depenses');
    return saved ? JSON.parse(saved) : [
      { id: 1, nom: "Hypothèque (avec assurance prêt)", categorie: "Hypothèque", montant: 4549.71 },
      { id: 2, nom: "Assurance habitation Desjardins", categorie: "Assurance", montant: 342.00 },
      { id: 3, nom: "Taxes municipales", categorie: "Taxes", montant: 604.20 },
      { id: 4, nom: "Taxes scolaires", categorie: "Taxes", montant: 44.41 },
      { id: 5, nom: "Internet Virgin Plus (6117)", categorie: "Services", montant: 61.00 },
      { id: 6, nom: "Hydro-Québec (6117)", categorie: "Services", montant: 150.00 },
    ];
  });

  const [moisSelectionne, setMoisSelectionne] = useState("2026-07");
  
  const [paiements, setPaiements] = useState(() => {
    const saved = localStorage.getItem('triplex_paiements');
    return saved ? JSON.parse(saved) : { "2026-07": { 1: 1909, 2: 0, 3: 790, 4: 0, 5: 0, 6: 1290 } };
  });
  
  const [depensesVariables, setDepensesVariables] = useState(() => {
    const saved = localStorage.getItem('triplex_depvar');
    return saved ? JSON.parse(saved) : {};
  });

  const [editingLoyer, setEditingLoyer] = useState(null);
  const [editingDepense, setEditingDepense] = useState(null);
  const [tempValue, setTempValue] = useState("");
  const [nouvelleDepense, setNouvelleDepense] = useState({ nom: "", montant: "", categorie: "Réparation" });
  const [ongletActif, setOngletActif] = useState("tableau-de-bord");

  // Sauvegarder dans localStorage
  useEffect(() => { localStorage.setItem('triplex_locataires', JSON.stringify(locataires)); }, [locataires]);
  useEffect(() => { localStorage.setItem('triplex_depenses', JSON.stringify(depensesFixes)); }, [depensesFixes]);
  useEffect(() => { localStorage.setItem('triplex_paiements', JSON.stringify(paiements)); }, [paiements]);
  useEffect(() => { localStorage.setItem('triplex_depvar', JSON.stringify(depensesVariables)); }, [depensesVariables]);

  const totalLoyersAttendus = locataires.reduce((sum, l) => sum + l.loyer, 0);
  const totalDepensesFixesCalc = depensesFixes.reduce((sum, d) => sum + d.montant, 0);
  const paiementsMois = paiements[moisSelectionne] || {};
  const totalLoyersRecus = Object.values(paiementsMois).reduce((sum, val) => sum + (val || 0), 0);
  const depensesVarMois = depensesVariables[moisSelectionne] || [];
  const totalDepensesVariables = depensesVarMois.reduce((sum, d) => sum + d.montant, 0);
  const totalDepenses = totalDepensesFixesCalc + totalDepensesVariables;
  const cashFlowAttendu = totalLoyersAttendus - totalDepensesFixesCalc;

  const updateLoyer = (id, newLoyer) => {
    setLocataires(prev => prev.map(l => l.id === id ? { ...l, loyer: parseFloat(newLoyer) || 0 } : l));
    setEditingLoyer(null);
  };

  const updateDepenseFix = (id, newMontant) => {
    setDepensesFixes(prev => prev.map(d => d.id === id ? { ...d, montant: parseFloat(newMontant) || 0 } : d));
    setEditingDepense(null);
  };

  const togglePaiement = (locataireId, montant) => {
    setPaiements(prev => ({
      ...prev,
      [moisSelectionne]: { ...prev[moisSelectionne], [locataireId]: prev[moisSelectionne]?.[locataireId] ? 0 : montant }
    }));
  };

  const updatePaiement = (locataireId, montant) => {
    setPaiements(prev => ({
      ...prev,
      [moisSelectionne]: { ...prev[moisSelectionne], [locataireId]: parseFloat(montant) || 0 }
    }));
  };

  const ajouterDepenseVariable = () => {
    if (nouvelleDepense.nom && nouvelleDepense.montant) {
      setDepensesVariables(prev => ({
        ...prev,
        [moisSelectionne]: [...(prev[moisSelectionne] || []), { id: Date.now(), nom: nouvelleDepense.nom, montant: parseFloat(nouvelleDepense.montant), categorie: nouvelleDepense.categorie }]
      }));
      setNouvelleDepense({ nom: "", montant: "", categorie: "Réparation" });
    }
  };

  const supprimerDepenseVariable = (id) => {
    setDepensesVariables(prev => ({ ...prev, [moisSelectionne]: prev[moisSelectionne].filter(d => d.id !== id) }));
  };

  const genererDonneesMensuelles = () => {
    const mois = [];
    for (let i = 0; i < 6; i++) {
      const date = new Date(2026, 6 + i, 1);
      const moisKey = date.toISOString().slice(0, 7);
      const nomMois = date.toLocaleDateString('fr-CA', { month: 'short' });
      const pData = paiements[moisKey] || {};
      const revenus = Object.values(pData).reduce((sum, val) => sum + (val || 0), 0) || totalLoyersAttendus;
      mois.push({ mois: nomMois, revenus, depenses: totalDepensesFixesCalc, cashFlow: revenus - totalDepensesFixesCalc });
    }
    return mois;
  };

  const donneesRevenus = [
    { name: "6119", value: locataires.filter(l => l.logement === "6119").reduce((s, l) => s + l.loyer, 0), color: "#1E3A5F" },
    { name: "6117", value: locataires.filter(l => l.logement === "6117").reduce((s, l) => s + l.loyer, 0), color: "#3B82F6" },
    { name: "6115", value: locataires.filter(l => l.logement === "6115").reduce((s, l) => s + l.loyer, 0), color: "#10B981" },
  ];

  const exporterCSV = () => {
    let csv = "Type,Description,Montant\nREVENUS,,\n";
    locataires.forEach(l => { csv += `Loyer,${l.nom} (${l.logement}),${l.loyer}\n`; });
    csv += `TOTAL REVENUS,,${totalLoyersAttendus}\n\nDEPENSES FIXES,,\n`;
    depensesFixes.forEach(d => { csv += `${d.categorie},${d.nom},${d.montant}\n`; });
    csv += `TOTAL DEPENSES,,${totalDepensesFixesCalc}\n\nCASH-FLOW MENSUEL,,${cashFlowAttendu}\nCASH-FLOW ANNUEL,,${cashFlowAttendu * 12}\n`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `triplex_massenet_${moisSelectionne}.csv`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl p-6 mb-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Home className="w-10 h-10" />
            <div>
              <h1 className="text-2xl font-bold">Triplex Massenet</h1>
              <p className="text-blue-200">6115-6117-6119 Rue Massenet, Lévis</p>
            </div>
          </div>
          <input type="month" value={moisSelectionne} onChange={(e) => setMoisSelectionne(e.target.value)} className="bg-white/20 border border-white/30 rounded-lg px-4 py-2 text-white" />
        </div>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[{ id: "tableau-de-bord", label: "📊 Bord" }, { id: "revenus", label: "💰 Revenus" }, { id: "depenses", label: "💸 Dépenses" }, { id: "graphiques", label: "📈 Graphiques" }].map(tab => (
          <button key={tab.id} onClick={() => setOngletActif(tab.id)} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap ${ongletActif === tab.id ? "bg-blue-900 text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`}>{tab.label}</button>
        ))}
        <button onClick={exporterCSV} className="ml-auto px-3 py-2 rounded-lg font-medium bg-green-600 text-white flex items-center gap-1 hover:bg-green-700"><Download className="w-4 h-4" /></button>
      </div>

      {ongletActif === "tableau-de-bord" && (
        <div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-green-500">
              <p className="text-gray-500 text-xs">Revenus</p>
              <p className="text-xl font-bold">{totalLoyersAttendus.toLocaleString('fr-CA')} $</p>
              <p className="text-xs text-green-600">Reçu: {totalLoyersRecus.toLocaleString('fr-CA')} $</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-red-500">
              <p className="text-gray-500 text-xs">Dépenses</p>
              <p className="text-xl font-bold">{totalDepenses.toLocaleString('fr-CA', { minimumFractionDigits: 0 })} $</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-blue-500">
              <p className="text-gray-500 text-xs">Cash-Flow</p>
              <p className="text-xl font-bold text-blue-600">+{cashFlowAttendu.toLocaleString('fr-CA', { minimumFractionDigits: 0 })} $</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-purple-500">
              <p className="text-gray-500 text-xs">Annuel</p>
              <p className="text-xl font-bold">{(cashFlowAttendu * 12).toLocaleString('fr-CA')} $</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
            <h3 className="font-semibold mb-3">📈 Projection</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={genererDonneesMensuelles()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mois" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 10}} />
                <Tooltip formatter={(v) => `${v.toLocaleString('fr-CA')} $`} />
                <Bar dataKey="revenus" name="Revenus" fill="#10B981" />
                <Bar dataKey="depenses" name="Dépenses" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">📋 Paiements</h3>
            <div className="space-y-2">
              {locataires.map(loc => {
                const paye = paiementsMois[loc.id] > 0;
                return (
                  <div key={loc.id} onClick={() => togglePaiement(loc.id, loc.loyer)} className={`flex items-center justify-between p-3 rounded-lg cursor-pointer ${paye ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${paye ? 'bg-green-500' : 'bg-red-500'}`} />
                      <div><p className="font-medium text-sm">{loc.nom}</p><p className="text-xs text-gray-500">{loc.logement}</p></div>
                    </div>
                    <div className="text-right"><p className="font-bold text-sm">{loc.loyer} $</p><p className={`text-xs ${paye ? 'text-green-600' : 'text-red-600'}`}>{paye ? '✅' : '⏳'}</p></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {ongletActif === "revenus" && (
        <div className="space-y-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3"><p className="text-yellow-800 text-sm">💡 Cliquez sur un loyer pour le modifier</p></div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">💰 Revenus</h3>
            <div className="space-y-2">
              {locataires.map(loc => {
                const paye = (paiementsMois[loc.id] || 0) >= loc.loyer;
                return (
                  <div key={loc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{loc.nom}</p>
                      <p className="text-xs text-gray-500">{loc.logement} • {loc.type}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {editingLoyer === loc.id ? (
                        <div className="flex items-center gap-1">
                          <input type="number" value={tempValue} onChange={(e) => setTempValue(e.target.value)} className="w-20 px-2 py-1 border rounded text-right text-sm" autoFocus />
                          <button onClick={() => updateLoyer(loc.id, tempValue)} className="text-green-600"><Check className="w-4 h-4" /></button>
                          <button onClick={() => setEditingLoyer(null)} className="text-red-600"><X className="w-4 h-4" /></button>
                        </div>
                      ) : (
                        <button onClick={() => { setEditingLoyer(loc.id); setTempValue(loc.loyer.toString()); }} className="font-bold text-blue-600 bg-yellow-100 px-2 py-1 rounded text-sm">{loc.loyer} $</button>
                      )}
                      <input type="number" value={paiementsMois[loc.id] || 0} onChange={(e) => updatePaiement(loc.id, e.target.value)} className="w-20 px-2 py-1 border rounded text-right bg-yellow-50 text-sm" />
                      <span className={`text-xs ${paye ? 'text-green-600' : 'text-red-600'}`}>{paye ? '✅' : '❌'}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg flex justify-between font-bold">
              <span>TOTAL</span>
              <span>{totalLoyersAttendus.toLocaleString('fr-CA')} $ | Reçu: {totalLoyersRecus.toLocaleString('fr-CA')} $</span>
            </div>
          </div>
        </div>
      )}

      {ongletActif === "depenses" && (
        <div className="space-y-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3"><p className="text-yellow-800 text-sm">💡 Cliquez sur un montant pour le modifier</p></div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">📌 Dépenses fixes</h3>
            <div className="space-y-2">
              {depensesFixes.map(dep => (
                <div key={dep.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div><p className="font-medium text-sm">{dep.nom}</p><p className="text-xs text-gray-500">{dep.categorie}</p></div>
                  {editingDepense === dep.id ? (
                    <div className="flex items-center gap-1">
                      <input type="number" value={tempValue} onChange={(e) => setTempValue(e.target.value)} className="w-24 px-2 py-1 border rounded text-right text-sm" autoFocus />
                      <button onClick={() => updateDepenseFix(dep.id, tempValue)} className="text-green-600"><Check className="w-4 h-4" /></button>
                      <button onClick={() => setEditingDepense(null)} className="text-red-600"><X className="w-4 h-4" /></button>
                    </div>
                  ) : (
                    <button onClick={() => { setEditingDepense(dep.id); setTempValue(dep.montant.toString()); }} className="font-bold text-blue-600 bg-yellow-100 px-2 py-1 rounded text-sm">{dep.montant.toLocaleString('fr-CA', { minimumFractionDigits: 2 })} $</button>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 p-3 bg-red-50 rounded-lg flex justify-between font-bold text-red-700">
              <span>TOTAL FIXES</span>
              <span>{totalDepensesFixesCalc.toLocaleString('fr-CA', { minimumFractionDigits: 2 })} $</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">📝 Dépenses variables</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              <input type="text" placeholder="Description" value={nouvelleDepense.nom} onChange={(e) => setNouvelleDepense({ ...nouvelleDepense, nom: e.target.value })} className="flex-1 min-w-[150px] px-3 py-2 border rounded-lg text-sm" />
              <input type="number" placeholder="$" value={nouvelleDepense.montant} onChange={(e) => setNouvelleDepense({ ...nouvelleDepense, montant: e.target.value })} className="w-20 px-3 py-2 border rounded-lg text-sm" />
              <button onClick={ajouterDepenseVariable} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"><Plus className="w-4 h-4" /></button>
            </div>
            {depensesVarMois.length > 0 ? (
              <div className="space-y-2">
                {depensesVarMois.map(dep => (
                  <div key={dep.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <span className="text-sm">{dep.nom}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{dep.montant} $</span>
                      <button onClick={() => supprimerDepenseVariable(dep.id)} className="text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
                <div className="p-3 bg-orange-100 rounded-lg flex justify-between font-bold text-orange-700">
                  <span>TOTAL VARIABLES</span>
                  <span>{totalDepensesVariables} $</span>
                </div>
              </div>
            ) : (<p className="text-gray-400 text-center py-4 text-sm">Aucune dépense variable</p>)}
          </div>
        </div>
      )}

      {ongletActif === "graphiques" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">📈 Évolution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={genererDonneesMensuelles()}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="mois" /><YAxis /><Tooltip formatter={(v) => `${v.toLocaleString('fr-CA')} $`} /><Legend /><Line type="monotone" dataKey="revenus" name="Revenus" stroke="#10B981" strokeWidth={2} /><Line type="monotone" dataKey="depenses" name="Dépenses" stroke="#EF4444" strokeWidth={2} /><Line type="monotone" dataKey="cashFlow" name="Cash-Flow" stroke="#3B82F6" strokeWidth={2} /></LineChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl p-4 text-white">
            <h3 className="font-semibold mb-3">🎯 Annuel</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/10 rounded-lg p-3"><p className="text-blue-200 text-xs">Revenus</p><p className="text-lg font-bold">{(totalLoyersAttendus * 12).toLocaleString('fr-CA')} $</p></div>
              <div className="bg-white/10 rounded-lg p-3"><p className="text-blue-200 text-xs">Dépenses</p><p className="text-lg font-bold">{(totalDepensesFixesCalc * 12).toLocaleString('fr-CA')} $</p></div>
              <div className="bg-white/10 rounded-lg p-3"><p className="text-blue-200 text-xs">Cash-Flow</p><p className="text-lg font-bold">{(cashFlowAttendu * 12).toLocaleString('fr-CA')} $</p></div>
              <div className="bg-white/10 rounded-lg p-3"><p className="text-blue-200 text-xs">Équité</p><p className="text-lg font-bold">~38 000 $</p></div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 text-center text-gray-400 text-xs"><p>Triplex Massenet — Francis & Isabelle</p></div>
    </div>
  );
}
