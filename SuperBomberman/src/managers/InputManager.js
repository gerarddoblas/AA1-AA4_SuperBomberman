import { Manager } from "./Manager.js";

export const CONTROLS = {
    PLACE_BOMB: "z"
};

export class InputManager extends Manager {
    constructor(_scene, _x, _y) {
        super(_scene, _x, _y);
        this._scene = _scene;
        this.setupControls();
    }

    setupControls() {
        this.controls = {
            placeBomb: this._scene.input.keyboard.addKey(CONTROLS.PLACE_BOMB)
        };
    }

    getMove() {
        var axes = { x: 0, y: 0 };

        if(this._scene.cursors.right.isDown) axes.x += 1;
        if(this._scene.cursors.left.isDown) axes.x -= 1;
        if(this._scene.cursors.down.isDown) axes.y += 1;
        if(this._scene.cursors.up.isDown) axes.y -= 1;

        if(axes.y != 0) axes.x = 0; //Preferential treatment to vertical

        return axes;
    }
}