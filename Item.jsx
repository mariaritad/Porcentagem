const Item = ({nome, status, remover, concluir}) => {
    return (
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <p>Nome: {nome} </p>
            <p>Status: {status} </p>
            <button onClick={remover}>Remover</button>
            <button onClick={concluir}>Concluir</button>
        </div>
    );
}
export default Item;
