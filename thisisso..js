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

const pessoaTres = {
    nome: "Fabio fiot",
    apresentar: function() {
        setTimeout (() => {
            console.log(`Olá, meu nome é ${this.nome}`);
        }, 1000);
        }
};

pessoaTres.apresentar();

const pessoaQuarto = {
    nome: "Fabio Fiotao",
    falar() {
            console.log(`Meu nome é ${this.nome}`)
    }
}

pessoaQuarto.falar(); // forma mais fácil