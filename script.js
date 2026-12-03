function validarTelefone(valor) {
  if (valor.trim() === "") {
    return "Informe seu telefone";
  }
  if (/[a-zA-ZÀ-ú]/.test(valor)) {
    return "O telefone não pode ter letras";
  }
  const numeros = valor.replace(/[\s()\-]/g, "");
  if (!/^\d+$/.test(numeros)) {
    return "Use apenas números, parênteses e traço";
  }
  if (numeros.length !== 10 && numeros.length !== 11) {
    return "Insira um número de telefone válido, com DDD (10 ou 11 números)";
  }
  return "";
}

function validarEmail(valor) {
  if (valor.trim() === "") {
    return "Informe seu e-mail";
  }
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formatoEmail.test(valor.trim())) {
    return "Insira um e-mail válido. Exemplo: nome@email.com";
  }
  return "";
}

function validarCPF(valor) {
  if (valor.trim() === "") {
    return "Informe seu CPF";
  }
  if (!/^[\d.\-\s]+$/.test(valor)) {
    return "O CPF deve ter apenas números";
  }
  const cpf = valor.replace(/\D/g, "");
  if (cpf.length !== 11) {
    return "O CPF precisa ter 11 números";
  }
  if (/^(\d)\1{10}$/.test(cpf)) {
    return "Insira um CPF válido";
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }
  let digito1 = (soma * 10) % 11;
  if (digito1 === 10) digito1 = 0;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }
  let digito2 = (soma * 10) % 11;
  if (digito2 === 10) digito2 = 0;

  if (digito1 !== Number(cpf[9]) || digito2 !== Number(cpf[10])) {
    return "Insira um CPF válido";
  }
  return "";
}

function validarNascimento(valor) {
  if (valor.trim() === "") {
    return "Informe sua data de nascimento";
  }
  const partes = valor.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!partes) {
    return "Use o formato dd/mm/aaaa";
  }
  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);

  const data = new Date(ano, mes - 1, dia);
  const dataExiste =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;

  if (!dataExiste) {
    return "Essa data não existe";
  }
  if (data > new Date()) {
    return "A data de nascimento não pode estar no futuro";
  }
  if (ano < 1900) {
    return "Insira um ano válido";
  }
  return "";
}

const formulario = document.getElementById("formulario");

const campos = [
  { id: "nascimento", validar: validarNascimento },
  { id: "cpf", validar: validarCPF },
  { id: "email", validar: validarEmail },
  { id: "telefone", validar: validarTelefone },
];

function conferirCampo(campo) {
  const input = document.getElementById(campo.id);
  const spanErro = document.getElementById("erro-" + campo.id);
  const mensagem = campo.validar(input.value);

  spanErro.textContent = mensagem;
  input.parentElement.classList.toggle("invalido", mensagem !== "");
  return mensagem === "";
}

campos.forEach(function (campo) {
  const input = document.getElementById(campo.id);

  input.addEventListener("blur", function () {
    conferirCampo(campo);
  });

  input.addEventListener("input", function () {
    if (input.parentElement.classList.contains("invalido")) {
      conferirCampo(campo);
    }
  });
});

document.getElementById("nascimento").addEventListener("input", function (evento) {
  let numeros = evento.target.value.replace(/\D/g, "").slice(0, 8);
  if (numeros.length > 4) {
    numeros = numeros.slice(0, 2) + "/" + numeros.slice(2, 4) + "/" + numeros.slice(4);
  } else if (numeros.length > 2) {
    numeros = numeros.slice(0, 2) + "/" + numeros.slice(2);
  }
  evento.target.value = numeros;
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let tudoCerto = true;
  campos.forEach(function (campo) {
    if (!conferirCampo(campo)) {
      tudoCerto = false;
    }
  });

  if (tudoCerto) {
    alert("Inscrição enviada com sucesso!");
    formulario.reset();
  } else {
    document.querySelector(".campo.invalido input").focus();
  }
});
