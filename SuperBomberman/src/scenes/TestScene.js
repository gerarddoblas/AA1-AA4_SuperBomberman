import { LEVEL_SIZE, PLAYER } from "../core/constants.js";
import { Bomb } from "../entities/bombs/Bomb.js";
import { Player } from "../entities/Player.js";
import { BombUp } from "../entities/powerups/BombUp.js";
import { FireUp } from "../entities/powerups/FireUp.js";
import { IceCream } from "../entities/powerups/IceCream.js";
import { IceCandy } from "../entities/powerups/IceCandy.js";
import { Heart } from "../entities/powerups/Heart.js";
import { Cake } from "../entities/powerups/Cake.js";
import { Suit } from "../entities/powerups/Suit.js";
import { Oneup } from "../entities/powerups/Oneup.js";
import { Speedup } from "../entities/powerups/Speedup.js";
import { SelectItem } from "../entities/powerups/SelectItem.js";
import { Clock } from "../entities/powerups/Clock.js";
import { WallPass } from "../entities/powerups/WallPass.js";
import { Kick } from "../entities/powerups/Kick.js";
import { InputManager } from "../managers/InputManager.js";
import { MapManager } from "../managers/MapManager.js";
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
        //Camera
        this.cameras.main.setBackgroundColor('#F00');

        //Sprites
        this.load.setPath('assets/sprites/spritesheets');
        this.load.spritesheet('hero','Bomberman.png',
            {frameWidth:16,frameHeight:24});

        this.load.setPath('assets/sprites/spritesheets/items');
        this.load.spritesheet('items','items.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('bombItem','bombItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('fireItem','fireItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('bombCickItem','bombCickItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('iceCreamItem','iceCreamItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('iceCandyItem','iceCandyItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('heartItem','heartItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('cakeItem','cakeItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('vestItem','vestItem.png',
            {frameWidth:16,frameHeight:16});
            
        this.load.spritesheet('oneUpItem','oneUpItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('speedUpItem','speedUpItem.png',
            {frameWidth:16,frameHeight:16});
            
        this.load.spritesheet('selectItem','selectItem.png',
            {frameWidth:16,frameHeight:16});
            
        this.load.spritesheet('clockItem','clockItem.png',
            {frameWidth:16,frameHeight:16});

        this.load.spritesheet('passWallItem','passWallItem.png',
            {frameWidth:16,frameHeight:16});


        this.load.spritesheet('bomb','bomb.png',
            {frameWidth:16,frameHeight:16});


        //Import explosion sprites and separate in 3 animations
        this.load.spritesheet('fire','BombExplosion.png',
            {frameWidth:16,frameHeight:16});
        //Center
        //Middle
        //Tip

        this.load.setPath('assets/sprites/spritesheets/enemies');
        
        this.load.spritesheet('propene','Propene.png',
            {frameWidth:16,frameHeight:24});

        this.load.spritesheet('denkyun','denkyun.png',
            {frameWidth:16,frameHeight:16});

        //Sounds
        this.load.setPath('assets/sounds');
        this.load.audio('walk', 'Walking2.wav');
        this.load.audio('itemPickup', 'ItemGet.wav');
        this.load.audio('bombPlaced', 'PlaceBomb.wav');
        this.load.audio('bombExplodes', 'BombExplodes.wav');

        //Music
        this.load.setPath('assets/music');
        this.load.audio('musicOne', 'world1.mp3');

    }
    
    create() {
        
        this.loadAnimations();
        
        this.walkSound = this.sound.add('walk', {volume: 1, loop: true});
        this.itemSound = this.sound.add('itemPickup', {volume: 1, loop: false});
        this.bombSound = this.sound.add('bombPlaced', {volume: 1, loop: false});
        this.bombExplosion = this.sound.add('bombExplodes', {volume: 1, loop: false});
        
        this.cursors = this.input.keyboard.createCursorKeys();
        this.inputManager = new InputManager(this, 0, 0);
        this.scoreManager = new ScoreManager(this, 0, 0);
        this.player = new Player(this, 200, 0, 'hero');
        this.propene = new Enemy(this, 0, 24, 'propene');
        this.denkyun = new Enemy(this, 0, 48, 'denkyun');
        this.createPools();
        this.mapManager = new MapManager(this, 0, 0);
        
        this.setCollisions();

        this.powerUps.add(new Kick(this, 250, 250, 'kick', 'item_kick'));
        this.powerUps.add(new FireUp(this, 300, 200, 'bombup', 'item_fireUp'));
        this.powerUps.add(new BombUp(this, 200, 200, 'bombup', 'item_bombUp'));
        this.powerUps.add(new IceCream(this, 200, 250, 'bombup', 'item_icecream'));
        this.powerUps.add(new IceCandy(this, 300, 250, 'bombup', 'item_icecandy'));
        this.powerUps.add(new Heart(this, 300, 300, 'bombup', 'item_heart'));
        this.powerUps.add(new Cake(this, 200, 300, 'bombup', 'item_cake'));
        this.powerUps.add(new Suit(this, 100, 300, 'bombup', 'item_suit'));
        this.powerUps.add(new Oneup(this, 100, 250, 'bombup', 'item_oneup'));
        this.powerUps.add(new Speedup(this, 100, 200, 'bombup', 'item_speedup'));
        this.powerUps.add(new SelectItem(this, 100, 100, 'bombup', 'item_selectItem'));
        this.powerUps.add(new Clock(this, 100, 350, 'bombup', 'item_clock'));
        this.powerUps.add(new WallPass(this, 100, 400, 'bombup', 'item_wallPass'));

        this.levelMusic = this.sound.add('musicOne', {volume: 1, loop: true});
        this.levelMusic.play();
    }

    createPools() {
        this.bombs = this.physics.add.group();
        this.explosions = this.physics.add.group();
        this.powerUps = this.physics.add.group();
    }

    setCollisions() {
        this.physics.add.collider(this.player, this.bombs);
        this.physics.add.overlap(this.player, this.explosions, function(player, explosion) { player.damage(); });
        this.physics.add.overlap(this.player, this.powerUps, function(player, powerUp) { powerUp.onPickUp(); });
    }

    loadAnimations(){
        this.anims.create(
            {
                key: 'run_hero_down',
                frames:this.anims.generateFrameNumbers('hero', 
                {start:0, end: 2}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'run_hero',
                frames:this.anims.generateFrameNumbers('hero', 
                {start:12, end: 14}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'run_hero_up',
                frames:this.anims.generateFrameNumbers('hero', 
                {start:24, end: 26}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });
            //ITEMS
        this.anims.create(
            {
                key: 'item_bombUp',
                frames:this.anims.generateFrameNumbers('bombItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

            this.anims.create(
            {
                key: 'item_fireUp',
                frames:this.anims.generateFrameNumbers('fireItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });
            
            this.anims.create(
            {
                key: 'item_kick',
                frames:this.anims.generateFrameNumbers('bombCickItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'item_icecream',
                frames:this.anims.generateFrameNumbers('iceCreamItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'item_icecandy',
                frames:this.anims.generateFrameNumbers('iceCandyItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'item_heart',
                frames:this.anims.generateFrameNumbers('heartItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'item_cake',
                frames:this.anims.generateFrameNumbers('cakeItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'item_suit',
                frames:this.anims.generateFrameNumbers('vestItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });


        this.anims.create(
            {
                key: 'item_oneup',
                frames:this.anims.generateFrameNumbers('oneUpItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

            
        this.anims.create(
            {
                key: 'item_speedup',
                frames:this.anims.generateFrameNumbers('speedUpItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });


        this.anims.create(
            {
                key: 'item_selectItem',
                frames:this.anims.generateFrameNumbers('selectItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });
            
        this.anims.create(
            {
                key: 'item_clock',
                frames:this.anims.generateFrameNumbers('clockItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });
            
        this.anims.create(
            {
                key: 'item_wallPass',
                frames:this.anims.generateFrameNumbers('passWallItem', 
                {start:0, end: 1}),
                frameRate: 6,
                yoyo: true,
                repeat: -1
            });

        //Bombs

        this.anims.create(
            {
                key: 'bomb_boggling',
                frames:this.anims.generateFrameNumbers('bomb', 
                {start: 0, end: 3}),
                frameRate: 2,
                yoyo: true,
                repeat: -1
            });
        

        // Denkyun animations
        this.anims.create(
            {
                key: 'denkyun_moving',
                frames:this.anims.generateFrameNumbers('denkyun', 
                {start: 0, end: 5}),
                frameRate: 2,
                spacing: 2,
                yoyo: true,
                repeat: -1
            });


            // Propene animations
            this.anims.create(
            {
                key: 'propene_right',
                frames:this.anims.generateFrameNumbers('propene', 
                {start: 8, end: 11}),
                frameRate: 2,
                spacing: 1,
                repeat: -1
            });

            this.anims.create(
            {
                key: 'propene_down',
                frames:this.anims.generateFrameNumbers('propene', 
                {start: 0, end: 3}),
                frameRate: 2,
                spacing: 1,
                repeat: -1
            });

            this.anims.create(
            {
                key: 'propene_up',
                frames:this.anims.generateFrameNumbers('propene', 
                {start: 4, end: 7}),
                frameRate: 2,
                spacing: 1,
                repeat: -1
            });

            this.anims.create(
            {
                key: 'propene_left',
                frames:this.anims.generateFrameNumbers('propene', 
                {start: 4, end: 7}),
                frameRate: 2,
                spacing: 1,
                repeat: -1
            });

        // Fire animations
        this.anims.create(
            {
                key: 'center_fire',
                frames:this.anims.generateFrameNumbers('fire', 
                {start: 0, end: 4}),
                frameRate: 2,
                spacing: 1,
                margin: 1,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'middle_fire',
                frames:this.anims.generateFrameNumbers('fire', 
                {start: 5, end: 9}),
                frameRate: 2,
                spacing: 1,
                margin: 1,
                yoyo: true,
                repeat: -1
            });

        this.anims.create(
            {
                key: 'tip_fire',
                frames:this.anims.generateFrameNumbers('fire', 
                {start: 10, end: 14}),
                frameRate: 2,
                spacing: 1,
                margin: 1,
                yoyo: true,
                repeat: -1
            });
    }
}