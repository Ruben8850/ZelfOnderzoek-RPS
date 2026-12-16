import { LitElement, html, css} from "lit";

export class GameScreen extends LitElement{
    static properties = {
        game: { type: Object },
        loading: { type: Boolean }
    };


    static styles = css`
        :host {
            display: block;
            width: 100%;
            max-width: 650px;
            margin: 30px auto;
            font-family: Arial, sans-serif;
            color: #f1f5f9;
        }

        section {
            background: #1e293b;
            border: 1px solid #334155;
            border-radius: 14px;
            padding: 28px;
            text-align: center;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }

        p {
            color: #cbd5e1;
            font-size: 1.05rem;
        }

        h3 {
            color: #e2e8f0;
            font-size: 1.5rem;
            margin: 25px 0;
        }

        /* Score display */
        section > p:first-child {
            font-size: 1.2rem;
            font-weight: bold;
            color: #93c5fd;
        }

        /* General button styling */
        button {
            border: none;
            border-radius: 10px;
            padding: 14px 24px;
            margin: 8px;
            min-width: 120px;
            font-size: 1rem;
            font-weight: bold;
            color: #f8fafc;
            background: #2563eb;
            cursor: pointer;
            transition:
                    background 0.2s,
                    transform 0.2s,
                    box-shadow 0.2s;
        }

        button:hover:not(:disabled) {
            background: #3b82f6;
            transform: translateY(-3px);
            box-shadow: 0 5px 12px rgba(59, 130, 246, 0.3);
        }

        button:active:not(:disabled) {
            transform: translateY(0);
        }

        button:focus-visible {
            outline: 3px solid #93c5fd;
            outline-offset: 3px;
        }

        button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }
        
        .rock {
            background: #b45309;
        }

        .paper {
            background: #2563eb;
        }

        .scissors {
            background: #7c3aed;
        }

        .rock:hover:not(:disabled) {
            background: #d97706;
        }

        .paper:hover:not(:disabled) {
            background: #3b82f6;
        }

        .scissors:hover:not(:disabled) {
            background: #8b5cf6;
        }

        /* Game over */
        h3:has(+ p) {
            color: #f87171;
        }

        /* Play again button */
        button:last-child {
            background: #059669;
        }

        button:last-child:hover:not(:disabled) {
            background: #10b981;
            box-shadow: 0 5px 12px rgba(16, 185, 129, 0.3);
        }
    `;


    constructor() {
        super();
        this.game = null;
        this.loading = false;
    }

    render() {
        if (!this.game) {
            return html`<p>No game loaded.</p>`;
        }

        return html`
            <section>
                <p>Your score: ${this.game.score}</p>


                ${this.game.ongoing ? html`
                    <h3>Choose your option!</h3>

                    <button class="rock"
                            ?disabled=${this.loading}
                            @click=${() => this.playOption("ROCK")}>
                        ✊ Rock
                    </button>

                    <button class="paper"
                            ?disabled=${this.loading}
                            @click=${() => this.playOption("PAPER")}>
                        ✋ Paper
                    </button>

                    <button class="scissors"
                            ?disabled=${this.loading}
                            @click=${() => this.playOption("SCISSORS")}>
                        ✌️ Scissors
                    </button>
                ` : html`
                    <h3>Game over!</h3>
                    <p>Final score: ${this.game.score}</p>
                    <button
                            ?disabled=${this.loading}
                            @click=${this.playAgain}>
                        Play again
                    </button>
                `}
            </section>
        `;
    }

    playOption(option) {
        this.dispatchEvent(new CustomEvent("play-option", {
            detail: { option },
            bubbles: true,
            composed: true
        }));
    }

    playAgain() {
        this.dispatchEvent(new CustomEvent("play-again", {
            bubbles: true,
            composed: true
        }));
    }
}

customElements.define("game-screen", GameScreen)