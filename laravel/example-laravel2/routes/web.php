<?php

use Illuminate\Support\Facades\Route;
Route::get('/', function () {
    return view('home'); // Optional homepage
});

Route::get('/about', function () {
    return view('about');
});

Route::get('/directory', function () {
    return view('directory');
});

Route::get('/news-events', function () {
    return view('news-events');
});

Route::get('/contact', function () {
    return view('contact');
});
