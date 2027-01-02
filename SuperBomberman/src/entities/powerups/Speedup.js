import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class Speedup extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.SPEED_UP);
        
        this.disableBody(true, true);
    }
}