export class Tilemap extends Phaser.Scene
{
    constructor()
    {
        super({key:'tilemap'});
    }

    init() {
        console.log(this.registry.get('tilemap_index'));
    }

    preload() {
        //Tilesets
        this.load.setPath('assets/tiled/tilesets');
        this.load.image('SNES - Super Bomberman - Story Mode Stages - Stage 1-1','tileset_walls.png');

        //Tilemaps
        this.load.setPath('assets/tiled/maps');
        this.load.tilemapTiledJSON('test', 'test.tmj');
    }

    create() {
        this.map = this.make.tilemap({key:'test'});
        const ts_walls = this.map.addTilesetImage('SNES - Super Bomberman - Story Mode Stages - Stage 1-1');
        this.walls = this.map.createLayer('Suleo',ts_walls);
    }
}