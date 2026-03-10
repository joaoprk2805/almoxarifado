let estoque = [];

function fazerLogin(){
 if(usuario.value=="funcionario" && senha.value=="2026"){
  location="templastes/tela2.html";
 }
}

function sair(){
 location="templates/index.html";
}

function mostrar(){
 lista.innerHTML="";
 for(let i=0;i<estoque.length;i++){
  lista.innerHTML +=
  "<tr><td>"+estoque[i].nome+"</td><td>"+estoque[i].cat+"</td><td>"+estoque[i].qtde+"</td></tr>";
 }
}

function adicionar(){
 estoque.push({
  nome:nome.value,
  cat:cat.value,
  qtde:qtde.value
 });
}

function carregarItens(){
 item_select.innerHTML="";
 for(let i=0;i<estoque.length;i++){
  item_select.innerHTML += "<option value='"+i+"'>"+estoque[i].nome+"</option>";
 }
}

function movimentar(v){
 let i=item_select.value;
 let q=quantidade.value;

 estoque[i].qtde = Number(estoque[i].qtde) + (v*q);
}

function excluir(){
 let i=item_select.value;
 estoque.splice(i,1);
}