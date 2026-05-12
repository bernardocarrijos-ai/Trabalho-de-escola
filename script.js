  // LOGIN

    const entrar = document.getElementById("entrar");

    const login = document.getElementById("login");

    const site = document.getElementById("site");

    entrar.addEventListener("click", () => {

      login.style.display = "none";

      site.style.display = "block";

    });

    // PREÇOS

    const botoes = document.querySelectorAll(".card button");

    botoes.forEach((botao) => {

      botao.addEventListener("click", () => {

        const card = botao.closest(".card");

        const preco = card.querySelector(".price");

        if(preco.classList.contains("ativo")){

          preco.classList.remove("ativo");
          preco.classList.remove("animar");

        }else{

          preco.classList.add("ativo");

          preco.classList.remove("animar");

          void preco.offsetWidth;

          preco.classList.add("animar");

        }

      });

    });