class Sensor {

    constructor(nome, tipo, valor) {
        this.nome = nome;
        this.tipo = tipo;
        this.valor = Number(valor);
    }

    obterStatus() {

        if (
            this.tipo === "TEMPERATURA" &&
            this.valor > 50
        ) {
            return "CRITICO";
        }

        if (
            this.tipo === "PRESSAO" &&
            this.valor > 100
        ) {
            return "CRITICO";
        }

        if (
            this.tipo === "UMIDADE" &&
            (this.valor < 30 || this.valor > 80)
        ) {
            return "CRITICO";
        }

        return "NORMAL";
    }
}

let sensores =
JSON.parse(localStorage.getItem("sensores"))
|| [];

const ctx =
document.getElementById("grafico");

const grafico = new Chart(ctx, {
    type: "bar",
    data: {
        labels: [
            "Temperatura",
            "Pressão",
            "Umidade"
        ],
        datasets: [{
            label: "Média",
            data: [0,0,0]
        }]
    }
});

function salvarDados() {

    localStorage.setItem(
        "sensores",
        JSON.stringify(sensores)
    );
}

function adicionarSensor() {

    const nome =
    document
    .getElementById("nome")
    .value
    .trim();

    const tipo =
    document
    .getElementById("tipo")
    .value
    .toUpperCase();

    const valor =
    document
    .getElementById("valor")
    .value;

    if (
        nome === "" ||
        valor === ""
    ) {
        alert("Preencha todos os campos.");
        return;
    }

    const sensor =
    new Sensor(
        nome,
        tipo,
        valor
    );

    sensores.push(sensor);

    salvarDados();

    renderizar();

    document.getElementById("nome").value="";
    document.getElementById("valor").value="";
}

function renderizar() {

    const container =
    document.getElementById(
        "containerSensores"
    );

    container.innerHTML = "";

    sensores.forEach(sensor => {

        const status =
        sensor.obterStatus
        ? sensor.obterStatus()
        : obterStatusObjeto(sensor);

        const card =
        document.createElement("div");

        card.className =
        `card ${
            status === "CRITICO"
            ? "critico"
            : "normal"
        }`;

        card.innerHTML = `
            <h3>${sensor.nome}</h3>
            <p>Tipo: ${sensor.tipo}</p>
            <p>Valor: ${sensor.valor}</p>
            <p>Status:
            <strong>${status}</strong>
            </p>
        `;

        container.appendChild(card);

        if(status === "CRITICO"){
            alert(
                `ALERTA CRÍTICO!\n\nSensor: ${sensor.nome}\nTipo: ${sensor.tipo}\nValor: ${sensor.valor}`
            );
        }

    });

    atualizarGrafico();
}

function obterStatusObjeto(sensor){

    if(
        sensor.tipo==="TEMPERATURA" &&
        sensor.valor>50
    ){
        return "CRITICO";
    }

    if(
        sensor.tipo==="PRESSAO" &&
        sensor.valor>100
    ){
        return "CRITICO";
    }

    if(
        sensor.tipo==="UMIDADE" &&
        (
            sensor.valor<30 ||
            sensor.valor>80
        )
    ){
        return "CRITICO";
    }

    return "NORMAL";
}

function atualizarGrafico() {

    const temperatura =
    sensores.filter(
        sensor =>
        sensor.tipo === "TEMPERATURA"
    );

    const pressao =
    sensores.filter(
        sensor =>
        sensor.tipo === "PRESSAO"
    );

    const umidade =
    sensores.filter(
        sensor =>
        sensor.tipo === "UMIDADE"
    );

    const mediaTemp =
    temperatura.length
    ?
    temperatura.reduce(
        (soma,sensor)=>
        soma + Number(sensor.valor),
        0
    ) / temperatura.length
    : 0;

    const mediaPressao =
    pressao.length
    ?
    pressao.reduce(
        (soma,sensor)=>
        soma + Number(sensor.valor),
        0
    ) / pressao.length
    : 0;

    const mediaUmidade =
    umidade.length
    ?
    umidade.reduce(
        (soma,sensor)=>
        soma + Number(sensor.valor),
        0
    ) / umidade.length
    : 0;

    grafico.data.datasets[0].data = [
        mediaTemp,
        mediaPressao,
        mediaUmidade
    ];

    grafico.update();
}

document
.getElementById("darkModeBtn")
.addEventListener(
    "click",
    () => {
        document.body.classList.toggle("dark");
    }
);

renderizar();