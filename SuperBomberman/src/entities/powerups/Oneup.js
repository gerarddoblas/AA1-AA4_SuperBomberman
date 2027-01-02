import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class Oneup extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.ONEUP);
        
        this.disableBody(true, true);
    }
}