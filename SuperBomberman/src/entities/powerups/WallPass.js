import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class WallPass extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.WALL_PASS);
        
        this.disableBody(true, true);
    }
}