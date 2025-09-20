document.getElementById('dieselForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const distancia = parseFloat(document.getElementById('distancia').value);
  const consumo = parseFloat(document.getElementById('consumo').value);
  const preco = parseFloat(document.getElementById('preco').value);

  if (consumo <= 0 || preco <= 0 || distancia <= 0) {
    alert("Todos os valores devem ser maiores que zero.");
    return;
  }

  const litros = distancia / consumo;
  const custo = litros * preco;

  const resultado = document.getElementById('resultado');
  resultado.innerHTML = `
    <p>🔧 Litros necessários: <strong>${litros.toFixed(2)} L</strong></p>
    <p>💰 Custo estimado: <strong>R$ ${custo.toFixed(2)}</strong></p>
  `;
  resultado.style.display = 'block';
});
