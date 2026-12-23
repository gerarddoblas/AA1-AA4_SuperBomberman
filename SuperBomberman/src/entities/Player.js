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
     * @param {boolean} _isInvincible
     * @param {any} _invincibilityCooldown
     * @param {number} _bombCount
     * @param {number} _bombRadius
     */

    constructor(_scene, _posX, _posY, _texture) {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);
        this.body.setCollideWorldBounds(true);

        this._lives = PLAYER.MAX_LIVES;
        this._isInvincible = false;
        this._invincibilityCooldown = this._scene.add.timeline({
            at: PLAYER.INVINCIBILITY_COOLDOWN,
            run: () => { this._isInvincible = false; }
        });

        this._scene.inputManager.controls.placeBomb.on("down", this.placeBomb, this);
        this._bombCount = 1;
        this._bombRadius = BOMB.RADIUS.DEFAULT;
    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);

        this.body.setVelocity(0);

        var movement = this._scene.inputManager.getMove();
        this.body.velocity.x += PLAYER.SPEED * movement.x;
        this.body.velocity.y += PLAYER.SPEED * movement.y;
        this.setAnimation(movement);
    }

    damage(amount = 1) {
        if(this._isInvincible) return;

        this._lives -= amount;
        console.log("ow");

        this._isInvincible = true;
        this._invincibilityCooldown.play();
    }

    isDead()
    { 
        return this._lives < 0; 
    }

    placeBomb() {
        console.log(this._bombCount);

        this._scene.bombSound.play();


        if(this._bombCount <= this._scene.bombs.countActive()) return;
        
        var bomb = this._scene.bombs.getFirst(false);
        if(!bomb) {
            bomb = new Bomb(this._scene, this.x, this.y, 'bomb');
            this._scene.bombs.add(bomb);
        } else {
            bomb.enableBody(true, this.x, this.y, true, true);
        }
        
        bomb.init(BOMB.DURATION, Math.min(this._bombRadius, BOMB.RADIUS.MAX));
    }

    setAnimation(movement) {
        
        if(movement.x != 0.0) {
            this.setFlipX(movement.x < 0);
            this.anims.play('run_hero', true);
            if (!this._scene.walkSound.isPlaying)
                this._scene.walkSound.play();
        }
        if(movement.y > 0) {
            this.anims.play('run_hero_down', true);
            if (!this._scene.walkSound.isPlaying)
                this._scene.walkSound.play();
        };
        if(movement.y < 0) {
            this.anims.play('run_hero_up', true);
            if (!this._scene.walkSound.isPlaying)
                this._scene.walkSound.play();
        };
        if(movement.x == 0 && movement.y == 0) 
            {
                this.anims.stop().setFrame(1)
                if (this._scene.walkSound.isPlaying)
                    this._scene.walkSound.stop()
            };
    }
}

//this.anims.play('cheering', true);