// public/ficha.js

// ... (DADOS DE PRESETS CONST SR5_DATA e FUNÇÕES DE PRESET MANTIDOS IGUAIS) ...
// ... Vou manter o código anterior e apenas focar na parte que muda (DOMContentLoaded) ...

// --- DADOS DE PRESETS (ENCICLOPÉDIA) ---
const SR5_DATA = {
    ranged: {
        "--- PISTOLAS & TASERS ---": { empty: true },
        "Defiance EX Shocker (Taser)": { dano: "9S(e)", pre: "4", pa: "-5", modo: "SS", cr: "-", mun: "4(m)" },
        "Streetline Special (Holdout)": { dano: "6P", pre: "4", pa: "-", modo: "SA", cr: "-", mun: "6(c)" },
        "Ares Predator V (Pesada)": { dano: "8P", pre: "5(7)", pa: "-1", modo: "SA", cr: "-", mun: "15(c)" },
        "Savalette Guardian (Pesada)": { dano: "8P", pre: "5(7)", pa: "-1", modo: "SA/BF", cr: "1", mun: "12(c)" },
        
        "--- AUTOMÁTICAS ---": { empty: true },
        "Ingram Smartgun X (SMG)": { dano: "8P", pre: "4(6)", pa: "-", modo: "BF/FA", cr: "2", mun: "32(c)" },
        "AK-97 (Rifle Assalto)": { dano: "10P", pre: "5", pa: "-2", modo: "SA/BF/FA", cr: "-", mun: "38(c)" },
        "Ares Alpha (Rifle Assalto)": { dano: "11P", pre: "5(7)", pa: "-2", modo: "SA/BF/FA", cr: "2", mun: "42(c)" },
        "FN HAR (Rifle Assalto)": { dano: "10P", pre: "5(6)", pa: "-2", modo: "SA/BF/FA", cr: "2", mun: "35(c)" },

        "--- ESCOPETAS & SNIPERS ---": { empty: true },
        "Defiance T-250 (Escopeta)": { dano: "10P", pre: "4", pa: "-1", modo: "SS/SA", cr: "-", mun: "5(m)" },
        "Enfield AS-7 (Escopeta)": { dano: "13P", pre: "4(5)", pa: "-1", modo: "SA/BF", cr: "-", mun: "10(c)" },
        "Cavalier Arms Crockett (Sniper)": { dano: "12P", pre: "6", pa: "-3", modo: "SA/BF", cr: "-", mun: "20(c)" },
        "Ranger Arms SM-5 (Sniper)": { dano: "14P", pre: "8", pa: "-5", modo: "SA", cr: "-", mun: "15(c)" },

        "--- PESADAS & GRANADAS ---": { empty: true },
        "Ares Antioch-2 (Lança-Granadas)": { dano: "Granada", pre: "4(6)", pa: "-", modo: "SS", cr: "-", mun: "8(m)" },
        "Panther XL (Canhão Assalto)": { dano: "17P", pre: "5(7)", pa: "-6", modo: "SS", cr: "-", mun: "15(c)" },
        "Granada Frag (Arremesso)": { dano: "18P(f)", pre: "Físico", pa: "+5", modo: "-", cr: "-", mun: "1" },
        "Granada HE (Arremesso)": { dano: "16P", pre: "Físico", pa: "-2", modo: "-", cr: "-", mun: "1" },
        "Granada Flash-Bang (Arremesso)": { dano: "10S", pre: "Físico", pa: "-4", modo: "-", cr: "-", mun: "1" }
    },
    melee: {
        "--- DESARMADO & IMPACTO ---": { empty: true },
        "Desarmado (Punhos)": { alc: "-", dano: "(STR)S", pre: "Físico", pa: "-" },
        "Soco Inglês": { alc: "-", dano: "(STR+1)P", pre: "Físico", pa: "-" },
        "Bastão Retrátil": { alc: "1", dano: "(STR+2)P", pre: "5", pa: "-" },
        "Bastão de Choque": { alc: "1", dano: "9S(e)", pre: "4", pa: "-5" },
        
        "--- LÂMINAS ---": { empty: true },
        "Faca / Adaga": { alc: "-", dano: "(STR+1)P", pre: "5", pa: "-1" },
        "Faca de Sobrevivência": { alc: "-", dano: "(STR+2)P", pre: "5", pa: "-1" },
        "Espada / Katana": { alc: "1", dano: "(STR+3)P", pre: "6", pa: "-2" },
        "Machado de Combate": { alc: "2", dano: "(STR+5)P", pre: "4", pa: "-4" },
        "Monofilament Whip": { alc: "2", dano: "12P", pre: "5(7)", pa: "-8" }
    },
    armor: {
        "--- ROUPAS & COUROS ---": { empty: true },
        "Roupas Comuns": { valor: "0", bonus: "0" },
        "Roupas Blindadas": { valor: "6", bonus: "0" },
        "Colete Blindado": { valor: "9", bonus: "0" },
        "Casaco Forrado (Lined Coat)": { valor: "9", bonus: "0" },
        "Jaqueta Blindada": { valor: "12", bonus: "0" },
        
        "--- TÁTICO ---": { empty: true },
        "Chameleon Suit": { valor: "9", bonus: "2" },
        "Armadura Completa (Full Body)": { valor: "15", bonus: "0" },
        "Capacete": { valor: "+2", bonus: "0" },
        "Escudo Balístico": { valor: "+6", bonus: "0" }
    },
    vehicle: {
        "--- MOTOS ---": { empty: true },
        "Dodge Scoot (Scooter)": { manejo: "4/3", acel: "1", vel: "3", piloto: "1", corpo: "4", arm: "4", sensor: "1" },
        "Harley-Davidson Scorpion": { manejo: "4/3", acel: "2", vel: "4", piloto: "1", corpo: "8", arm: "9", sensor: "2" },
        "Suzuki Mirage (Racing)": { manejo: "5/3", acel: "3", vel: "6", piloto: "1", corpo: "5", arm: "4", sensor: "2" },
        
        "--- CARROS ---": { empty: true },
        "Ford Americar (Sedan)": { manejo: "4/4", acel: "2", vel: "3", piloto: "1", corpo: "11", arm: "6", sensor: "2" },
        "Toyota Gopher (Caminhonete)": { manejo: "5/5", acel: "2", vel: "4", piloto: "1", corpo: "14", arm: "10", sensor: "2" },
        "Eurocar Westwind (Esportivo)": { manejo: "5/3", acel: "3", vel: "6", piloto: "2", corpo: "10", arm: "8", sensor: "2" },
        
        "--- PESADOS ---": { empty: true },
        "Bulldog Step-Van": { manejo: "3/3", acel: "1", vel: "3", piloto: "1", corpo: "16", arm: "12", sensor: "2" },
        "Ares Roadmaster (Blindado)": { manejo: "3/3", acel: "1", vel: "3", piloto: "2", corpo: "18", arm: "18", sensor: "3" },
        
        "--- DRONES ---": { empty: true },
        "MCT Fly-Spy (Minidrone)": { manejo: "4", acel: "2", vel: "3", piloto: "3", corpo: "1", arm: "0", sensor: "3" },
        "Doberman (Combate)": { manejo: "5", acel: "2", vel: "3", piloto: "3", corpo: "4", arm: "4", sensor: "3" },
        "Steel Lynx (Combate Pesado)": { manejo: "5", acel: "2", vel: "4", piloto: "3", corpo: "6", arm: "12", sensor: "3" }
    }
};

function generateOptions(type) {
    let options = `<option value="">Selecione...</option>`;
    let currentGroup = null;
    const data = SR5_DATA[type];

    for (const key in data) {
        if (data[key].empty) {
            if (currentGroup) options += `</optgroup>`;
            const groupName = key.replace(/---/g, '').trim();
            currentGroup = groupName;
            options += `<optgroup label="${groupName}">`;
        } else {
            options += `<option value="${key}">${key}</option>`;
        }
    }
    if (currentGroup) options += `</optgroup>`;
    return options;
}

function applyPreset(type, prefix, value) {
    if (!value || !SR5_DATA[type][value] || SR5_DATA[type][value].empty) return;
    const stats = SR5_DATA[type][value];
    
    const nomeEl = document.getElementById(`${prefix}_nome`);
    if (nomeEl) nomeEl.value = value;

    for (const key in stats) {
        const field = document.getElementById(`${prefix}_${key}`);
        if (field) field.value = stats[key];
    }
    
    if (type === 'armor') updateCalculations();
}

function openTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');
    const btns = document.querySelectorAll('.tab-btn');
    btns.forEach(b => { if(b.getAttribute('onclick').includes(tabName)) b.classList.add('active'); });
}

function openRules(ruleId) {
    document.querySelectorAll('.rules-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(ruleId).classList.add('active');
    const btns = document.querySelectorAll('.sub-tab-btn');
    btns.forEach(b => { if(b.getAttribute('onclick').includes(ruleId)) b.classList.add('active'); });
}

function rollDice() {
    const pool = parseInt(document.getElementById('dicePool').value) || 0;
    const limit = parseInt(document.getElementById('diceLimit').value) || 0;
    const resultDisplay = document.getElementById('rollResultDisplay');
    if (pool <= 0) { resultDisplay.innerHTML = '<span style="color:red;">Erro: 0 dados</span>'; return; }

    const rolls = [];
    let hits = 0;
    let ones = 0;
    for (let i = 0; i < pool; i++) {
        const r = Math.floor(Math.random() * 6) + 1;
        rolls.push(r);
        if (r >= 5) hits++;
        if (r === 1) ones++;
    }

    let finalHits = hits;
    let limitText = "";
    if (limit > 0 && hits > limit) { finalHits = limit; limitText = ` (Lim. ${limit})`; }

    const isGlitch = ones > (pool / 2);
    const isCritGlitch = isGlitch && hits === 0;

    let html = `<div class="result-tag">Sucessos: <span class="result-hits" style="font-size:1.4em;">${finalHits}</span>${limitText}</div><div class="result-tag" style="font-size:0.8em;color:#aaa;">[ ${rolls.join(', ')} ]</div>`;
    if (isCritGlitch) html += `<div class="glitch-text">FALHA CRÍTICA!</div>`;
    else if (isGlitch) html += `<div class="glitch-text" style="color:#ffaa00;">FALHA!</div>`;
    resultDisplay.innerHTML = html;
}

const baseAttrIds = ['atr_cor_base', 'atr_agi_base', 'atr_rea_base', 'atr_for_base', 'atr_von_base', 'atr_log_base', 'atr_int_base', 'atr_car_base', 'atr_tru_base'];
const bonusAttrIds = ['atr_cor_bonus', 'atr_agi_bonus', 'atr_rea_bonus', 'atr_for_bonus', 'atr_von_bonus', 'atr_log_bonus', 'atr_int_bonus', 'atr_car_bonus', 'atr_tru_bonus'];

const numArmaDist2Rows = 5;
const armaDist2Ids = [];
for(let i=1;i<=numArmaDist2Rows;i++) armaDist2Ids.push(`arma_dist_2_${i}_nome`, `arma_dist_2_${i}_dano`, `arma_dist_2_${i}_pre`, `arma_dist_2_${i}_pa`, `arma_dist_2_${i}_modo`, `arma_dist_2_${i}_cr`, `arma_dist_2_${i}_mun`);

const numArmaCC2Rows = 5;
const armaCC2Ids = [];
for(let i=1;i<=numArmaCC2Rows;i++) armaCC2Ids.push(`arma_cc_2_${i}_nome`, `arma_cc_2_${i}_alc`, `arma_cc_2_${i}_dano`, `arma_cc_2_${i}_pre`, `arma_cc_2_${i}_pa`);

const numArmadura2Rows = 4;
const armadura2Ids = [];
for(let i=1;i<=numArmadura2Rows;i++) armadura2Ids.push(`armadura_2_${i}_nome`, `armadura_2_${i}_nivel`, `armadura_2_${i}_obs`);

const numCyberRows = 5;
const cyberIds = [];
for(let i=1;i<=numCyberRows;i++) cyberIds.push(`cyber_${i}_nome`, `cyber_${i}_custo`, `cyber_${i}_essencia`, `cyber_${i}_obs`);

const numVeiculoRows = 4;
const veiculoIds = [];
for(let i=1;i<=numVeiculoRows;i++) veiculoIds.push(`veic_${i}_nome`, `veic_${i}_manejo`, `veic_${i}_acel`, `veic_${i}_vel`, `veic_${i}_piloto`, `veic_${i}_corpo`, `veic_${i}_arm`, `veic_${i}_sensor`, `veic_${i}_obs`);

const numMagiaRows = 10;
const magiaIds = [];
for(let i=1;i<=numMagiaRows;i++) magiaIds.push(`magia_${i}_nome`, `magia_${i}_tipo`, `magia_${i}_alcance`, `magia_${i}_dur`, `magia_${i}_dreno`);

const numAdeptoRows = 10;
const adeptoIds = [];
for(let i=1;i<=numAdeptoRows;i++) adeptoIds.push(`adepto_${i}_nome`, `adepto_${i}_nivel`, `adepto_${i}_obs`);

const matrixMonitorBoxIds = [];
for(let i=1;i<=12;i++) matrixMonitorBoxIds.push(`matriz_mon_${i}`);

const otherInputIds = [
    'personagem', 'jogador', 'notas_header1', 'nome', 'metatipo', 'etnia', 'idade', 'sexo', 'altura', 'peso',
    'credito', 'notoriedade', 'consciencia', 'carma', 'carma_total', 'diversos', 
    'atr_ess', 'atr_mag',
    'armadura_nome', 'armadura_valor', 'armadura_bonus', 
    'dist_nome', 'dist_dano', 'dist_pre', 'dist_pa', 'dist_modo', 'dist_cr', 'dist_mun', 
    'cc_nome', 'cc_alc', 'cc_dano', 'cc_pre', 'cc_pa', 
    'lifestyle_primary', 'nuyen_total', 'ids_notas',
    'personagem2', 'jogador2', 'notas_header2', 'ampliacoes_texto', 
    'deck_modelo', 'deck_ataque', 'deck_corrupcao', 'deck_processamento', 'deck_firewall',
    'deck_programas', 'equipamentos_texto'
];

const monitorBoxIds = [];
for(let i=1; i<=18; i++) monitorBoxIds.push('fis'+i);
for(let i=1; i<=12; i++) monitorBoxIds.push('atu'+i);
const trunfoBoxIds = ['ptru1', 'ptru2', 'ptru3', 'ptru4', 'ptru5', 'ptru6'];

const numSkillRows = 15;
const skillRowIds = [];
for(let i=1;i<=numSkillRows;i++) skillRowIds.push(`pericia_${i}_nome`, `pericia_${i}_lvl`, `pericia_${i}_bonus`, `pericia_${i}_mestre`);

const numQualRows = 8;
const qualRowIds = [];
for(let i=1;i<=numQualRows;i++) qualRowIds.push(`qual_${i}_nome`, `qual_${i}_pontos`);

const numContatoRows = 5;
const contatoRowIds = [];
for(let i=1;i<=numContatoRows;i++) contatoRowIds.push(`contato_${i}_nome`, `contato_${i}_lealdade`, `contato_${i}_conexao`, `contato_${i}_favor`);

const loadingModal = document.getElementById('loadingModal');
const resultModal = document.getElementById('resultModal');
const resultModalTitle = document.getElementById('resultModalTitle');
const resultModalContent = document.getElementById('resultModalContent');

function showLoading() { if(loadingModal) loadingModal.style.display = 'flex'; }
function hideLoading() { if(loadingModal) loadingModal.style.display = 'none'; }
function showResult(title, text) {
    if(resultModalTitle) resultModalTitle.textContent = title;
    if(resultModalContent) resultModalContent.textContent = text;
    if(resultModal) resultModal.style.display = 'flex';
}
function hideResult() { if(resultModal) resultModal.style.display = 'none'; }

function createDynamicRows() {
    const rangedOpts = generateOptions('ranged');
    const meleeOpts = generateOptions('melee');
    const armorOpts = generateOptions('armor');
    const vehOpts = generateOptions('vehicle');

    const periciasContainer = document.getElementById('pericias-grid-container');
    if (periciasContainer) {
        let html = `<div class="grid-header">Perícia</div><div class="grid-header">NV</div><div class="grid-header">Bn</div><div class="grid-header">M</div><div class="grid-header">Tot</div>`;
        for (let i = 1; i <= numSkillRows; i++) {
            html += `
                <input type="text" id="pericia_${i}_nome">
                <input type="number" id="pericia_${i}_lvl" min="0" value="0">
                <input type="number" id="pericia_${i}_bonus" min="0" value="0">
                <input type="checkbox" id="pericia_${i}_mestre" style="justify-self:center;">
                <span id="pericia_${i}_total" class="pericia-total">0</span>
            `;
        }
        periciasContainer.innerHTML = html;
    }

    const qualContainer = document.getElementById('qualidades-grid-container');
    if(qualContainer) {
        let html = `<div class="grid-header">Qualidade</div><div class="grid-header">Pts</div>`;
        for (let i = 1; i <= numQualRows; i++) html += `<input type="text" id="qual_${i}_nome"><input type="number" id="qual_${i}_pontos" value="0">`;
        qualContainer.innerHTML = html;
    }

    const contContainer = document.getElementById('contatos-grid-container');
    if(contContainer) {
        let html = `<div class="grid-header">Nome</div><div class="grid-header">L</div><div class="grid-header">C</div><div class="grid-header">Fav</div>`;
        for(let i=1; i<=numContatoRows; i++) html += `<input type="text" id="contato_${i}_nome"><input type="number" id="contato_${i}_lealdade"><input type="number" id="contato_${i}_conexao"><input type="text" id="contato_${i}_favor">`;
        contContainer.innerHTML = html;
    }

    const p1Ranged = document.querySelector('#info-combate .combat-grid .preset-select');
    if(p1Ranged) p1Ranged.innerHTML = rangedOpts;
    
    const p1Melee = document.querySelector('#info-combate .combat-grid-melee .preset-select');
    if(p1Melee) p1Melee.innerHTML = meleeOpts;

    const p1Armor = document.querySelector('#info-combate .armor-grid .preset-select');
    if(p1Armor) p1Armor.innerHTML = armorOpts;

    const distP2 = document.getElementById('armas-dist-p2-container');
    if(distP2) {
        let html = `<label style="grid-column:1/-1;text-align:left;">Arsenal</label><div class="grid-header" style="text-align:left">Arma</div><div class="grid-header">Dano</div><div class="grid-header">Pre</div><div class="grid-header">PA</div><div class="grid-header">Modo</div><div class="grid-header">CR</div><div class="grid-header">Mun</div>`;
        for(let i=1; i<=numArmaDist2Rows; i++) {
            html += `
                <div class="input-with-select col-name">
                    <span class="preset-icon">▼</span>
                    <select class="preset-select" onchange="applyPreset('ranged', 'arma_dist_2_${i}', this.value)">${rangedOpts}</select>
                    <input type="text" id="arma_dist_2_${i}_nome">
                </div>
                <input type="text" id="arma_dist_2_${i}_dano"><input type="text" id="arma_dist_2_${i}_pre"><input type="text" id="arma_dist_2_${i}_pa"><input type="text" id="arma_dist_2_${i}_modo"><input type="text" id="arma_dist_2_${i}_cr"><input type="text" id="arma_dist_2_${i}_mun">
            `;
        }
        distP2.innerHTML = html;
    }

    const armP2 = document.getElementById('armadura-p2-container');
    if(armP2) {
        let html = `<div class="grid-header">Nome</div><div class="grid-header">Nvl</div><div class="grid-header">Obs</div>`;
        for(let i=1; i<=numArmadura2Rows; i++) html += `<input type="text" id="armadura_2_${i}_nome"><input type="number" id="armadura_2_${i}_nivel"><input type="text" id="armadura_2_${i}_obs">`;
        armP2.innerHTML = html;
    }
    
    const cyberP2 = document.getElementById('cyberware-p2-container');
    if(cyberP2) {
        let html = `<div class="grid-header">Nome</div><div class="grid-header">$$</div><div class="grid-header">Ess</div><div class="grid-header">Obs</div>`;
        for(let i=1; i<=numCyberRows; i++) html += `<input type="text" id="cyber_${i}_nome"><input type="number" id="cyber_${i}_custo"><input type="text" id="cyber_${i}_essencia"><input type="text" id="cyber_${i}_obs">`;
        cyberP2.innerHTML = html;
    }

    const meleeP2 = document.getElementById('armas-cc-p2-container');
    if(meleeP2) {
        let html = `<label style="grid-column:1/-1;text-align:left;">Arsenal Melee</label><div class="grid-header" style="text-align:left">Arma</div><div class="grid-header">Alc</div><div class="grid-header">Dano</div><div class="grid-header">Pre</div><div class="grid-header">PA</div>`;
        for(let i=1; i<=numArmaCC2Rows; i++) {
            html += `
                <div class="input-with-select col-name">
                    <span class="preset-icon">▼</span>
                    <select class="preset-select" onchange="applyPreset('melee', 'arma_cc_2_${i}', this.value)">${meleeOpts}</select>
                    <input type="text" id="arma_cc_2_${i}_nome">
                </div>
                <input type="text" id="arma_cc_2_${i}_alc"><input type="text" id="arma_cc_2_${i}_dano"><input type="text" id="arma_cc_2_${i}_pre"><input type="text" id="arma_cc_2_${i}_pa">
            `;
        }
        meleeP2.innerHTML = html;
    }
    
    const veicP2 = document.getElementById('veiculo-p2-container');
    if(veicP2) {
        let html = '';
        for(let i=1; i<=numVeiculoRows; i++) {
            html += `
                <div class="veiculo-slot">
                    <div class="field input-with-select">
                        <label>Nome</label>
                        <span class="preset-icon" style="top:35px;">▼</span>
                        <select class="preset-select" style="top:22px;" onchange="applyPreset('vehicle', 'veic_${i}', this.value)">${vehOpts}</select>
                        <input type="text" id="veic_${i}_nome">
                    </div>
                    <div class="veiculo-stats-grid"><div class="field"><label>Man</label><input type="text" id="veic_${i}_manejo"></div><div class="field"><label>Acel</label><input type="number" id="veic_${i}_acel"></div><div class="field"><label>Vel</label><input type="number" id="veic_${i}_vel"></div><div class="field"><label>Pil</label><input type="number" id="veic_${i}_piloto"></div><div class="field"><label>Cor</label><input type="number" id="veic_${i}_corpo"></div><div class="field"><label>Arm</label><input type="number" id="veic_${i}_arm"></div><div class="field"><label>Sen</label><input type="number" id="veic_${i}_sensor"></div></div><div class="field"><label>Obs</label><textarea id="veic_${i}_obs" style="height:40px"></textarea></div>
                </div>
            `;
        }
        veicP2.innerHTML = html;
    }
    
    const magP2 = document.getElementById('magia-p2-container');
    if(magP2) {
        let html = `<div class="grid-header">F/P/R</div><div class="grid-header">Tipo</div><div class="grid-header">Alc</div><div class="grid-header">Dur</div><div class="grid-header">Drn</div>`;
        for(let i=1; i<=numMagiaRows; i++) html += `<input type="text" id="magia_${i}_nome"><input type="text" id="magia_${i}_tipo"><input type="text" id="magia_${i}_alcance"><input type="text" id="magia_${i}_dur"><input type="text" id="magia_${i}_dreno">`;
        magP2.innerHTML = html;
    }
    
    const adptP2 = document.getElementById('adepto-p2-container');
    if(adptP2) {
        let html = `<div class="grid-header">Nome</div><div class="grid-header">Nvl</div><div class="grid-header">Obs</div>`;
        for(let i=1; i<=numAdeptoRows; i++) html += `<input type="text" id="adepto_${i}_nome"><input type="number" id="adepto_${i}_nivel"><input type="text" id="adepto_${i}_obs">`;
        adptP2.innerHTML = html;
    }

    addCalculationListeners();
}

function addCalculationListeners() {
    for(let i=1; i<=numSkillRows; i++) {
        ['lvl', 'bonus', 'mestre'].forEach(s => {
            const el = document.getElementById(`pericia_${i}_${s}`);
            if(el) el.addEventListener('input', updateCalculations);
        });
    }
    [...baseAttrIds, ...bonusAttrIds].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.addEventListener('input', updateCalculations);
    });
    for(let i=1; i<=numQualRows; i++) {
        const el = document.getElementById(`qual_${i}_pontos`);
        if(el) el.addEventListener('input', updateCalculations);
    }
    ['armadura_valor', 'armadura_bonus'].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.addEventListener('input', updateCalculations);
    });
}

let isViewOnlyMode = false;
let viewUsername = null;

document.addEventListener('DOMContentLoaded', () => {
    createDynamicRows();

    const urlParams = new URLSearchParams(window.location.search);
    viewUsername = urlParams.get('view_user');

    if (viewUsername) {
        isViewOnlyMode = true;
        if(document.getElementById('saveButton')) document.getElementById('saveButton').style.display = 'none';
        if(document.getElementById('clearButton')) document.getElementById('clearButton').style.display = 'none';
        if(document.getElementById('logoutButton')) document.getElementById('logoutButton').style.display = 'none';
        document.querySelectorAll('.gemini-button').forEach(btn => btn.style.display = 'none');
        loadData();
    } else {
        isViewOnlyMode = false;
        fetch('/api/user')
            .then(res => {
                if(!res.ok) window.location.href = '/';
                return res.json();
            })
            .then(data => {
                // SE O USUÁRIO FOR ADMIN, MOSTRA O BOTÃO "NARRADOR"
                if (data.isAdmin) { 
                    const nav = document.querySelector('.tabs-nav');
                    const btn = document.createElement('button');
                    btn.className = 'tab-btn';
                    btn.innerText = 'NARRADOR';
                    btn.style.color = '#E60000';
                    btn.style.borderColor = '#E60000'; 
                    btn.onclick = () => window.location.href = '/admin.html';
                    nav.appendChild(btn);
                }
            });
        loadData();
    }

    document.querySelectorAll('.monitor-box-click').forEach(box => {
        box.addEventListener('click', () => {
            if(isViewOnlyMode) return;
            let st = box.getAttribute('data-state');
            let next = st === 'off' ? 'yellow' : (st === 'yellow' ? 'red' : 'off');
            box.setAttribute('data-state', next);
            box.classList.remove('state-yellow', 'state-red');
            if(next !== 'off') box.classList.add(`state-${next}`);
        });
    });

    if(!isViewOnlyMode) {
        document.getElementById('saveButton').addEventListener('click', saveData);
        document.getElementById('clearButton').addEventListener('click', clearData);
        document.getElementById('logoutButton').addEventListener('click', () => window.location.href = '/logout');
        document.getElementById('generateAppearanceBtn').addEventListener('click', generateAppearance);
        document.getElementById('generateBackstoryBtn').addEventListener('click', generateBackstory);
        document.getElementById('generateContactBtn').addEventListener('click', generateContact);
        document.getElementById('closeResultModal').addEventListener('click', hideResult);
    }
});

function updateCalculations() {
    const getVal = (id) => { const el = document.getElementById(id); return el ? (parseInt(el.value)||0) : 0; };

    const totals = {};
    baseAttrIds.forEach((id, idx) => {
        const base = getVal(id);
        const bonus = getVal(bonusAttrIds[idx]);
        const total = base + bonus;
        const short = id.split('_')[1]; 
        totals[short] = total;
        const totalEl = document.getElementById(id.replace('_base', '_total'));
        if(totalEl) totalEl.textContent = total;
    });

    const { cor, agi, rea, for: forc, von, log, int, car } = totals; 
    
    if(document.getElementById('der_iniciativa')) document.getElementById('der_iniciativa').value = (rea + int) + " + 1d6";
    if(document.getElementById('der_ini_astral')) document.getElementById('der_ini_astral').value = (int * 2) + " + 2d6";
    if(document.getElementById('der_ini_matriz')) document.getElementById('der_ini_matriz').value = "Dados + 3d6/4d6"; 
    if(document.getElementById('der_compostura')) document.getElementById('der_compostura').value = von + car;
    if(document.getElementById('der_julgar')) document.getElementById('der_julgar').value = int + car;
    if(document.getElementById('der_memoria')) document.getElementById('der_memoria').value = log + von;
    if(document.getElementById('der_erguer')) document.getElementById('der_erguer').value = cor + forc;
    if(document.getElementById('der_movimento')) document.getElementById('der_movimento').value = `${agi * 2}m / ${agi * 4}m`;

    const ess = parseFloat(document.getElementById('atr_ess').value) || 6.0;
    if(document.getElementById('lim_fisico')) document.getElementById('lim_fisico').value = Math.ceil(((forc * 2) + cor + rea) / 3);
    if(document.getElementById('lim_mental')) document.getElementById('lim_mental').value = Math.ceil(((log * 2) + int + von) / 3);
    if(document.getElementById('lim_social')) document.getElementById('lim_social').value = Math.ceil(((car * 2) + von + Math.ceil(ess)) / 3);

    const totalFis = 8 + Math.ceil(cor / 2);
    const totalAtu = 8 + Math.ceil(von / 2);
    if(document.getElementById('total-fisico-calc')) document.getElementById('total-fisico-calc').textContent = totalFis;
    if(document.getElementById('total-atordoamento-calc')) document.getElementById('total-atordoamento-calc').textContent = totalAtu;

    for(let i=1; i<=numSkillRows; i++) {
        const lvl = getVal(`pericia_${i}_lvl`);
        const bonus = getVal(`pericia_${i}_bonus`);
        const mestre = document.getElementById(`pericia_${i}_mestre`)?.checked ? 2 : 0;
        const tEl = document.getElementById(`pericia_${i}_total`);
        if(tEl) tEl.textContent = lvl + bonus + mestre;
    }

    const armorVal = getVal('armadura_valor');
    const armorBonus = getVal('armadura_bonus');
    if(document.getElementById('armadura_corpo_display')) document.getElementById('armadura_corpo_display').textContent = cor;
    if(document.getElementById('armadura_total')) document.getElementById('armadura_total').textContent = cor + armorVal + armorBonus;

    let qTotal = 0;
    for(let i=1; i<=numQualRows; i++) qTotal += getVal(`qual_${i}_pontos`);
    if(document.getElementById('qual_total')) document.getElementById('qual_total').textContent = qTotal;
}

async function saveData() {
    if(isViewOnlyMode) return;
    const data = {};
    const allIds = [
        ...baseAttrIds, ...bonusAttrIds, ...otherInputIds, 
        ...skillRowIds, ...qualRowIds, ...contatoRowIds,
        ...armaDist2Ids, ...armaCC2Ids, ...armadura2Ids, ...cyberIds,
        ...veiculoIds, ...magiaIds, ...adeptoIds
    ];
    allIds.forEach(id => {
        const el = document.getElementById(id);
        if(el) data[id] = el.type === 'checkbox' ? el.checked : el.value;
    });
    
    [...monitorBoxIds, ...matrixMonitorBoxIds].forEach(id => {
        const el = document.getElementById(id);
        if(el) {
            if(el.classList.contains('monitor-box-click')) data[id] = el.getAttribute('data-state');
            else data[id] = el.checked; 
        }
    });
    trunfoBoxIds.forEach(id => { const el = document.getElementById(id); if(el) data[id] = el.checked; });
    
    data['personagem2'] = data['personagem'];
    data['jogador2'] = data['jogador'];

    try {
        await fetch('/api/sheet', {
            method: 'POST', 
            headers: {'Content-Type': 'application/json'}, 
            body: JSON.stringify(data)
        });
        console.log('Salvo');
    } catch(e) { console.error(e); }
}

async function loadData() {
    const url = isViewOnlyMode ? `/api/admin/sheet/${viewUsername}` : '/api/sheet';
    try {
        const res = await fetch(url);
        if(!res.ok) return;
        const data = await res.json();
        if(Object.keys(data).length === 0) return updateCalculations();

        const allIds = [
            ...baseAttrIds, ...bonusAttrIds, ...otherInputIds, 
            ...skillRowIds, ...qualRowIds, ...contatoRowIds,
            ...armaDist2Ids, ...armaCC2Ids, ...armadura2Ids, ...cyberIds,
            ...veiculoIds, ...magiaIds, ...adeptoIds
        ];
        allIds.forEach(id => {
            const el = document.getElementById(id);
            if(el && data[id] !== undefined) {
                if(el.type === 'checkbox') el.checked = data[id];
                else el.value = data[id];
            }
        });

        if(data['personagem']) document.getElementById('personagem2').value = data['personagem'];

        [...monitorBoxIds, ...matrixMonitorBoxIds].forEach(id => {
            const el = document.getElementById(id);
            if(el && data[id]) {
                el.setAttribute('data-state', data[id]);
                el.classList.remove('state-yellow', 'state-red');
                if(data[id] !== 'off') el.classList.add(`state-${data[id]}`);
            }
        });
        trunfoBoxIds.forEach(id => {
             const el = document.getElementById(id);
             if(el && data[id]) el.checked = data[id];
        });

        updateCalculations();

    } catch(e) { console.error(e); }
}

function clearData() {
    if(!confirm("Apagar tudo?")) return;
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(i => {
        if(i.type === 'checkbox') i.checked = false;
        else i.value = '';
    });
    document.querySelectorAll('.monitor-box-click').forEach(b => {
        b.setAttribute('data-state', 'off');
        b.classList.remove('state-yellow', 'state-red');
    });
    updateCalculations();
    saveData();
}

async function callGeminiAPI(p, s) { return "Funcionalidade de IA simulada."; }
async function generateAppearance() { }
async function generateBackstory() { }
async function generateContact() { }