import express from "express";
import fs from "fs";
import cors from "cors";


const PORT = 3000;

const app = express();
app.use(cors());
app.use(express.json());


function lerVotos(){
    return JSON.parse(fs.readFileSync("./votos.json", "utf-8"));
}

//1 ROTA SALVAR VOTO  (POST)
app.post('/votos', (req, res)=>{

    const votos = lerVotos();

    votos.push({

        opcao: req.body.opcao,
        timestamp: new Date().toISOString(),
    });

    fs.writeFileSync("./votos.json", JSON.stringify(votos, null, 2));

    res.json({ mensagem: "Voto salvo com sucesso!"});
});


// 2 ROTA LISTAR TODOS OS VOTOS (GET)
app.get('/votos', (req, res)=>{

    const votos = lerVotos();
    res.json(votos);
})


//3 ROTA ULTIMO VOTO FEITO (GET)
app.get('/votos/ultimo', (req, res)=>{

    const votos = lerVotos();

    if(votos.length === 0){
        return res.json({ mensagem: "Nenhum voto registrado ainda."});
    }

    res.json(votos[votos.length -1]);
});

// 4 ROTA VOTOS POR OPCAO (STRING)
app.get('/votos/opcao/:id',(req, res)=>{

    const id = req.params.id; // pegar a string da URL
    const votos = lerVotos();

    //FILTAR ITENS ONDE A OPCO FOR EXATAMENTE IGUAL A STRING
    const filtrados = votos.filter( ( item )=> item.opcao === id);

    res.json({
        opcao:id,
        total: filtrados.length,
        votos: filtrados
    });
});


//5 ROTA CONTAGEM TOTAL DE VOTOS
app.get('/votos/contagem', (req, res)=>{

    const votos = lerVotos();

    const contagem = {};

    votos.forEach( (v)=>{
        contagem[v.opcao] = (contagem[v.opcao] || 0) + 1
    })

    res.json(contagem);
})


// 6 ROTA ESTATISTICAS GERAIS
app.get('/votos/estatisticas', (req, res)=>{

    const votos = lerVotos();

    const contagem = {};

    votos.forEach( (v)=>{
        contagem[v.opcao] = (contagem[v.opcao] || 0) + 1
    })

    const total = votos.length;

    const porcentagens = {}

    for(const opcao in contagem){
        porcentagens[opcao] = ( (contagem[opcao] / total ) * 100).toFixed(2) + "%";
    }

    res.json({
        totalVotos: total,
        votosPorOpcao: contagem,
        porcentagem: porcentagens
    });
});



app.listen(PORT, ()=>{

    console.log(`Servidor rodando http://localhost:${PORT}`)
})


