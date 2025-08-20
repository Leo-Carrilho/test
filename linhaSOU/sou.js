const linhasOnibus = [
    { numero: "208", nome: "Jd. da Paz / Zanaga" },
    { numero: "220", nome: "Mário Covas / Praia Recanto" },
    { numero: "119", nome: "Pq. Liberdade / Praia dos Namorados" },
    { numero: "108", nome: "Bertini / Cariobinha / Terminal" },
    { numero: "105", nome: "Bertini / Jd. Alvorada" },
    { numero: "213", nome: "Jd. Balsa / Hosp. Municipal / Galpão" },
];

document.getElementById('btn-ver-opcoes').onclick = function() {
    const origem = document.getElementById('origem').value;
    const lista = document.getElementById('lista-linhas');
    
    // Clear previous results
    lista.innerHTML = '';
    
    // Check if selections are valid
    if (origem === 'Escolha a origem') {
        lista.innerHTML = '<li>Selecione origem e destino</li>';
        return;
    }
    
    // Show available bus lines
    if (origem === 'Americana, SP') {
        linhasOnibus.forEach(linha => {
            lista.innerHTML += `<li><strong>${linha.numero}</strong> - ${linha.nome}</li>`;
        });
    } else {
        lista.innerHTML = '<li>Nenhuma linha encontrada para este trajeto</li>';
    }
};