import { BOMB } from "../../core/constants.js";

export class Explosion extends Phaser.Physics.Arcade.Sprite {
    /**
    * @param {Phaser.Scene} _scene
    * @param {number} _posX
    * @param {number} _posY
    * @param {string} _texture
    * @param {number} _duration
    * @param {number} _type
    */

    constructor(_scene, _posX, _posY, _texture = 'explosion') {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);
    }

    init() {
        const timeline = this._scene.add.timeline({
            at: BOMB.EXPLOSION.LIFE,
            run: () => { this.disableBody(true, true); }
        });
        timeline.play();

        //Play correct animation
        switch(this._type) {
            case BOMB.EXPLOSION.TYPE.CENTER:
                //Center
                this.anims.play('center_fire', true);
                break;
            case BOMB.EXPLOSION.TYPE.MIDDLE:
                //Middle
                this.anims.play('middle_fire', true);
                break;
            case BOMB.EXPLOSION.TYPE.TIP:
                //Tip
                this.anims.play('tip_fire', true);
                break;
            default:
                console.log("Invalid bomb animation!");
                break;
        }
    }

    setType(_type) { 
        this._type = _type; 
        return this; 
    }
}