import { BOMB } from "../../core/constants.js";


export class Bomb extends Phaser.Physics.Arcade.Sprite {
    /**
     * @param {Phaser.Scene} _scene
     * @param {number} _posX
     * @param {number} _posY
     * @param {string} _texture
     * @param {number} _duration
     */

    constructor(_scene, _posX, _posY, _texture) {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);
    }

    preload() {}
    create() {}

    preUpdate(time, delta) {
        super.preUpdate(time, delta);
        this._duration -= delta;
        if(this._duration <= 0) {
            //Explode
            this.disableBody(true, true);
        }
    }

    setDuration(duration) {
        this._duration = duration;
    } 
}