export class Manager extends Phaser.GameObjects.Container {
    /**
    * @param {Phaser.Scene} _scene
    * @param {number} _posX
    * @param {number} _posY
    */

    constructor(_scene, _x, _y) {
        super(_scene);
        this._posX = _x;
        this._posY = _y;

        _scene.add.existing(this);
    }

    addedToScene() {
        super.addedToScene();
    }

    removedFromScene() {
        super.removedFromScene();
    }
}