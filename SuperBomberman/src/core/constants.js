/**
* Constantes globales del juego.
* No dependen de Phaser ni de instancias específicas.
* Son valores inmutables que describen el "mundo" del juego.
*/

export const GAME_SIZE = 
{
    WIDTH: 512,
    HEIGHT: 448,
    TILE: 16
};

export const PLAYER = 
{
    SPEED: 200,
    JUMP_FORCE: -450,
    MAX_LIVES: 5,
    INVINCIBILITY_COOLDOWN: 1000
};

export const BOMB = 
{
    COOLDOWN: 500,
    DURATION: 3000,
    EXPLOSION: {
        LIFE: 1000,
        TYPE: {
            CENTER: 0,
            MIDDLE: 1,
            TIP: 2
        }
    },
    RADIUS: {
        DEFAULT: 1,
        MAX: 10
    }
};

export const SCORE = 
{
    FIRE_UP: 200,
    BOMB_UP: 10,
    KICK: 3000,
    SPEED_UP: 400,
    SUIT: 500,
    CLOCK: 500,
    ONEUP: 500,
    HEART: 800,
    WALL_PASS: 800,
    ICECANDY: 500,
    ICECREAM: 50000,
    CAKE: 999900
};

export const LEVEL_SIZE = 
{
    LEVEL1_WIDTH: 512,  // 40 * 32
    LEVEL1_HEIGHT: 448   // 25 * 32
};

export const PHYSICS = 
{
    TYPE:'arcade',
    GRAVITY: 0,
    DEBUG: true
};

export const RENDER = 
{
    PIXEL_ART: true
};

export const SCALE = 
{
    MODE: 'NONE',                // Phaser.Scale.FIT (responsive)
    AUTO_CENTER: 'CENTER_BOTH', // Phaser.Scale.CENTER_BOTH
    ZOOM: 1                     //Para pixelart: escala lógica x2 sin deformar
};

export const DIRECTION = 
{
    //Counter-clockwise
    RIGHT: {x: 1, y: 0, angle: 0},
    UP: {x: 0, y: 1, angle: 90},
    LEFT: {x: -1, y: 0, angle: 180},
    DOWN: {x: 0, y: -1, angle: 270}
};
