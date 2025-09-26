
import style from "./style.module.css";

interface ModalProps {
    onConfirm: () => void;
    onCancel: () => void;
}

export default function Modal({ onConfirm, onCancel }: ModalProps) {
    return (
        <div
        className={style.modalTotal}
        onClick={(e) => {
            if (e.target === e.currentTarget) {
            onCancel();
            }
        }}
        >
        <div className={style.modal}>
            <div className={style.texto}>
                <h2>Atenção!</h2>
                <p>
                    Você precisa estar logado para adicionar ao carrinho.
                    <br />
                    Deseja fazer login?
                </p>
            </div>
            <div className={style.botao}>
                <button className={style.fechar} onClick={onCancel}>
                x
                </button>
            </div>
            <div className={style.modalButtons}>
                <button onClick={onConfirm}>Sim</button>
                <button onClick={onCancel}>Não</button>
            </div>
        </div>
        </div>
    );
}
