import { EnemyAI } from "./EnemyAI.js";

const Direction = Object.freeze({
    RIGHT: 0,
    UP: 1,
    LEFT: 2,
    DOWN: 3
});

export class RandomPatrol extends EnemyAI {
    /**
     * @param {Object} _direction
     * @param {boolean} _ignoreCollisionOnce
     */

    onEnter() {
        this._direction = Direction.RIGHT;
        this._ignoreCollisionOnce = false;
    }
    onExit() {}
    onCollision() {
        if(this._ignoreCollisionOnce) { this._ignoreCollisionOnce = false; return; }

        var newDirection = this._direction
        while(newDirection == this._direction) {
            newDirection = Phaser.Math.Between(Direction.RIGHT, Direction.DOWN);
        }
        this._direction = newDirection;
        
        this._ignoreCollisionOnce = true;
    }
    behaviour() {
        switch(this._direction) {
            case Direction.RIGHT:
                this._parent.setVelocity(200, 0);
                break;
            case Direction.UP:
                this._parent.setVelocity(0, -200);
                break;
            case Direction.LEFT:
                this._parent.setVelocity(-200, 0);
                break;
            case Direction.DOWN:
                this._parent.setVelocity(0, 200);
                break;
        }
    }
}