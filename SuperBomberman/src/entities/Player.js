import { BOMB, PLAYER } from "../core/constants.js";
import { Bomb } from "./bombs/Bomb.js";

export class Player extends Phaser.Physics.Arcade.Sprite {
    /**
     * @param {Phaser.Scene} _scene
     * @param {number} _speed
     * @param {number} _posX
     * @param {number} _posY
     * @param {string} _texture
     * @param {number} _lives
     * @param {number} _bombCooldown
     */

    constructor(_scene, _posX, _posY, _texture) {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);
        this.body.setCollideWorldBounds(true);

        this._lives = PLAYER.MAX_LIVES;

        this._scene.inputManager.controls.placeBomb.on("down", this.placeBomb, this);
        this._bombCooldown = 0;
    }

    preload() {

    }
    create() {

    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);

        if(this._bombCooldown > 0) this._bombCooldown -= delta;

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
        if(this._bombCooldown > 0) return;

        var bomb = this._scene.bombs.getFirst(false);
        if(!bomb) {
            bomb = new Bomb(this._scene, this.x, this.y, 'bomb');
            this._scene.bombs.add(bomb);
        } else {
            bomb.enableBody(true, this.x, this.y, true, true);
        }

        bomb.setDuration(BOMB.DURATION);

        this._bombCooldown = BOMB.COOLDOWN;
    }
}