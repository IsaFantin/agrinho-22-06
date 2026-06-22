// Função que muda o conteúdo e insere as imagens correspondentes
function mostrarInfo(tipo) {
    // Seleciona o elemento HTML onde o texto e a imagem serão exibidos
    const caixaConteudo = document.getElementById('conteudo');

    if (tipo === 'campo') {
        caixaConteudo.innerHTML = `
            <h2 style="color: #4CAF50;">O Espaço Rural (Campo)</h2>
            
            <img src="campo.webp" alt="Paisagem do Campo" style="max-width: 100%; height: auto; border-radius: 8px; margin-bottom: 15px; max-height: 300px; object-fit: cover;">
            
            <p>O campo é caracterizado por áreas verdes, menor densidade demográfica (menos pessoas por metro quadrado) e uma forte ligação com a natureza.</p>
            <ul style="text-align: left; display: inline-block;">
                <li><strong>Principais Atividades:</strong> Agricultura, pecuária e extrativismo.</li>
                <li><strong>Estilo de Vida:</strong> Geralmente mais tranquilo, com menos poluição sonora e atmosférica.</li>
                <li><strong>Desafios:</strong> Maior distância de grandes centros hospitalares e de serviços especializados.</li>
            </ul>
        `;
        caixaConteudo.style.borderColor = "#4CAF50";
    } else if (tipo === 'cidade') {
        caixaConteudo.innerHTML = `
            <h2 style="color: #2196F3;">O Espaço Urbano (Cidade)</h2>
            
            <img src="cidade.jpg" alt="Paisagem da Cidade" style="max-width: 100%; height: auto; border-radius: 8px; margin-bottom: 15px; max-height: 300px; object-fit: cover;">
            
            <p>A cidade é caracterizada por grandes construções, pavimentação, trânsito e uma alta concentração de habitantes e serviços.</p>
            <ul style="text-align: left; display: inline-block;">
                <li><strong>Principais Atividades:</strong> Comércio, indústrias, tecnologia e setor de serviços.</li>
                <li><strong>Estilo de Vida:</strong> Ritmo acelerado, com fácil acesso a lazer, cultura, hospitais e educação.</li>
                <li><strong>Desafios:</strong> Problemas com trânsito, poluição, custo de vida elevado e pressa constante.</li>
            </ul>
        `;
        caixaConteudo.style.borderColor = "#2196F3";
    }
}