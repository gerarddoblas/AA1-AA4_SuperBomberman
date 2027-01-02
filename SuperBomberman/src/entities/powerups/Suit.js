import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class Suit extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.SUIT);
        
        this.disableBody(true, true);
    }
}