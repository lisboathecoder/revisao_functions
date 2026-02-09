const pessoa = {
    nome: "Gustavo",
    falar:  function() {
        console.log(`Meu nome é ${this.nome}`)
    } 
}

pessoa.falar();

const pessoaDois = {
    nome: "João",
    apresentar: function(){
        setTimeout(function() {
            console.log(`Olá, meu nome é ${this.nome}`)
        }, 1000);
    }
}

pessoaDois.apresentar(); // Undefined

