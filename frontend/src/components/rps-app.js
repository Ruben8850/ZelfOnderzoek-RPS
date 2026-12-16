import { LitElement, html, css} from "lit";
import {GameService} from "../services/game-service.js";
import {PlayerService} from "../services/player-service.js";
import './game-results.js'
import './game-screen.js'
import "./highscore-display.js"

export class RpsApp extends LitElement{
    static properties = {
        game: { type: Object },
        player: { type: Object },
        players: { type: Array },
        loading: { type: Boolean },
        error: { type: String },
        roundResult: { type: Object }
    };


    static styles = css`
    :host {
        display: block;
        min-height: 100vh;
        background: #0f172a;
        color: #f1f5f9;
        font-family: Arial, sans-serif;
        padding: 30px 20px;
        box-sizing: border-box;
    }

    main {
        width: 100%;
        max-width: 900px;
        margin: 0 auto;
    }

    h1 {
        text-align: center;
        font-size: clamp(2rem, 5vw, 3rem);
        font-weight: 800;
        color: #60a5fa;
        margin: 15px 0 35px;
        letter-spacing: 1px;
        text-shadow: 0 0 20px rgba(59, 130, 246, 0.25);
    }

    p {
        color: #cbd5e1;
        font-size: 1.05rem;
        line-height: 1.6;
    }

    /* Welcome message */
    main > p {
        text-align: center;
        margin: 25px 0;
    }

    /* Login / player creation form */
    form {
        display: flex;
        flex-direction: column;
        gap: 12px;
        max-width: 400px;
        margin: 30px auto;
        padding: 25px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 14px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }

    label {
        color: #e2e8f0;
        font-weight: bold;
    }

    input {
        padding: 13px;
        border-radius: 8px;
        border: 1px solid #475569;
        background: #0f172a;
        color: #f1f5f9;
        font-size: 1rem;
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s;
    }

    input:focus {
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
    }

    /* General buttons */
    button {
        display: block;
        margin: 20px auto;
        padding: 14px 28px;
        border: none;
        border-radius: 10px;
        background: #2563eb;
        color: #f8fafc;
        font-size: 1rem;
        font-weight: bold;
        cursor: pointer;
        transition: background 0.2s, transform 0.2s;
    }

    button:hover {
        background: #3b82f6;
        transform: translateY(-2px);
    }

    button:active {
        transform: translateY(0);
    }

    button:focus-visible {
        outline: 3px solid #93c5fd;
        outline-offset: 3px;
    }

    /* Game information */
    main > p:has(+ game-results) {
        background: #1e293b;
        padding: 12px 18px;
        border-radius: 8px;
        border: 1px solid #334155;
    }

    /* Loading state */
    main > p:first-of-type {
        text-align: center;
    }

    /* Error messages */
    .error {
        max-width: 600px;
        margin: 20px auto;
        padding: 15px 20px;
        background: #7f1d1d;
        border: 1px solid #ef4444;
        border-radius: 10px;
        color: #fecaca;
        text-align: center;
    }

    @media (max-width: 600px) {
        :host {
            padding: 20px 12px;
        }

        h1 {
            margin-bottom: 25px;
        }

        form {
            padding: 18px;
        }
    }
`;


    constructor() {
        super();
        this.player = null;
        this.players = [];
        this.game = null;
        this.loading = false;
        this.error = "";
        this.roundResult = null;
        this.gameService = new GameService();
        this.playerService = new PlayerService();
    }

    render() {
        return html`
            <main>
                <h1>Rock Paper Skills</h1>

                ${this.renderContent()}
            </main>
        `;
    }

    renderContent(){
        if (this.loading) {
            return html`<p>Loading...</p>`;
        }

        if (this.error) {
            return html`<p class="error">${this.error}</p>`;
        }

        if (!this.player) {
            return html`
                <p>Welcome! Please create a player to start.</p>
                <form @submit=${this.handleSubmit}>
                    <label for="username">Username</label>
                    <input id="username" name="username" type="text" required />
                    <button type="submit">Continue</button>
                </form>
            `;
        }

        if (!this.game) {
            return html`
                <p>Welcome ${this.player.name}!</p>
                <highscore-display
                        .player=${this.player}
                        .players=${this.players}
                ></highscore-display>
                <button @click=${this.createGame}>
                    Start game
                </button>
            `;
        }

        return html`
            <game-results
                    .roundResult=${this.roundResult}
            ></game-results>
            
            <game-screen
                    .game=${this.game}
                    @play-option=${this.handlePlayOption}
                    @play-again=${this.createGame}
            ></game-screen>
            <highscore-display
                    .player=${this.player}
                    .players=${this.players}
            ></highscore-display>
        `;
    }

    async handleSubmit(e) {
        e.preventDefault();

        this.loading = true;
        this.error = "";

        const formData = new FormData(e.target);
        const username = formData.get("username").trim();

        try {
            this.players = await this.playerService.getAllPlayers();

            const existingPlayer = this.players.find(
                player => player.name.toLowerCase() === username.toLowerCase()
            );

            if (existingPlayer) {
                this.player = existingPlayer;
            } else {
                this.player = await this.playerService.postNewPlayer({
                    name: username
                });

                this.players = await this.playerService.getAllPlayers();
            }

        } catch (error) {
            this.error = error.message;
        } finally {
            this.loading = false;
        }
    }

    async createGame() {
        this.loading = true;
        this.error = "";
        this.roundResult = null;

        try {
            this.game = await this.gameService.postNewGame(this.player.id);
        } catch (error) {
            this.error = error.message;
        } finally {
            this.loading = false;
        }
    }

    async handlePlayOption(e) {
        this.loading = true;
        this.error = "";

        try {
            this.roundResult = await this.gameService.playRound(
                this.game.id,
                this.player.id,
                e.detail.option
            );
            this.game = this.roundResult.game;
            await this.refreshHighscores();
        } catch (error) {
            this.error = error.message;
        } finally {
            this.loading = false;
        }
    }
    async refreshHighscores() {
        try {
            this.player = await this.playerService.getPlayer(this.player.id);

            this.players = await this.playerService.getAllPlayers();

        } catch (error) {
            this.error = error.message;
        }
    }
}

customElements.define("rps-app", RpsApp)
