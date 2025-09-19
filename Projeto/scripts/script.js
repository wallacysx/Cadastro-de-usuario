 const butao = document.getElementById("butaoEnviar");
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        telefone = document.getElementById("telefone")
        cpf = document.getElementById("cpf")
        telefone.addEventListener('input', e => e.target.value = formatTel(e.target.value));
        cpf.addEventListener('input', e => e.target.value = formatCPF(e.target.value));

        butao.addEventListener("click", function(){
            nome = document.getElementById("nome").value
            email = document.getElementById("email").value
            senha = document.getElementById("senha").value
            endereco = document.getElementById("endereco").value
            cpf = document.getElementById("cpf")
            telefone = document.getElementById("telefone").value

            validaEmail = document.getElementById("validaEmail")
            validaNome = document.getElementById("validaNome")
            validaTelefone = document.getElementById("validaTelefone")
            validaEndereco = document.getElementById("validaEndereco")
            validaCPF = document.getElementById("validaCPF")
            validaTelefone = document.getElementById("validaTelefone")


            valoresDigitados = document.getElementById("valoresDigitados")
            confereCampos = true

            //Valida Email
            if(regexEmail.test(email)){
                validaEmail.textContent= "✅ E-mail válido!"
                validaEmail.style.color= "green"                
            }
            else{
                validaEmail.textContent= "E-mail invalido!"
                validaEmail.style.color= "red"
                validador = false
            }
            //Valida Senha
            if(senha.length > 8 && /[A-Z]/.test(senha) && /[0-9]/.test(senha)){
                validaSenha.textContent= "✅ Senha válido!"
                validaSenha.style.color= "green"
            }
            else{
                validaSenha.textContent= "Senha inválida! A senha precisa ter pelo menos uma letra maiscula, um numero e ter mais de 8 caracteres. "
                validaSenha.style.color= "red"
                confereCampos = false
            }
            //Valida Nome
            if(nome.length > 3){
                validaNome.textContent= "✅ Nome válido!"
                validaNome.style.color= "green"
            }
            else{
                validaNome.textContent= "Nome invalido! O nome tem que ter mais de 3 caracteres"
                validaNome.style.color= "red"
                confereCampos = false
            }
            //Valida Endereco
            if(endereco.length > 3){
                validaEndereco.textContent= "✅ Endereço válido!"
                validaEndereco.style.color= "green"
            }
            else{
                validaEndereco.textContent= "Endereço invalido! O Endereço tem que ter mais de 3 caracteres"
                validaEndereco.style.color= "red"
                confereCampos = false
            }
            //ValidaCPF
            if(validadorCPF(cpf.value)){
                validaCPF.textContent= "✅ CPF válido!"
                validaCPF.style.color= "green"
            }
            else{
                validaCPF.textContent= "CPF invalido! Digito validador não confere"
                validaCPF.style.color= "red"
                confereCampos = false
            }
            //ValidaTelefone
            if(telefone.length >= 15){
                validaTelefone.textContent= "✅ Telefon válido!"
                validaTelefone.style.color= "green"
            }
            else{
                validaTelefone.textContent= "Telefone invalido! Falta caracteres no Telefone"
                validaTelefone.style.color= "red"
                confereCampos = false
            }

            if(confereCampos == true){
                valoresDigitados.innerHTML = `Cadastro Efetuado com Sucesso! <br><br> Nome: ${nome} <br> Email: ${email} <br><br> A pagina será Redirecionada para o sistema!`
                setTimeout(() => {
                    window.location.replace("logado.html");
                }, 3000); // 3000 milissegundos = 3 segundos
            }

          
            

        })

        function formatTel(value) {
            value = (value || '').replace(/\D/g, '').slice(0,11);
            if (!value) return '';
            if (value.length <= 2) return value;
            if (value.length <= 6) return `(${value.slice(0,2)}) ${value.slice(2)}`;
            if (value.length <= 10) return `(${value.slice(0,2)}) ${value.slice(2,6)}-${value.slice(6)}`;
            return `(${value.slice(0,2)}) ${value.slice(2,7)}-${value.slice(7)}`;
        }
        function formatCPF(value) {
            // remove tudo que não é número
            value = (value || '').replace(/\D/g, '').slice(0, 11);

            if (value.length <= 3) return value;
            if (value.length <= 6) return `${value.slice(0,3)}.${value.slice(3)}`;
            if (value.length <= 9) return `${value.slice(0,3)}.${value.slice(3,6)}.${value.slice(6)}`;
            return `${value.slice(0,3)}.${value.slice(3,6)}.${value.slice(6,9)}-${value.slice(9)}`;
        }
        function validadorCPF(cpf) {
            cpf = cpf.replace(/\D/g, ""); // Remove tudo que não for número

            if (cpf.length !== 11) return false;
            if (/^(\d)\1+$/.test(cpf)) return false; // Verifica se é sequência repetida

            // Valida 1º dígito
            let soma = 0;
            for (let i = 0; i < 9; i++) {
                soma += parseInt(cpf.charAt(i)) * (10 - i);
            }
            let resto = (soma * 10) % 11;
            if (resto === 10 || resto === 11) resto = 0;
            if (resto !== parseInt(cpf.charAt(9))) return false;

            // Valida 2º dígito
            soma = 0;
            for (let i = 0; i < 10; i++) {
                soma += parseInt(cpf.charAt(i)) * (11 - i);
            }
            resto = (soma * 10) % 11;
            if (resto === 10 || resto === 11) resto = 0;
            if (resto !== parseInt(cpf.charAt(10))) return false;

            return true;
        }
