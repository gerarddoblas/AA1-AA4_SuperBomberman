import { BOMB } from "../../core/constants.js";

export class Explosion extends Phaser.Physics.Arcade.Sprite {
    /**
    * @param {Phaser.Scene} _scene
    * @param {number} _posX
    * @param {number} _posY
    * @param {string} _texture
    * @param {number} _duration
    */

    constructor(_scene, _posX, _posY, _texture = 'explosion') {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);
    }

    init() {
        const timeline = this._scene.add.timeline({
            at: BOMB.EXPLOSION_LIFE,
            run: () => { this.disableBody(true, true); }
        });
        timeline.play();
    }
}