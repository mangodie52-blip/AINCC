<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class AINCCController extends Controller
{
    public function landing()
    {
        return Inertia::render('AINCC/Landing');
    }

    public function entity()
    {
        return Inertia::render('AINCC/Entity');
    }
}