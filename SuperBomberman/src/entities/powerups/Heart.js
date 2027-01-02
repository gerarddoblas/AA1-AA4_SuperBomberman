import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class Heart extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.HEART);
        
        this.disableBody(true, true);
    }
}