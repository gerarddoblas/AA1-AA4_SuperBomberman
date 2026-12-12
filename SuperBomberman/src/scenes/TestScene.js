import { LEVEL_SIZE, PLAYER } from "../core/constants.js";
import { Player } from "../entities/Player.js";
import { BombUp } from "../entities/powerups/BombUp.js";
import { FireUp } from "../entities/powerups/FireUp.js";
import { InputManager } from "../managers/InputManager.js";
import { ScoreManager } from "../managers/ScoreManager.js";
import { Enemy } from "../entities/enemies/Enemy.js";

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
        this.load.spritesheet('hero','Bomberman.png',
            {frameWidth:16,frameHeight:26});
        }
        
    create() {

        this.loadAnimations();

        this.cursors = this.input.keyboard.createCursorKeys();
        this.inputManager = new InputManager(this, 0, 0);
        this.scoreManager = new ScoreManager(this, 0, 0);
        this.player = new Player(this, 0, 0, 'hero');
        this.createPools();
        this.setCollisions();

        this.powerUps.add(new BombUp(this, 200, 200, 'bombup'));
        this.enemies.add(new Enemy(this, 300, 300, 'hero'));
    }

    createPools() {
        this.bombs = this.physics.add.group();
        this.explosions = this.physics.add.group();
        this.powerUps = this.physics.add.group();
        this.enemies = this.physics.add.group({ collideWorldBounds: true });
    }

    setCollisions() {
        this.physics.add.collider(this.player, this.bombs);
        this.physics.add.overlap(this.player, this.explosions, function(player, explosion) { player.damage(); });
        this.physics.add.overlap(this.player, this.powerUps, function(player, powerUp) { powerUp.onPickUp(); });
        this.physics.add.collider(this.player, this.enemies, function(player, enemy) { enemy.onCollision(); });
    }

    loadAnimations(){
        this.anims.create(
            {
                key: 'run_hero',
                frames:this.anims.generateFrameNumbers('hero', 
                {start:0, end: 2}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'run_hero_down',
                frames:this.anims.generateFrameNumbers('hero', 
                {start:3, end: 5}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'run_hero_up',
                frames:this.anims.generateFrameNumbers('hero', 
                {start:6, end: 8}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });
    }
}