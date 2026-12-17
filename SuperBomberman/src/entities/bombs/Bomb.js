import { GAME_SIZE, DIRECTION, BOMB } from "../../core/constants.js";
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

        this.anims.play('bomb_boggling', true);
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

        this._scene.bombExplosion.play();

        //Center
        var explosion = this.getExplosion();
        explosion.enableBody(true, this.x, this.y, true, true);
        explosion.setType(BOMB.EXPLOSION.TYPE.CENTER).init();

        for (const [key, value] of Object.entries(DIRECTION)) {
            //Middle
            for(var i = 0; i < this._radius - 1; ++i) {
                var explosion = this.getExplosion();
                explosion.enableBody(
                    true, 
                    this.x + value.x * GAME_SIZE.TILE * (i + 1), 
                    this.y + value.y * GAME_SIZE.TILE * (i + 1), 
                    true, true
                ).angle = value.angle;
                explosion.setType(BOMB.EXPLOSION.TYPE.MIDDLE).init();
            }

            //Tip
            var explosion = this.getExplosion();
            explosion.enableBody(
                true, 
                this.x + value.x * GAME_SIZE.TILE * this._radius, 
                this.y + value.y * GAME_SIZE.TILE * this._radius, 
                true, true
            ).angle = value.angle;
            explosion.setType(BOMB.EXPLOSION.TYPE.TIP).init();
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