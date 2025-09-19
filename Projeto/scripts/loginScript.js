 const butao = document.getElementById("butaoEnviar");
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        butao.addEventListener("click", function(){

            email = document.getElementById("email").value
            senha = document.getElementById("senha").value

            validaEmail = document.getElementById("validaEmail")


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
        })

    
