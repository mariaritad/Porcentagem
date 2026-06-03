//Action.jsx

import { useState } from "react";
import Input from "./Input";
import Lista from "./Lista";

const Action = () => {
    const [item, setItem] = useState("");
    const [lista, setLista] = useState([]);

    const adicionarItem = () => {
        const itemDuplicado = lista.some(i => i.nome.toLowerCase() === item.toLowerCase());
        if(itemDuplicado) return alert("Item já existe na lista!");
        if(item.trim() === "") return alert("Item não pode ser vazio!");
        const novoItem = {nome: item, status: "pendente"};
        setLista([...lista, novoItem]);
        setItem("");
    }

    const removerItem = (index) => {
        const novaLista = [...lista];
        novaLista.splice(index, 1);
        setLista(novaLista);
    }

    const atualizarStatus = (index, novoStatus) => {
       
        const novaLista = [...lista];
        novaLista[index].status = novoStatus;
        setLista(novaLista);
    }

    const porcentagemConcluidos = () => {
        if(lista.length === 0) return 0;
        const concluidos = lista.filter(item => item.status === "concluído").length;
        return (concluidos / lista.length) * 100;
    }


    const porcentagem = porcentagemConcluidos();

    return (
        <div>
            <h1>Action</h1>
            <Input valor={item} setValor={setItem} onEnter={adicionarItem} />
            <p>Porcentagem de itens concluídos: {porcentagem.toFixed(2)}%</p>
            <div
                style={{
                    width: "100%",
                    maxWidth: "400px",
                    height: "24px",
                    backgroundColor: "#dbeafe",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #93c5fd",
                }}
            >
                <div
                    style={{
                        width: `${porcentagem}%`,
                        height: "100%",
                        background: "linear-gradient(90deg, #3b82f6, #1d4ed8)",
                        borderRadius: "12px",
                        transition: "width 0.3s ease",
                    }}
                />
            </div>
            <Lista lista={lista} onRemover={removerItem} novoStatus={atualizarStatus} />
        </div>
    );
}
export default Action;
