import Item from "./Item";

const Lista = ({ lista, onRemover, novoStatus }) => {
    return (
        <div>
            <h2>Lista</h2>
            <ul>
                {lista.map((item, index) => (
                    <li key={index}>
                        <Item nome={item.nome} status={item.status} remover={() => onRemover(index)} concluir={() => novoStatus(index, "concluído")} />
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default Lista;
