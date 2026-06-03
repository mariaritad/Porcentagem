const Input = ({ valor, setValor, onEnter }) => {
    return (
        <div>
            <input 
                placeholder="Digite um item"
                type="text" 
                value={valor} 
                onChange={(e) => setValor(e.target.value)} 
                onKeyDown={(e) => e.key === "Enter" && onEnter()} 
            />
        </div>
    );
}
export default Input;
