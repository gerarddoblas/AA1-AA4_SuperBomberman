import { LEVEL_SIZE, PLAYER } from "../core/constants.js";
import { Player } from "../entities/Player.js";
import { InputManager } from "../managers/InputManager.js";

export class TestScene extends Phaser.Scene
{
    constructor()
    {
        super({key:'Test'});
    }
    
    preload()
    {
        this.cameras.main.setBackgroundColor('#F00');
        this.load.setPath('assets/sprites/spritesheets');
        this.load.spritesheet('hero','hero.png',
            {frameWidth:32,frameHeight:32});
        }
        
    create() {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.inputManager = new InputManager(this, 0, 0);
        this.player = new Player(this, 0, 0, 'hero');
        this.createPools();
        this.setCollisions();
    }

    createPools() {
        this.bombs = this.physics.add.group();
        this.explosions = this.physics.add.group();
    }

    setCollisions() {
        this.physics.add.collider(this.player, this.bombs);
        this.physics.add.overlap(this.player, this.explosions, function(player, explosion) { player.damage(); });
    }
}