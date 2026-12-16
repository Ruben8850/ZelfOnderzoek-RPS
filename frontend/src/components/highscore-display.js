import { LitElement, html, css} from "lit";

export class HighscoreDisplay extends LitElement{
    static properties = {
        player: { type: Object },
        players: { type: Array }
    };

    static styles = css`
    :host {
        display: block;
        width: 100%;
        max-width: 650px;
        margin: 30px auto;
        color: #f1f5f9;
        font-family: Arial, sans-serif;
    }

    section {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 14px;
        padding: 22px;
        margin-bottom: 20px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }

    h2 {
        margin: 0 0 18px;
        font-size: 1.3rem;
        color: #e2e8f0;
    }

    /* Personal highscore */
    .personal-highscore {
        text-align: center;
        background: linear-gradient(135deg, #1e3a5f, #1e293b);
        border: 1px solid #3b82f6;
    }

    .personal-highscore h2 {
        color: #bfdbfe;
    }

    .score {
        font-size: 3rem;
        font-weight: bold;
        color: #60a5fa;
        text-shadow: 0 0 15px rgba(96, 165, 250, 0.3);
    }

    /* Leaderboard */
    .leaderboard-entry {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 13px 15px;
        margin: 6px 0;
        border-radius: 8px;
        background: #273449;
        transition: background 0.2s, transform 0.2s;
    }

    .leaderboard-entry:hover {
        background: #334155;
        transform: translateX(3px);
    }

    .leaderboard-entry span:first-child {
        font-weight: 500;
    }

    .leaderboard-entry span:last-child {
        font-weight: bold;
        color: #93c5fd;
    }

    /* Highlight the logged-in player */
    .current-player {
        background: #164e63;
        border: 1px solid #22d3ee;
    }

    .current-player span {
        color: #cffafe;
    }

    .current-player span:last-child {
        color: #67e8f9;
    }
`;

    constructor() {
        super();
    }

    render() {
        const sortedPlayers = [...(this.players ?? [])]
            .sort((a, b) => b.highScore - a.highScore)
            .slice(0, 5);

        return html`
            <section class="personal-highscore">
                <h2>Your personal highscore</h2>
                <div class="score">
                    Highest score: ${this.player?.highScore ?? 0}
                </div>
            </section>

            <section class="leaderboard">
                <h2>Leaderboard</h2>

                ${sortedPlayers.map((player, index) => html`
                    <div class="leaderboard-entry
                        ${player.id === this.player?.id ? "current-player" : ""}">
                        <span>${index + 1}. ${player.name}</span>
                        <span> Score: ${player.highScore}</span>
                    </div>
                `)}
            </section>
        `;
    }
}

customElements.define("highscore-display", HighscoreDisplay)

