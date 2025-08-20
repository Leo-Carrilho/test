const linhasOnibus = [
    { numero: "619", nome: "AMERICANA (TERMINAL RODOVIARIO FRANCISCO LUIZ BENDILATTI)/ SANTA BARBARA D OESTE (CIDADE NOVA)" },
    { numero: "620", nome: "AMERICANA (TERMINAL RODOVIARIO FRANCISCO LUIZ BENDILATTI)/ SANTA BARBARA D OESTE (JARDIM MOLLON)" },
    { numero: "621", nome: "AMERICANA (TERMINAL RODOVIARIO FRANCISCO LUIZ BENDILATTI)/ SANTA BARBARA D OESTE (CONJ. HAB. ROBERTO ROMANO)" },
    { numero: "622", nome: "AMERICANA (TERMINAL RODOVIARIO FRANCISCO LUIZ BENDILATTI)/ SANTA BARBARA D OESTE (RODOTERMINAL DE STA BARBARA D OESTE)" },
    { numero: "623", nome: "AMERICANA (TERMINAL RODOVIARIO FRANCISCO LUIZ BENDILATTI)/ SANTA BARBARA D OESTE (CIDADE NOVA)" },
    { numero: "624", nome: "AMERICANA (TERMINAL RODOVIARIO FRANCISCO LUIZ BENDILATTI)/ SANTA BARBARA D OESTE (JARDIM EUROPA)" },
];

document.getElementById('btn-ver-opcoes').onclick = function() {
    const origem = document.getElementById('origem').value;
    const destino = document.getElementById('destino').value;
    const lista = document.getElementById('lista-linhas');
    
    // Clear previous results
    lista.innerHTML = '';
    
    // Check if selections are valid
    if (origem === 'Escolha a origem' || destino === 'Escolha o destino') {
        lista.innerHTML = '<li>Selecione origem e destino</li>';
        return;
    }
    
    // Show available bus lines
    if (origem === 'Americana, SP' && destino === 'Santa Bárbara d\'Oeste, SP') {
        linhasOnibus.forEach(linha => {
            lista.innerHTML += `<li><strong>${linha.numero}</strong> - ${linha.nome}</li>`;
        });
    } else {
        lista.innerHTML = '<li>Nenhuma linha encontrada para este trajeto</li>';
    }
};