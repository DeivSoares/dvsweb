import "./style.css";
function Button() {
    return(
        <div className="btn">
            <a
                href={`https://wa.me/5522992326527?text=${encodeURIComponent("Olá! Gostaria de solicitar um orçamento para um projeto com a DvS Web.")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Solicitar um orçamento pelo WhatsApp"
            >
                Solicitar orçamento <span aria-hidden="true">↗</span>
            </a>
        </div>
    );
}

export default Button;