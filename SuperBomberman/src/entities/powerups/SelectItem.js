import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class SelectItem extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        
        
        this.disableBody(true, true);
    }
}