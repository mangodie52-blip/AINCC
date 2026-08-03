/*
|--------------------------------------------------------------------------
|
|   AINCC ENTITY STATE
|
|   Artificial Intelligence Neats Control Center
|
|   Seluruh komponen membaca state ini.
|   Tidak ada komponen yang menentukan state sendiri.
|
|   Simple Technology.
|   Real Impact.
|
|--------------------------------------------------------------------------
*/

export const ENTITY_MODE = {

    SLEEP: "SLEEP",

    IDLE: "IDLE",

    AWARE: "AWARE",

    LOCK: "LOCK",

    CHARGING: "CHARGING",

    PROJECTING: "PROJECTING",

    ASSEMBLING: "ASSEMBLING",

    ONLINE: "ONLINE",

};

export const INITIAL_ENTITY_STATE = {

    mode: ENTITY_MODE.IDLE,

    awareness: 0,

    charge: 0,

    projection: false,

    module: null,

    locked: false,

    online: false,

};