import { PLAYER } from "../core/constants.js";

export class Player extends Phaser.Physics.Arcade.Sprite {
    /**
     * @param {Phaser.Scene} _scene
     * @param {number} _speed
     * @param {number} _posX
     * @param {number} _posY
     * @param {string} _texture
     * @param {number} _lives
     */

    constructor(_scene, _posX, _posY, _texture) {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);
        this.body.setCollideWorldBounds(true);

        this._lives = PLAYER.MAX_LIVES;
        this._scene.inputManager.controls.placeBomb.on("down", this.placeBomb);
    }

    preload() {

    }
    create() {

    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);

        this.body.setVelocity(0);

        var movement = this._scene.inputManager.getMove();
        this.body.velocity.x += PLAYER.SPEED * movement.x;
        this.body.velocity.y += PLAYER.SPEED * movement.y;
    }

    isDead()
    { 
        return this._lives < 0; 
    }

    placeBomb() {
        console.log("place");
    }
}