export class PowerUp extends Phaser.Physics.Arcade.Sprite {
    /**
    * @param {Phaser.Scene} _scene
    */

    constructor(_scene, _posX, _posY, _texture, _animationName) {
        super(_scene, _posX, _posY, _texture);
        this._scene = _scene;
        _scene.add.existing(this);
        _scene.physics.add.existing(this);

        this.anims.play(_animationName, true);
    }

    onPickUp() {}
}