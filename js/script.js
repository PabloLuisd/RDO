// Data atual
document.getElementById("data").valueAsDate = new Date();

const listaEquipe = document.getElementById("listaEquipe");
const btnEquipe = document.getElementById("addEquipe");

// Adiciona o primeiro membro automaticamente
adicionarMembro();

btnEquipe.addEventListener("click", adicionarMembro);

function adicionarMembro() {

    const div = document.createElement("div");
    div.className = "membro";

    div.innerHTML = `
        <h5>Membro da Equipe</h5>

        <div class="row">

            <div class="col-md-12 mb-3">
                <input type="text" class="form-control nome" placeholder="Nome">
            </div>

            <div class="col-md-3 mb-3">
                <label>Entrada Manhã</label>
                <input type="time" class="form-control em">
            </div>

            <div class="col-md-3 mb-3">
                <label>Saída Manhã</label>
                <input type="time" class="form-control sm">
            </div>

            <div class="col-md-3 mb-3">
                <label>Entrada Tarde</label>
                <input type="time" class="form-control et">
            </div>

            <div class="col-md-3 mb-3">
                <label>Saída Tarde</label>
                <input type="time" class="form-control st">
            </div>

        </div>

        <button class="btn btn-danger remover">
            Remover
        </button>
    `;

    div.querySelector(".remover").onclick = () => div.remove();

    listaEquipe.appendChild(div);

}

document.getElementById("btnEnviar").addEventListener("click", enviarWhatsapp);

function enviarWhatsapp() {

    const data = document.getElementById("data").value;
    const obra = document.getElementById("obra").value.trim();
    const lider = document.getElementById("lider").value.trim();
    const coordenador = document.getElementById("coordenador").value.trim();

    const servico = document.getElementById("servico").value.trim();
    const cliente = document.getElementById("cliente").value.trim();
    const clima = document.getElementById("clima").value.trim();
    const observacoes = document.getElementById("observacoes").value.trim();

    if (!servico || !cliente || !clima) {
        alert("Preencha todos os campos obrigatórios.");
        return;
    }

    const membros = document.querySelectorAll(".membro");

    if (membros.length === 0) {
        alert("Adicione pelo menos um membro.");
        return;
    }

    let textoEquipe = "";

    membros.forEach((membro) => {

        const nome = membro.querySelector(".nome").value;

        const em = membro.querySelector(".em").value;
        const sm = membro.querySelector(".sm").value;
        const et = membro.querySelector(".et").value;
        const st = membro.querySelector(".st").value;

        if (nome.trim() !== "") {

            textoEquipe +=
`• ${nome}
🌅 Manhã: ${em} às ${sm}
🌇 Tarde: ${et} às ${st}

`;

        }

    });

    const mensagem =
`📋 RELATÓRIO DE SERVIÇO

📅 Data: ${formatarData(data)}

🏢 Obra:
${obra}

👤 Cliente:
${cliente}

👷 Líder:
${lider}

📞 Coordenador:
${coordenador}

━━━━━━━━━━━━━━

🔹 SERVIÇO SOLICITADO

${servico}

━━━━━━━━━━━━━━

👥 EQUIPE

${textoEquipe}

━━━━━━━━━━━━━━

🌤 CONDIÇÕES CLIMÁTICAS

${clima}

━━━━━━━━━━━━━━

📝 OBSERVAÇÕES

${observacoes || "Sem observações."}
`;

    window.open(
    `https://api.whatsapp.com/send?text=${encodeURIComponent(mensagem)}`,
    "_blank"
    );

}

function formatarData(data) {

    if (!data) return "";

    const partes = data.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}