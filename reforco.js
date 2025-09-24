//crie um objeto biblioteca com: 
//propriedades livros (array de objetos com titulo e disponível)
// metodo emprestar (titulo) - se o livro estiver disponível muda para false e mostra o texto "livro emprestado"
// metodo devolver (titulo) - muda para true e mostra "livro devolvido".
// metodo listarDisponíveis () - mostrar todos os livros com disponível: True

let biblioteca = {
    livros: [{
        titulo: "livro1",
        disponivel: true
    },
    {
        titulo: "livro2",
        disponivel: false
    },
    {
        titulo: "livro3",
        disponivel: true
    },
    {
        titulo: "livro4",
        disponivel: false
    },
    {
        titulo: "livro5",
        disponivel: true
    }   
    ],
    emprestar: function (titulo) {
        for(livro of this.livros) {
            if (titulo === livro.titulo && livro.disponivel === true) {
                console.log("Livro emprestado")
                livro.disponivel = false
            }

        }
    },
    devolver: function (titulo) {
        for(livro of this.livros) {
            if (titulo === livro.titulo && livro.disponivel === false) {
                console.log("Livro devolvido")
                livro.disponivel = true
            }

        }
    },
    listarDisponiveis: function () {
        this.livros.forEach(livro => {
            if(livro.disponivel) {
                console.log(livro.titulo)
            }
            
        });
    }


}
biblioteca.emprestar("livro2")
biblioteca.devolver("livro2")
biblioteca.listarDisponiveis()

