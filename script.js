// Seleciona os elementos do HTML que vamos manipular
const monthDays = document.querySelector(".days");
const monthHeader = document.querySelector(".date h1");
const yearHeader = document.querySelector(".date p");
const prevButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");

// Começamos com a data atual
let date = new Date();

// Nomes dos meses para exibição
const months = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

// A FUNÇÃO PRINCIPAL QUE DESENHA O CALENDÁRIO 
const renderCalendar = () => {
    // Garante que a 'date' esteja sempre no dia 1 para evitar bugs de cálculo
    date.setDate(1);

    // Cálculos essenciais para os dias do calendário
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const prevLastDay = new Date(date.getFullYear(), date.getMonth(), 0).getDate();
    const firstDayIndex = date.getDay(); // Dia da semana do dia 1 (0=Dom, 1=Seg...)
    const lastDayIndex = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDay();
    const nextDays = 7 - lastDayIndex - 1;

    // Atualiza o cabeçalho com o mês e ano corretos
    monthHeader.innerHTML = months[date.getMonth()];
    yearHeader.innerHTML = date.getFullYear();

    // Variável para construir o HTML dos dias
    let days = "";

    // Laço para gerar os últimos dias do mês anterior
    for (let x = firstDayIndex; x > 0; x--) {
        days += `<div class="prev-date">${prevLastDay - x + 1}</div>`;
    }

    // Laço para gerar os dias do mês atual
    for (let i = 1; i <= lastDay; i++) {
        // Verifica se este é o dia de hoje
        if (i === new Date().getDate() && date.getMonth() === new Date().getMonth() && date.getFullYear() === new Date().getFullYear()) {
            days += `<div class="today">${i}</div>`;
        } else {
            days += `<div>${i}</div>`;
        }
    }

    // Laço para gerar os primeiros dias do próximo mês
    for (let j = 1; j <= nextDays; j++) {
        days += `<div class="next-date">${j}</div>`;
    }

    // Insere todo o HTML gerado na div ".days"
    monthDays.innerHTML = days;
};

// EVENTOS DE CLICK NAS SETAS

// Botão "Anterior"
prevButton.addEventListener("click", () => {
    date.setMonth(date.getMonth() - 1); // Volta um mês
    renderCalendar(); // Redesenha o calendário
});

// Botão "Próximo"
nextButton.addEventListener("click", () => {
    date.setMonth(date.getMonth() + 1); // Avança um mês
    renderCalendar(); // Redesenha o calendário
});

// EXECUÇÃO INICIAL
// Chama a função pela primeira vez para desenhar o calendário quando a página carrega
renderCalendar();