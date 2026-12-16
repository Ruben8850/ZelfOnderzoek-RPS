import { LitElement, html, css } from "lit";

export class GameResults extends LitElement {
    static properties = {
        roundResult: { type: Object }
    };


    static styles = css`
    :host {
        display: block;
        width: 100%;
        max-width: 650px;
        margin: 20px auto;
        font-family: Arial, sans-serif;
        color: #f1f5f9;
    }

    section {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 14px;
        padding: 24px;
        text-align: center;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        animation: appear 0.3s ease-out;
    }

    h2 {
        margin: 0 0 20px;
        color: #93c5fd;
        font-size: 1.4rem;
    }

    p {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #273449;
        padding: 13px 16px;
        border-radius: 8px;
        margin: 8px 0;
        color: #cbd5e1;
        font-size: 1rem;
    }

    h3 {
        margin: 22px 0 0;
        padding: 15px;
        border-radius: 10px;
        font-size: 1.5rem;
        background: #334155;
        color: #e2e8f0;
    }

    h3.win {
        background: #064e3b;
        color: #6ee7b7;
        border: 1px solid #10b981;
    }

    h3.loss {
        background: #7f1d1d;
        color: #fca5a5;
        border: 1px solid #ef4444;
    }

    h3.tie {
        background: #713f12;
        color: #fde68a;
        border: 1px solid #f59e0b;
    }

    @keyframes appear {
        from {
            opacity: 0;
            transform: translateY(8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (max-width: 480px) {
        section {
            padding: 16px;
        }

        p {
            font-size: 0.9rem;
        }

        h3 {
            font-size: 1.2rem;
        }
    }
`;


    constructor() {
        super();
        this.roundResult = null;
    }

    render() {
        if (!this.roundResult) {
            return html``;
        }

        const { playerOption, computerOption, result } = this.roundResult;

        return html`
            <section>
                <h2>Round results</h2>

                <p>You chose: ${playerOption}</p>
                <p>Computer chose: ${computerOption}</p>

                <h3>${this.getResultText(result)}</h3>
            </section>
        `;
    }

    getResultText(result) {
        switch (result) {
            case "WIN":
                return "You won!";
            case "LOSS":
                return "You lost!";
            case "TIE":
                return "It's a tie!";
            default:
                return "Unknown result";
        }
    }
}

customElements.define("game-results", GameResults);