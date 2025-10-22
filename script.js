document.addEventListener('DOMContentLoaded', () => {
    // Validação de formulários Bootstrap
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Funções utilitárias para localStorage
    function saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    function loadData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }

    function showAlert(message, type = 'success') {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
        alertDiv.setAttribute('role', 'alert');
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        const main = document.querySelector('main');
        main.insertBefore(alertDiv, main.firstChild);
        setTimeout(() => alertDiv.remove(), 5000);
    }

    // Lógica para cadastro-filmes.html
    if (document.getElementById('form-filme')) {
        const formFilme = document.getElementById('form-filme');
        formFilme.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!formFilme.checkValidity()) {
                return;
            }
            const filmes = loadData('filmes');
            const novoFilme = {
                id: Date.now(),
                titulo: document.getElementById('titulo').value,
                descricao: document.getElementById('descricao').value,
                genero: document.getElementById('genero').value,
                classificacao: document.getElementById('classificacao').value,
                duracao: document.getElementById('duracao').value,
                dataEstreia: document.getElementById('dataEstreia').value
            };
            filmes.push(novoFilme);
            saveData('filmes', filmes);
            showAlert('✓ Filme salvo com sucesso!', 'success');
            formFilme.reset();
            formFilme.classList.remove('was-validated');
        });
    }

    // Lógica para cadastro-salas.html
    if (document.getElementById('form-sala')) {
        const formSala = document.getElementById('form-sala');
        formSala.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!formSala.checkValidity()) {
                return;
            }
            const salas = loadData('salas');
            const novaSala = {
                id: Date.now(),
                nome: document.getElementById('nomeSala').value,
                capacidade: document.getElementById('capacidade').value,
                tipo: document.getElementById('tipoSala').value
            };
            salas.push(novaSala);
            saveData('salas', salas);
            showAlert('✓ Sala salva com sucesso!', 'success');
            formSala.reset();
            formSala.classList.remove('was-validated');
        });
    }

    // Lógica para cadastro-sessoes.html
    if (document.getElementById('form-sessao')) {
        const formSessao = document.getElementById('form-sessao');
        const selectFilme = document.getElementById('filme');
        const selectSala = document.getElementById('sala');

        function carregarFilmesESalas() {
            const filmes = loadData('filmes');
            const salas = loadData('salas');

            selectFilme.innerHTML = '<option value="">Selecione um Filme</option>';
            filmes.forEach(filme => {
                const option = document.createElement('option');
                option.value = filme.id;
                option.textContent = filme.titulo;
                selectFilme.appendChild(option);
            });

            selectSala.innerHTML = '<option value="">Selecione uma Sala</option>';
            salas.forEach(sala => {
                const option = document.createElement('option');
                option.value = sala.id;
                option.textContent = sala.nome;
                selectSala.appendChild(option);
            });
        }

        carregarFilmesESalas();

        formSessao.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!formSessao.checkValidity()) {
                return;
            }
            const sessoes = loadData('sessoes');
            const novaSessao = {
                id: Date.now(),
                filmeId: document.getElementById('filme').value,
                salaId: document.getElementById('sala').value,
                dataHora: document.getElementById('dataHora').value,
                preco: document.getElementById('preco').value,
                idioma: document.getElementById('idioma').value,
                formato: document.getElementById('formato').value
            };
            sessoes.push(novaSessao);
            saveData('sessoes', sessoes);
            showAlert('✓ Sessão salva com sucesso!', 'success');
            formSessao.reset();
            formSessao.classList.remove('was-validated');
            carregarFilmesESalas();
        });
    }

    // Lógica para venda-ingressos.html
    if (document.getElementById('form-venda-ingresso')) {
        const formVendaIngresso = document.getElementById('form-venda-ingresso');
        const selectSessao = document.getElementById('sessao');

        function carregarSessoes() {
            const sessoes = loadData('sessoes');
            const filmes = loadData('filmes');
            const salas = loadData('salas');

            selectSessao.innerHTML = '<option value="">Selecione uma Sessão</option>';
            sessoes.forEach(sessao => {
                const filme = filmes.find(f => f.id == sessao.filmeId);
                const sala = salas.find(s => s.id == sessao.salaId);
                if (filme && sala) {
                    const option = document.createElement('option');
                    option.value = sessao.id;
                    option.textContent = `${filme.titulo} - ${sala.nome} (${new Date(sessao.dataHora).toLocaleString()})`;
                    selectSessao.appendChild(option);
                }
            });

            // Pre-selecionar sessão se houver parâmetro na URL
            const urlParams = new URLSearchParams(window.location.search);
            const sessaoIdParam = urlParams.get('sessaoId');
            if (sessaoIdParam) {
                selectSessao.value = sessaoIdParam;
            }
        }

        carregarSessoes();

        formVendaIngresso.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!formVendaIngresso.checkValidity()) {
                return;
            }
            const ingressos = loadData('ingressos');
            const novoIngresso = {
                id: Date.now(),
                sessaoId: document.getElementById('sessao').value,
                nomeCliente: document.getElementById('nomeCliente').value,
                cpf: document.getElementById('cpf').value,
                assento: document.getElementById('assento').value,
                tipoPagamento: document.getElementById('tipoPagamento').value
            };
            ingressos.push(novoIngresso);
            saveData('ingressos', ingressos);
            showAlert('✓ Venda de ingresso confirmada com sucesso!', 'success');
            formVendaIngresso.reset();
            formVendaIngresso.classList.remove('was-validated');
            carregarSessoes();
        });
    }

    // Lógica para sessoes.html
    if (document.getElementById('lista-sessoes')) {
        const listaSessoesDiv = document.getElementById('lista-sessoes');

        function listarSessoesDisponiveis() {
            const sessoes = loadData('sessoes');
            const filmes = loadData('filmes');
            const salas = loadData('salas');

            listaSessoesDiv.innerHTML = '';

            if (sessoes.length === 0) {
                listaSessoesDiv.innerHTML = '<div class="col-12"><div class="alert alert-info">Nenhuma sessão disponível no momento.</div></div>';
                return;
            }

            sessoes.forEach(sessao => {
                const filme = filmes.find(f => f.id == sessao.filmeId);
                const sala = salas.find(s => s.id == sessao.salaId);

                if (filme && sala) {
                    const colDiv = document.createElement('div');
                    colDiv.className = 'col-md-6 col-lg-4';
                    colDiv.innerHTML = `
                        <div class="card">
                            <div class="card-header">
                                <h5>${filme.titulo}</h5>
                            </div>
                            <div class="card-body">
                                <p><strong>Sala:</strong> ${sala.nome} (${sala.tipo})</p>
                                <p><strong>Data e Hora:</strong> ${new Date(sessao.dataHora).toLocaleString('pt-BR')}</p>
                                <p><strong>Preço:</strong> R$ ${parseFloat(sessao.preco).toFixed(2)}</p>
                                <p><strong>Idioma:</strong> ${sessao.idioma.charAt(0).toUpperCase() + sessao.idioma.slice(1)}</p>
                                <p><strong>Formato:</strong> ${sessao.formato}</p>
                                <button class="btn btn-primary w-100" onclick="comprarIngresso(${sessao.id})">Comprar Ingresso</button>
                            </div>
                        </div>
                    `;
                    listaSessoesDiv.appendChild(colDiv);
                }
            });
        }

        window.comprarIngresso = function(sessaoId) {
            window.location.href = `venda-ingressos.html?sessaoId=${sessaoId}`;
        };

        listarSessoesDisponiveis();
    }
});

