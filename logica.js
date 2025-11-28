// function showContact
function showContact() {
  // div onde vai mostrar os contatos
  let divshowContact = document.getElementById("showContact");

  // dados do contato
  let contactData = document.createElement("div");

  if (divshowContact.innerHTML.trim() !== "") {
    divshowContact.innerHTML = "";
    return;
  }

  contactData.classList.add("text-light");
  contactData.classList.add("text-decoration");
  contactData.innerHTML = `

    <div class="row">

    <div class="col-md-6"> 

    <p> Email:Rafaela201397@gmail.com </p>



    </div>


    <div class="col-md-6"> 

    <p> Telefone:11 99765-8760 </p>



    </div>

    </div>
    
    
    `;

  // coloca dentro da div

  divshowContact.appendChild(contactData);
}

// paragrafo contact
let show = document.getElementById("contact-me");

if (show) {
  show.addEventListener("click", () => {
    showContact();
  });
}

function mostrarProjetos() {
  const projetos = [
    {
      nome: "Lista de Contatos",
      img : 'ProjetoListaDeContatos.png',
      descricao: `
        Hoje construí uma funcionalidade importante: excluir contatos da lista usando estruturas de repetição, comparação e manipulação de listas.

 Esse tipo de projeto ajuda a entender melhor como funciona o fluxo de um programa, validação de dados e lógica de busca dentro de coleções.


        `,
    },

    {
      nome: "Avaliação de Filmes",
      img:'avaliacaoDeFilmes.png',
      descricao: `

    Hoje avancei mais um passo nos estudos de programação desenvolvendo um script que calcula a média das avaliações de um filme com base na quantidade de notas informadas pelo usuário.

Esse tipo de exercício ajuda a praticar:
 - Entrada e validação de dados
 - Estruturas de repetição
 - Cálculos com variáveis
 - Formatação de saída
    

    `,
    },
  ];

   

  
  // colocar do DOM
  // criar divs onde vai armazenar os projetos

 
 let divPai = document.getElementById("header-projects")

  projetos.forEach(projeto=>{

     let divFilha = document.createElement("div")
  divFilha.className = 'item  card px-3 mt-3 projeto-item'


  // hover

  divFilha.classList.add("divFilhaHover")
  

    divFilha.innerHTML =`

    

     <img src="${projeto.img}" class="img-fluid  card-img-top" alt="projetos">
     
     <h5> ${projeto.nome} </h5>


     <p > ${projeto.descricao}</p>
     
     
     
    
    `
    // adicionar a div pai


    // funcao de click

     divFilha.addEventListener('click',() =>{

      if(projeto.nome == 'Avaliação de Filmes'){
        window.location.href = "https://www.linkedin.com/posts/rafaelasousa1_python-programaaexaeto-desenvolvimento-activity-7399606182304223232-FGxY?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFff3gYBUd81cOTeRiyJ3wzr_D9HK9tCN0w"

         
      }else if(projeto.nome == 'Lista de Contatos'){
        window.location.href= "https://www.linkedin.com/posts/rafaelasousa1_python-laejgicadeprogramaaexaeto-desenvolvimento-activity-7399607974584848384-uMb5?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFff3gYBUd81cOTeRiyJ3wzr_D9HK9tCN0w"
      }

     })

     

   

   

    divPai.appendChild(divFilha)

   
     

  })

   ajustarTamanho()



   }


   // função de ajustar tamanho


   function ajustarTamanho(){
     // ajustar tamanho da tela
   

    let itens = document.querySelectorAll('.projeto-item')

   itens.forEach(divFilha =>{

     // remove todas as larguras antes
    divFilha.classList.remove("w-100", "w-50", "w-25");

    let larguraTela = window.innerWidth

    if(larguraTela<=767){

      divFilha.classList.add('w-100');
      
    }else if(larguraTela>767 && larguraTela<=1024){
      divFilha.classList.add("w-50")
      divFilha.classList.add("ms-5")
    }else{
      divFilha.classList.add("w-25")
    }




   })

    }

   
 
   

   mostrarProjetos()


   window.addEventListener("resize", ajustarTamanho)



   






  




   





  
  



 
 

     
    
 
   

 


