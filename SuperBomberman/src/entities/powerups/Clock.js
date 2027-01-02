import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class Clock extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.CLOCK);
        
        this.disableBody(true, true);
    }
}