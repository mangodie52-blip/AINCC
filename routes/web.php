<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| LUR DEVELOPMENT MODE
|--------------------------------------------------------------------------
|
| Landing dan Entity lama sementara dinonaktifkan.
| Seluruh sistem langsung masuk ke LUR Interface.
|
*/

Route::get('/', function () {

    return Inertia::render('LURInterface');

})->name('home');


Route::get('/lur', function () {

    return Inertia::render('LURInterface');

})->name('lur');


/*
|--------------------------------------------------------------------------
| LEGACY (OFF)
|--------------------------------------------------------------------------
*/

// use App\Http\Controllers\AINCCController;

// Route::get('/', [AINCCController::class, 'landing']);

// Route::get('/aincc/entity', [AINCCController::class, 'entity']);

require __DIR__.'/auth.php';