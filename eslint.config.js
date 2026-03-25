import "./Opcao.css";

export default function Opcao({texto,onVotar}){

    return(
        <button className="opcao-btn" onClick={onVotar}>
            {texto}
        </button>
    )
}
