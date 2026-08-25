function copiarMensagem(mensagem) {
    navigator.clipboard.writeText(mensagem);

    alert("Mensagem copiada!");
}

function copiarPix() {
    const chavePix = "COLOQUE-A-CHAVE-AQUI";

    navigator.clipboard.writeText(chavePix);

    alert("Chave PIX copiada!");
}