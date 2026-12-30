import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class IceCream extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.ICECANDY);
        
        this.disableBody(true, true);
    }
}