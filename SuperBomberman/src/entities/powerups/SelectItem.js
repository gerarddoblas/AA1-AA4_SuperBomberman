import { PowerUp } from "./PowerUp.js";

export class SelectItem extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        
        
        this.disableBody(true, true);
    }
}