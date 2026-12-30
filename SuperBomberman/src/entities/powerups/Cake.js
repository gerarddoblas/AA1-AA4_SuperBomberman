import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class Cake extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.CAKE);
        
        this.disableBody(true, true);
    }
}