import { EnemyAI } from "./ai/EnemyAI.js";
import { RandomPatrol } from "./ai/RandomPatrol.js";

export class Enemy extends Phaser.Physics.Arcade.Sprite {
    /**
    * @param {Phaser.Scene} _scene
    * @param {number} _hp
    * @param {EnemyAI} _ai
    * @param {Object} _aiMap
    */

    constructor(_scene, _posX, _posY, _texture) {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);
        this._aiMap = {
            default: new RandomPatrol(this._scene, this),
        };
        this._ai = this._aiMap["default"];
        this._ai.onEnter();
    }

    preUpdate(time, delta) {
        this._ai.behaviour();
    }

    onCollision() {
        this._ai.onCollision();
        
        switch(this._direction) {
            case Direction.RIGHT:
                this.anims.play(_texture + '_right', true);
                break;
            case Direction.UP:
                this.anims.play(_texture + '_up', true);
                break;
            case Direction.LEFT:
                this.anims.play(_texture + '_left', true);
                break;
            case Direction.DOWN:
                this.anims.play(_texture + '_down', true);
                break;
        }
    }
}