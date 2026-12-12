import { Manager } from "./Manager.js";

export class MapManager extends Manager {

    /**
     * @param {Phaser.Scene} _scene 
     * @param {number} _x 
     * @param {number} _y 
     * @param {number} _index
     */

    constructor(_scene, _x, _y) {
        super(_scene, _x, _y);
        this._scene = _scene;
        this._index = 0;
        this._scene.registry.set('tilemap_index', this._index);
        this.tilemap = this._scene.scene.launch('tilemap');
    }

    preUpdate(time, delta) {}
}