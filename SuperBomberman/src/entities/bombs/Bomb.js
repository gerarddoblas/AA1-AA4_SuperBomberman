import { GAME_SIZE } from "../../core/constants.js";
import { Explosion } from "./Explosion.js";


export class Bomb extends Phaser.Physics.Arcade.Sprite {
    /**
     * @param {Phaser.Scene} _scene
     * @param {number} _posX
     * @param {number} _posY
     * @param {string} _texture
     * @param {number} _duration
     * @param {number} _radius
     */

    constructor(_scene, _posX, _posY, _texture) {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);
        this.body.pushable = false;
    }

    init(_duration, _radius) {
        this.timeline = this._scene.add.timeline({
            at: _duration,
            run: () => { this.explode(); }
        });
        this.timeline.play();
        this._radius = _radius;
    }

    explode() {
        
        //Center explosion
        var explosion = this.getExplosion();
        explosion.enableBody(true, this.x, this.y, true, true);
        explosion.init();

        for(var i = 0; i < this._radius; ++i) {
            //Right
            var explosion = this.getExplosion();
            explosion.enableBody(true, this.x + GAME_SIZE.TILE * (i + 1), this.y, true, true);
            explosion.init();

            //Left
            var explosion = this.getExplosion();
            explosion.enableBody(true, this.x - GAME_SIZE.TILE * (i + 1), this.y, true, true);
            explosion.init();

            //Up
            var explosion = this.getExplosion();
            explosion.enableBody(true, this.x, this.y - GAME_SIZE.TILE * (i + 1), true, true);
            explosion.init();

            //Down
            var explosion = this.getExplosion();
            explosion.enableBody(true, this.x, this.y + GAME_SIZE.TILE * (i + 1), true, true);
            explosion.init();
        }

        this.disableBody(true, true);
    }

    getExplosion() {
        var explosion = this._scene.explosions.getFirst(false);
        if(!explosion) {
            explosion = new Explosion(this._scene, this.x, this.y);
            this._scene.explosions.add(explosion);
        }
        
        return explosion;
    }
}