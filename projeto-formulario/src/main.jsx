document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);

  const data = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });

  // Logando os dados no console
  console.log(data);

  // Alerta de sucesso
  alert("Informações enviadas com sucesso!");
});
